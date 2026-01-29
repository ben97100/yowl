import express from 'express'
import dotenv from 'dotenv'
import { connect } from '../../db/db.mjs'
const storyGet = express.Router()



storyGet.post('/get',async (req , res)=>{
    console.log("get")
    // récupérer le current room dans le body afin de erécupérer les hostoires dédié à cue cuurrentroom
    const currentRoom = req.body.currentRoom
    console.log(currentRoom,"this is the currentroom")
    try{
        const db = await connect()
       const [result] = await db.execute(`SELECT * FROM stories WHERE is_challenge = ? `,[currentRoom]) // ajout des conditions pour récupérer les histoires de la bonne room
        res.json(result)
    }catch(e){
        console.log(e.message)
        res.json({message:`error`})
    }
    
})

export default storyGet;