const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
const jwt = require("jwt-simple");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const SECRET_KEY = "super_secret_key";
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.json());

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "social_app",
  port: 8888
});

function authenticateToken(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "token manquant" });

  try {
    req.user = jwt.decode(header.split(" ")[1], SECRET_KEY);
    next();
  } catch {
    res.status(401).json({ error: "token invalide" });
  }
}

app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "champs manquants" });
  }

  const [existing] = await db.query(
    "SELECT id FROM users WHERE username = ? OR email = ?",
    [username, email]
  );

  if (existing.length > 0) {
    return res.status(400).json({ message: "utilisateur déjà existant" });
  }

  const hash = await bcrypt.hash(password, 10);

  await db.query(
    "INSERT INTO users (username, email, password_hash) VALUES (?,?,?)",
    [username, email, hash]
  );

  res.json({ message: "inscription réussie" });
});


app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const [rows] = await db.query(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );

  if (rows.length === 0) {
    return res.status(400).json({ message: "utilisateur inconnu" });
  }

  const user = rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);

  if (!ok) {
    return res.status(400).json({ message: "mot de passe incorrect" });
  }

  const token = jwt.encode(
    { id: user.id, username: user.username },
    SECRET_KEY
  );

  res.json({ token });
});



app.post("/posts", authenticateToken, async (req, res) => {
  const { title, content, isChallenge } = req.body;

  const [result] = await db.query(
    "INSERT INTO stories (user_id, title, content, is_challenge) VALUES (?,?,?,?)",
    [req.user.id, title, content, isChallenge]
  );

  io.emit("newStory", {
    id: result.insertId,
    title,
    content,
    username: req.user.username
  });

  res.json({ message: "story postée" });
});


app.post("/chargement", async (req, res) => {
  const [rows] = await db.query(
    "SELECT stories.id, stories.title, stories.content, users.username FROM stories JOIN users ON users.id = stories.user_id WHERE is_challenge = ?",
    [req.body.isChallenge]
  );
  res.json({ result: rows });
});


app.post("/getStoryId", async (req, res) => {
  const [rows] = await db.query(
    "SELECT id FROM stories WHERE title = ? AND content = ?",
    [req.body.title, req.body.content]
  );
  res.json({ id: rows[0].id });
});


app.post("/chargement_post", async (req, res) => {
  const { storyId } = req.body;

  const [rows] = await db.query(
    "SELECT comments.content, users.username FROM comments JOIN users ON users.id = comments.user_id WHERE comments.story_id = ?",
    [storyId]
  );

  res.json({ posts: rows });
});


io.on("connection", (socket) => {
  console.log("🟢 socket connecté :", socket.id);

  // room = story
  socket.on("joinStory", (storyId) => {
    if (!storyId) return;
    socket.join(storyId);
  });

  // commentaire temps réel
socket.on("newComment", async ({ storyId, text, user }) => {
  if (!storyId || !text || !user) return;

  await db.query(
    "INSERT INTO comments (story_id, user_id, content) VALUES (?,?,?)",
    [storyId, user.id, text]
  );

  io.to(storyId).emit("receiveComment", {
    username: user.username,
    content: text
  });
});

});



app.get("/home", (_, res) => res.sendFile(path.join(__dirname, "public/home.html")));
app.get("/view", (_, res) => res.sendFile(path.join(__dirname, "public/view.html")));
app.get("/write", (_, res) => res.sendFile(path.join(__dirname, "public/write.html")));
app.get("/login", (_, res) => res.sendFile(path.join(__dirname, "public/login.html")));
app.get("/register", (_, res) => res.sendFile(path.join(__dirname, "public/register.html")));


server.listen(3002, () => {
  console.log("🚀 http://localhost:3001");
});
