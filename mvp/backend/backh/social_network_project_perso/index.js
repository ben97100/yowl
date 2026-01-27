const express = require("express")
const http = require("http")
const app = express()
const server = http.createServer(app) // serveur htttp
const {Server} = require("socket.io")
const io = new Server(server)

const mysql = require("mysql2/promise")
const bcrypt = require("bcrypt")
const jwt = require("jwt-simple")

const path = require("path")

const token_key = "A"

const db = mysql.createPool({
    port: "8888",
    password: "root",
    host: "localhost",
    database: "social_app",
    user: "root"
})


// pour récupérer les données provenant du front-end en format json
app.use(express.json())



// fonction véifiant la validité du username + email et  insertion dans la bd si validé
async function register(req,res){
    console.log(req.body)
    const username =  req.body.username
    const email = req.body.email
    const password = req.body.password
    const [existUsername] = await db.query("SELECT * FROM users WHERE username = ?",[username])
    if(existUsername.length !== 0){
        return res.status(401).json({message:"username déja existant"})
    }
    const [existEmail] = await db.query("SELECT * FROM users WHERE email = ?",[email])
    if(existEmail.length !==0){
        return res.status(401).json({message: "email déja existant"})
    }
    const password_hashed = await bcrypt.hash(password,10)
    await db.query("INSERT INTO users (username,email,password_hash) VALUES (?,?,?)",[username,email,password_hashed])
    return res.status(200).json({message:"utilisateur enregistré"})

}

// fonction vérifiant l'existance du username + validité du password et attribution d'un token si validé
async function login(req,res){
    const username = req.body.username
    const password = req.body.password
    const [existUsername] = await db.query("SELECT * FROM  users WHERE username = ?",[username])
    if(existUsername.length == 0){
        return res.status(401).json({message:"username invalide"})
    }
    const password_hash = existUsername[0]["password_hash"]
    const isValid = await bcrypt.compare(password,password_hash)
    if(!isValid){
        return res.status(401).json({message:"mot de passe incorrecte"})
    }
    const id = existUsername[0]["id"]
    const payload = {id,username}
    const token = jwt.encode(payload,token_key)
    res.status(200).json({message:"utilisateur valide",token})
}

// fonnction vérifiant la présence et la validité du token 
function authenticateToken (req,res,next){
    const header = req.headers.authorization
    if(!header){
        return res.status(401).json({error: "token manquant"})
    }
    const token =  header.split(" ")[1]
    try{
        const decoded = jwt.decode(token,token_key)
        req.user = decoded
        next()
    }catch(error){
        return res.status(401).json({error: "token invalide"})
    }
}


async function insertStory(userId,title,content,is_challenge){
    const [result] = await db.query("INSERT INTO stories (user_id,title,content,is_challenge) VALUES (?,?,?,?)",[userId,title,content,is_challenge])
    const storyId = result.insertId
    return storyId
}

function ioNewStory(is_challenge,story){
    io.to(is_challenge).emit("new-story",(story))
}

async function verifStory(req,res){
    const user = req.user
    const userId = user.id
    const username = user.username
    const title = req.body.title
    const content = req.body.content
    const is_challenge = req.body.currentRoom

    if(is_challenge == "0"){
    try{
        const storyId = await insertStory(userId,title,content,is_challenge)
        res.status(200).json({message: "histoire enregistré"})
        ioNewStory(is_challenge,{username,title,storyId})
    }catch(error){
        res.status(401).json({error: "histoire non enregistré: une erreur est survenu"})
    }
    }
    else{
        verifChallenge(userId,title,content,res)
    }
    
}


async function getStories(req,res){
    const currentRoom = req.body.currentRoom
    const [stories] = await db.query("SELECT stories.id AS storyId ,stories.title AS title, users.username AS username FROM stories JOIN users ON stories.user_id = users.id WHERE is_challenge = ? AND stories.is_expire = 0",[currentRoom])
    console.log(stories)
    res.status(200).json({stories})
}


async function getStory(req,res) {
    const storyId = req.body.storyId
    const [story] = await db.query("SELECT stories.id, stories.title, stories.content, users.username FROM stories JOIN users ON stories.user_id = users.id WHERE stories.id = ?",[storyId])
    res.status(200).json({story})
}



async function verifLike(req,res){
    const user = req.user
    const userId = user.id
    const storyId = req.body.storyId
    const currentRoom = req.body.currentRoom
    const modeRoom = req.body.modeRoom
    const [result] = await db.query("SELECT * FROM likes WHERE story_id = ? AND user_id = ?",[storyId,userId])
    console.log(result)
    if(!result.length == 0){
        return res.status(200).json({message: "vous avez déja liker cette histoire"})
    }
    await insertLike(userId,storyId)  // il fau tun await car ioLikes (la récup du nombre de likes) semble s'écécuter avant l'éxécution de insertLikes (l'insertion du likes), autrement dit, le nombre de likes est faux (donc il y a cette imoression que rien n'a été mis a jour, alors que si, mais vaec la mauvaise donnée (la meme))
    ioLikes(currentRoom,storyId)
    ioClassement(modeRoom)
    res.status(200).json({message:"like enregistré"})
}

