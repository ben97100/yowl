import express from 'express'
import dotenv from 'dotenv'
import { connect } from '../../db/db.mjs'
const storyPost = express.Router()
import jwt from 'jwt-simple' // a importer proprement

const token_key = "key" // a récupérer depuis un seul fichier

// fonction a mettre dans un seul fichier 
function authenticateToken (req,res,next){
    const header = req.headers.authorization
    console.log(header)
    if(!header){
        return res.status(401).json({error: "token manquant"})
    }
    const token =  header.split(" ")[1]
    console.log(token)
    try{
        const decoded = jwt.decode(token,token_key)
        req.user = decoded
        console.log(decoded)
        next()
    }catch(error){
        return res.status(401).json({error: "token invalide"})
    }
}
// imoort de io 
import io from '../../index.mjs'

// fonction d'émission des stories
function ioStory(currentRoom,storyId,tittleText,storyText){
    io.to(currentRoom).emit("new-story",({storyId,tittleText,storyText}))
}

storyPost.post('/post',authenticateToken,async (req , res)=>{
    const user = req.user
    const {id,username} = user 
    const {currentRoom,storyText,tittleText} = req.body
    console.log(storyText,tittleText)
    try{
        const db = await connect()
        const [result] = await db.execute(`INSERT INTO stories (user_id,title,content,is_challenge) VALUES (?,?,?,?)`,[id,tittleText,storyText,currentRoom]) // insertion des hooistoires dans ka bd, avec les room associé (is_challenge)
        const storyId = result.insertId
        console.log(result)
        res.json({message:`done`})
        ioStory(currentRoom, storyId,tittleText,storyText)
    }catch(e){
        console.log(e.message)
        res.json({message:`error`})
    }
    
})

export default storyPost;