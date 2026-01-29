import express from 'express'
import dotenv from 'dotenv'
import { connect } from '../../db/db.mjs'
const commentPost = express.Router()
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
function ioComment(currentRoom,username,content){
    io.to(currentRoom).emit("new-comment",({username,content}))
}

commentPost.post('/post',authenticateToken,async (req , res)=>{
    const user = req.user
    const userId = user.id
    const username = user.username // username
    console.log(username)
    const {currentRoom,storyId,content} = req.body
    try{
        const db = await connect()
        await db.execute(`INSERT INTO comments (story_id, user_id, content) VALUES (?,?,?)`,[storyId,userId,content]) // insertion des hooistoires dans ka bd, avec les room associé (is_challenge)
        res.json({message:`done`})
        ioComment(currentRoom,username,content)
    }catch(e){
        console.log(e.message)
        res.json({message:`error`})
    }
    
})

export default commentPost;