async function insertLike(userId,storyId){
    await db.query("INSERT INTO likes (user_id,story_id) VALUES (?,?)",[userId,storyId])
}

async function nb_Likes(storyId){
    const [nbLikes] = await db.query("SELECT COUNT(*) AS nb_likes FROM likes WHERE story_id = ?",[storyId])
    const nb = nbLikes[0]["nb_likes"]
    return nb
}

async function ioLikes(currentRoom,storyId){
    const nbLikes = await nb_Likes(storyId)
    console.log(nbLikes,currentRoom)
    io.to(currentRoom).emit("update-like",({nbLikes}))
}

async function chargementLikes(req,res){
    const storyId = req.body.storyId
    const nb = await nb_Likes(storyId)
    res.status(200).json({nb_Likes:nb})
}


function ioComments(currentRoom,username,content){
    io.to(currentRoom).emit("new-comment",({username,content}))
}

async function insertComments(req,res) {
    const user = req.user
    const userId = user.id
    const username = user.username
    const storyId = req.body.storyId
    const content = req.body.content
    const currentRoom = req.body.currentRoom
    await db.query("INSERT INTO comments (story_id,user_id,content) VALUES (?,?,?)",[storyId,userId,content])
    ioComments(currentRoom,username,content)
}


async function getComments(req,res){
    const storyId = req.body.storyId
    const [comments] = await db.query("SELECT comments.content, users.username FROM comments JOIN users ON comments.user_id = users.id WHERE comments.story_id = ? ",[storyId])
    res.status(200).json({comments})
}



async function giveClassement(modeRoom){
    const [classement] = await db.query("SELECT u.id, u.username, u.email, COUNT(DISTINCT v.user_id) AS total_likes FROM users u LEFT JOIN stories s ON s.user_id = u.id    AND s.is_expire = 0  AND s.is_challenge = ?  LEFT JOIN likes v ON v.story_id = s.id GROUP BY u.id, u.username, u.email ORDER BY total_likes DESC;",[modeRoom])
    console.log(classement)
    return classement
}

async function getClassement(req,res){
    const modeRoom = req.body.currentRoom
    console.log(req.body)
    console.log("ceci est un mode room///////",modeRoom)
    const classement = await giveClassement(modeRoom)
    console.log(classement)
    res.status(200).json({classement})
}


async function ioClassement(modeRoom){
    const classement = await giveClassement(modeRoom)
    io.to(modeRoom).emit("refresh-classement",({classement}))
}

app.post("/register",register)
app.post("/login",login)
app.post("/verifStory",authenticateToken,verifStory)
app.post("/chargement",getStories)
app.post("/getStory",getStory)
app.post("/verifLike",authenticateToken,verifLike)
app.post("/chargementLikes",chargementLikes)
app.post("/insertComment",authenticateToken,insertComments)
app.post("/chargementComments",getComments)
app.post("/chargementClassement",getClassement)

app.get("/register",(req,res)=>{
    res.sendFile(path.join(__dirname,"public/register.html"))
})
app.get("/login",(req,res)=>{
    res.sendFile(path.join(__dirname,"public/login.html"))
})
app.get("/home",(req,res)=>{
    res.sendFile(path.join(__dirname,"public/home.html"))
})
app.get("/story",(req,res)=>{
    res.sendFile(path.join(__dirname,"public/story.html"))
})
app.get("/profile",(req,res)=>{
    res.sendFile(path.join(__dirname,"public/profile.html"))
})
server.listen(3000,()=>{
    console.log("server is listening on port 3000")
})


io.on("connection",(socket)=>{
    console.log(`connexion de l'utilisateur ${socket.id}`)

    socket.on("join-room",({currentRoom})=>{
        socket.join(currentRoom)
        console.log(`l'utilisateur ${socket.id} a rejoint le room ${currentRoom}`)
    })
    socket.on("disconnect",()=>{
        console.log(`déconnexion de l'utilisateur ${socket.id}`)
    })
})































































/////////////////////////////////////////////////////////////////////////////////////////////////////////////



