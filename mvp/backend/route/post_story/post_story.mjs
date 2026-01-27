import express from 'express'
import dotenv from 'dotenv'

const storyPost = express.Router()

storyPost.post('/post',async (req , res)=>{
    const {title,story} = req.body
    console.log(`${title} , ${story}`)
})

export default storyPost;