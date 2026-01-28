import express from 'express'
import dotenv from 'dotenv'
import { connect } from '../../db/db.mjs'
const storyGet = express.Router()

storyGet.get('/get',async (req , res)=>{
    try{
        const db = await connect()
       const [result] = await db.execute(`SELECT * FROM stories `)
        res.json(result)
    }catch(e){
        console.log(e.message)
        res.json({message:`error`})
    }
    
})

export default storyGet;