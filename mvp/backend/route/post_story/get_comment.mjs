import express from 'express'
import dotenv from 'dotenv'
import { connect } from '../../db/db.mjs'
const commentGet = express.Router()
// import jwt from 'jwt-simple' // a importer proprement

// const token_key = "key" // a récupérer depuis un seul fichier

// // fonction a mettre dans un seul fichier 
// function authenticateToken (req,res,next){
//     const header = req.headers.authorization
//     console.log(header)
//     if(!header){
//         return res.status(401).json({error: "token manquant"})
//     }
//     const token =  header.split(" ")[1]
//     console.log(token)
//     try{
//         const decoded = jwt.decode(token,token_key)
//         req.user = decoded
//         console.log(decoded)
//         next()
//     }catch(error){
//         return res.status(401).json({error: "token invalide"})
//     }
// }
// // imoort de io 
// import io from '../../index.mjs'

// // fonction d'émission des stories
// function ioComment(currentRoom,username,content){
//     io.to(currentRoom).emit("new-comment",({username,content}))
// }

commentGet.post('/get',async (req , res)=>{
    console.log("passage dans la fonction")
    const storyId = req.body.storyId
    console.log(storyId)
    try{
        const db = await connect()
        const [result] = await db.execute(`SELECT users.username, comments.content FROM comments JOIN users ON users.id = comments.user_id WHERE comments.story_id = ? `,[storyId]) // insertion des hooistoires dans ka bd, avec les room associé (is_challenge)
        console.log(result, "this is the result")
        res.json({message:`done`,comments:result})
    }catch(e){
        console.log(e.message)
        res.json({message:`error`})
    }
    
})

export default commentGet;