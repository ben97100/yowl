import express from 'express';
import dotenv from 'dotenv';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import post from './route/post_story/post_story.mjs'
import get from './route/post_story/get_story.mjs'
import auth from './route/auth/auth.mjs'
import register from './route/auth/registre.mjs'
dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/post/my/story',post)
app.use('/get/my/story',get)


app.use('/auth/login',auth)
app.use('/auth/register',register)

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});
app.get("/register",(req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend","auth.html"))
})


const PORT =  7722;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});