// fonctions de traitement pour le challenge 
////////////////////////////////////////////////////////////////////////////
const ponctuations = [
  ".",   // point
  ",",   // virgule
  ";",   // point-virgule
  ":",   // deux-points
  "!",   // point d'exclamation
  "?",   // point d'interrogation
  "...", // points de suspension
  "…",   // points de suspension (unicode)

  "(", ")", // parenthèses
  "[", "]", // crochets
  "{", "}", // accolades

  "\"",     // guillemets anglais
  "«", "»", // guillemets français
  "‹", "›", // guillemets simples

  "-",   // tiret court
  "–",   // tiret demi-cadratin
  "—",   // tiret long

  "'",   // apostrophe
  "’",   // apostrophe typographique

  "/",   // barre oblique
  "\\",  // barre inverse

  "@",   // arobase
  "#",   // dièse / hashtag
  "&",   // esperluette
  "*",   // astérisque
  "·",   // point médian
  "~",   // tilde

  "§",   // paragraphe
  "¶",   // pied-de-mouche
  "°",   // degré
  "‽",   // interrobang
  "※",   // symbole de renvoi
  "\n"
];

// fonction qui supprime tout les caractere vides dans une liste
function deleteVide(liste){
    let new_liste = []
    for(let i = 0; i< liste.length; i++){
        if(liste[i] == ""){
        }else{
            new_liste.push(liste[i])
        }
    }
    return new_liste
}



// fonction de décomposition de phrase en mot 'stockage de chaque mot dans liste'

function decompositionMot(texte){
    let mot = ""
    let liste=[]
    for (let i = 0; i < texte.length; i++) {
        if(texte[i]== " "){
            liste.push(mot);
            mot = ""
        }else{
            mot += texte[i]
        }
    } 
    liste.push(mot)
    return liste
    

}


// fonction qui supprime tout les caracteres spéciaux dans un texte et les remplace par un espace
function deleteSpecialCaracter(texte){
    let new_texte = "";
    for(let i = 0; i < texte.length; i++){
        if(ponctuations.includes(texte[i])){
            new_texte += " "
        }else{
            new_texte += texte[i]
        }

    }
    return new_texte;
}

// fonction qui retourne un texte en une liste de mots (mise au propre = suppression des espaces inutiles)

function miseauPropre(texte){
    return deleteVide(decompositionMot(deleteSpecialCaracter(texte)))
}

// fonction qui supprime les occurences dans une liste

function deleteOccurence(liste){
    let new_liste = [];
    for(let i =0; i < liste.length; i++){
        if(!new_liste.includes(liste[i])){
            new_liste.push(liste[i])
        }
    }
    return new_liste
}

// fonction qui supprime les valeurs undefined dans une liste

function deleteUndefined(liste){
    let new_liste = [];
    for(let i =0; i < liste.length; i++){
        if(liste[i] !== undefined){
            new_liste.push(liste[i])
        }
    }
    return new_liste
}

// fonction qui retourne le mot entré en parametre en minuscule
function minuscule(mot){
    return mot.toLowerCase()
}

function listeMinuscule(liste){
    let new_liste = []
    for(let i = 0; i < liste.length; i++){
        new_liste.push(minuscule(liste[i]))
    }
    return new_liste
}

// fonction qui retourne un nombre entier aléatoire entre min et max

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


////////////           ////////////        /////////////////       ////////////////


// chargement de 336524 mot francais
const mots = require("an-array-of-french-words");

// fonnction qui supprime tout les mots avec des tirets dans une liste et qui renvoie la nouvelle liste
function motPropre(liste){
    let new_liste = [];
    for(let i = 0; i < liste.length; i++){
        if(!liste[i].includes("-")){
            new_liste.push(liste[i])
        }
    }
    return new_liste
}

//fonction qui renvoie un mot aléatoire

function motFrancaisAleatoire() {
  return motPropre(mots)[Math.floor(Math.random() * mots.length)];
}


// initialisation du nombre de mots limite (0) +  mot aléatoire (liste vide)
let listWords = [];
let totalNumberWords = 0;
// fonction qui se répéte tout les x temps (génération de taille maximal de texte + génération de y mots aléatoires) valable pour x temps

  listWords = [];
  totalNumberWords = randomInt(15, 20);
  const numberWords = randomInt(3, 10);

  for (let i = 0; i < numberWords; i++) {
    listWords.push(motFrancaisAleatoire());
  }
  listWords = deleteOccurence(listWords)
  listWords = deleteUndefined(listWords)
  io.to("1").emit("challenge",{totalNumberWords:totalNumberWords,listWords:listWords})
  console.log("NOUVEAUX MOTS :", listWords); 
  insertWords(totalNumberWords,listWords)

setInterval(async() => {
  giveTropheeLike()
  //await updateWords()
  listWords = [];
  totalNumberWords = randomInt(15, 20);
  const numberWords = randomInt(3, 10);

  for (let i = 0; i < numberWords; i++) {
    listWords.push(motFrancaisAleatoire());
  }
  listWords = deleteOccurence(listWords)
  listWords = deleteUndefined(listWords)
  io.to("1").emit("challenge",{totalNumberWords:totalNumberWords,listWords:listWords})
  console.log("NOUVEAUX MOTS :", listWords);  
  //giveTropheeLike()
  //insertWords(totalNumberWords,listWords)
}, 100000); // 1minute

