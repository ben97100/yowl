import express from 'express'
import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
import { connect } from '../../db/db.mjs'
import jwt from 'jwt-simple'
const road = express.Router()
const token_key="key"

road.post('/check',async(req,res)=>{
    const {username,password} = req.body
    console.log(username)
    try{
    const db = await connect()
    const [existUsername] = await db.execute("SELECT * FROM  users WHERE username = ?",[username])
    if(existUsername.length == 0){ // why not 
        return res.status(401).json({messageError:"username invalide"})
    }
    const password_hash = existUsername[0]["password_hash"]
    const isValid = await bcrypt.compare(password,password_hash)
    if(!isValid){
        return res.status(401).json({messageError:"mot de passe incorrecte"})
    }
    
    const id = existUsername[0]["id"]  
    const payload = {id,username}
    const token = jwt.encode(payload,token_key)
    res.status(200).json({message:"utilisateur valide",token})
}catch(e){
    res.status(500).json({messageError:e.message})
    console.log(e.message)
}
})
export default road;