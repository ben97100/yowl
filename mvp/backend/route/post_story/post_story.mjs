import express from 'express'
import dotenv from 'dotenv'
import { connect } from '../../db/db.mjs'
const storyPost = express.Router()

storyPost.post('/post',async (req , res)=>{
    const {storyText,tittleText} = req.body
    try{
        const db = await connect()
        await db.execute(`INSERT INTO stories (user_id,title,content,picture) VALUES (?,?,?,?)`,[1,tittleText,storyText,4])
        res.json({message:`done`})
    }catch(e){
        console.log(e.message)
        res.json({message:`error`})
    }
    
})

export default storyPost;