async function verifChallenge (userId,title,content,res)  {
  const mots = listeMinuscule(miseauPropre(content));

  console.log(listWords, "liste actuelle");
  console.log(mots)

  if (mots.length >= totalNumberWords) {
    return res.status(400).json({ message: "nombre de mots saturé" });
  }

  for (let i = 0; i < listWords.length; i++) {
    if (!mots.includes(listWords[i])) {
      return res.status(400).json({ message: "pas tous les mots sont compris" });
    }
  }
//   await db.query("INSERT INTO posts (content,user_id) VALUES (?,?)",[content,req.user.id])
//   io.emit("message",content)
//   res.status(200).json({ message: "post enregistré" });

  const [result] = await db.query("INSERT INTO stories (user_id,title,content,is_challenge) VALUES (?,?,?,?)",[userId,title,content,1]);
  const [post] = await db.query(`SELECT stories.*, users.username FROM stories JOIN users ON users.id = stories.user_id WHERE stories.id = ?`, [result.insertId]);
  post[0].storyId = post[0].id
  io.to("1").emit("new-story",post[0]);
  res.status(200).json({ message: "post enregistré" });
};

// fonction qui stocke les trophée chez les utilisateurs gagnants

async function giveTropheeLike(){
    const [classementNormal] = await db.query("SELECT u.id, u.username, u.email, COUNT(DISTINCT v.user_id) AS total_likes FROM users u LEFT JOIN stories s ON s.user_id = u.id    AND s.is_expire = 0  AND s.is_challenge = 0  LEFT JOIN likes v ON v.story_id = s.id GROUP BY u.id, u.username, u.email ORDER BY total_likes DESC;")
    const [classementChallenge] = await db.query("SELECT u.id, u.username, u.email, COUNT(DISTINCT v.user_id) AS total_likes FROM users u LEFT JOIN stories s ON s.user_id = u.id    AND s.is_expire = 0  AND s.is_challenge = 1  LEFT JOIN likes v ON v.story_id = s.id GROUP BY u.id, u.username, u.email ORDER BY total_likes DESC;")


    //const [classement] = await db.query("SELECT u.id, u.username, u.email, COUNT(DISTINCT v.user_id) AS total_likes FROM users u LEFT JOIN stories s ON s.user_id = u.id LEFT JOIN likes v ON v.story_id = s.id GROUP BY u.id, u.username, u.email ORDER BY total_likes DESC;")
    if(classementNormal.length !== 0){
        const userIdNormal = classementNormal[0]["id"];
        db.query("INSERT INTO trophies (user_id,type) VALUES (?,?)",[userIdNormal,"normal"])
        // db.query("UPDATE stories SET stories.is_expire = '1' WHERE stories.is_expire = '0'")
        // io.emit("reset")
    }
    if(classementChallenge.length !==0){
        const userIdChallenge = classementChallenge[0]["id"]
        db.query("INSERT INTO trophies (user_id,type) VALUES (?,?)",[userIdChallenge,"challenge"])
    }
    db.query("UPDATE stories SET stories.is_expire = '1' WHERE stories.is_expire = '0'")
    io.emit("reset")
    

}



app.post("/getTrophies",authenticateToken,async(req,res)=>{
    const user = req.user
    const userId = user.id
    const [nbTrophiesNormal] = await db.query("SELECT COUNT(*) FROM trophies WHERE user_id = ? AND type = 'normal'",[userId])
    const [nbTrophiesChallenge] = await db.query("SELECT COUNT(*) FROM trophies WHERE user_id = ? AND type = 'challenge'",[userId])
    console.log(nbTrophiesNormal[0]["COUNT(*)"])
    res.status(200).json({nbTrophiesNormal:nbTrophiesNormal[0]["COUNT(*)"],nbTrophiesChallenge:nbTrophiesChallenge[0]["COUNT(*)"]})
})

////////////////////// inutile debut (ce qui est inutile est depuis ici jusqu'a inutile fin)
async function insertWords(totalNumberWords,listWords){

    listWords.forEach(word => {
        db.query("INSERT INTO challenge_words (mot,nombre_mot) VALUES (?,?)",[word,totalNumberWords])
    });
}

async function updateWords(){
    db.query("UPDATE challenge_words SET is_expire = '1' WHERE is_expire = '0'")
}

/////////////////////////////// inutile fin


function getInfoWordss(req,res){
    console.log("ceci sont:",totalNumberWords,listWords)
    res.status(200).json({totalNumberWords,listWords})
}

app.post("/getInfoWords",getInfoWordss)