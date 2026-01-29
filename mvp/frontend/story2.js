document.addEventListener("DOMContentLoaded", async () => {
//   const params = new URLSearchParams(window.location.search);
//   const storyId = params.get("id");

//   if (!storyId) return;

//   try {
//     const res = await fetch("http://localhost:7790/get/my/storyId/get", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ storyId })
//     });

//     const data = await res.json();
//     console.log(data)
//     const story = data.storyInfo[0];

//     document.querySelector(".story-title").innerText = story.title;
//     document.querySelector(".story-text").innerText = story.content;

//   } catch (err) {
//     console.error("Erreur chargement story :", err);
//   }

    const token = getToken() // token
    const storyId = getStoryId() // storyId 
    const modeRoom = getModeRoom() // 0 ou 1
    const currentRoom = getCurrentroom() // sA
    joinRoom(currentRoom) // jointure de la room
    commentInput(token,currentRoom,storyId)
    getComment(storyId)


});



function getModeRoom(){
    const modeRoom = sessionStorage.getItem("currentRoom")
    return modeRoom
}
function getCurrentroom(){
    const storyId = sessionStorage.getItem("storyId")
    const currentRoom = "s" + storyId
    return currentRoom
}
function getToken(){
    const token = sessionStorage.getItem("token")
    return token
}
function getStoryId(){
const storyId = sessionStorage.getItem("storyId")
return storyId
}

const socket = io("http://localhost:7790")
function joinRoom(currentRoom) {
    socket.emit("join-room",({currentRoom}))
}


// const commentBox = document.getElementsByClassName("comments-box")
// const commentInput = document.getElementsByClassName("form-control comment-input")

function showComment(username,content){
    const commentBox = document.getElementsByClassName("comments-box")[0]
    const box = document.createElement("div")
    box.classList.add("comment")
    box.innerHTML = `
            <img src="https://i.pravatar.cc/40">
          <div>
            <strong>${username}</strong>
            <p>${content}</p>
          </div>
    `
    commentBox.appendChild(box)
}


async function  sendComment(token,currentRoom,storyId,commentInput){
    console.log("passage dans la fonction")
    if(!commentInput.value) return 
    const content = commentInput.value 
    console.log("ceci est le storyId:",storyId)
    const res = await fetch("http://localhost:7790/post/my/comment/post",{
        method: "POST",
        headers: {"Content-Type":"application/json", "Authorization": "Bearer " + token},
        body: JSON.stringify({currentRoom,storyId,content})
    })
    const data = await res.json()
    console.log(data)
}

function commentInput (token,currentRoom,storyId){
    const commentInput = document.getElementsByClassName("form-control comment-input")[0]
    const btnSend = document.getElementsByClassName("bi bi-share")[0]
    btnSend.addEventListener("click",()=> sendComment(token,currentRoom,storyId,commentInput)
    
)}

socket.on("new-comment",({username,content})=>{
    showComment(username,content)
})


async function getComment(storyId){
    console.log("passage dans la fonction",storyId)
    const res = await fetch("http://localhost:7790/get/my/comment/get",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({storyId})
    })
    const data = await res.json()
    console.log(data)
    data.comments.forEach(comment => {
        const username = comment.username
        const content = comment.content
        showComment(username,content)
    });
}