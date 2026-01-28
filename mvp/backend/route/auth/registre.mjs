import express from 'express'
import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
import { connect } from '../../db/db.mjs'

const register = express.Router()

register.post("/check",async (req,res)=>{
    const db = await connect()
    console.log(req.body)
    const {email,userNames,passwordUsers} = req.body
    const [existUsername] = await db.execute("SELECT * FROM users WHERE username = ?",[userNames])
    if(existUsername.length !== 0){
        return res.status(401).json({message:"username déja existant"})
    }
    const [existEmail] = await db.execute("SELECT * FROM users WHERE email = ?",[email])
    if(existEmail.length !==0){
        return res.status(401).json({message: "email déja existant"})
    }
    const password_hashed = await bcrypt.hash(passwordUsers,10)
    await db.execute("INSERT INTO users (username,email,password_hash) VALUES (?,?,?)",[userNames,email,password_hashed])
    return res.status(200).json({message:"utilisateur enregistré"})

})



export default register