////////////////////////////////
const toggle = document.getElementById("themeToggle");
const textZoneStory = document.getElementById("storyZoneText")
const postMyStory = document.getElementById("postMyStory")
const myTittleStory = document.getElementById("titleMyStory")
let modalAddStory = new bootstrap.Modal(document.getElementById('storyModal'));
const PORT = 7790
/////////////////////////////////
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    toggle.classList.replace("bi-moon", "bi-sun");
  }

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");
    localStorage.setItem("theme", isLight ? "light" : "dark");

    toggle.classList.toggle("bi-moon");
    toggle.classList.toggle("bi-sun");
  });

postMyStory.addEventListener("click",async ()=>{
  const storySend = {
    storyText : textZoneStory.value,
    tittleText : myTittleStory.value
  }
console.log(JSON.stringify(storySend))

  const sendStory = await fetch (`http://localhost:${PORT}/post/my/story/post`,{
    method : "POST",
    headers: { "Content-Type": "application/json" },
    body : JSON.stringify(storySend)
  })
  const restask = await sendStory.json()
  console.log(restask)
  addStoryCard(myTittleStory.value,textZoneStory.value,"https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRw9Lvtelh34ghPjMj74VxTHVWTpGHHSKOpwXgt9tRiovgzjaow",6,28)
  modalAddStory.hide()
})


function addStoryCard(title, description, imageUrl="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRw9Lvtelh34ghPjMj74VxTHVWTpGHHSKOpwXgt9tRiovgzjaow", likes=6, comments=45) {
  const containerMain = document.getElementById('containerBoxCard')
  const cardHTML = `
    <div class="col-md-6">
      <div class="story-card" style="background-image:url('${imageUrl}')">
        <div class="story-content">
          <h5>${title}</h5>
          <p>${description}</p>
        </div>
        <div class="story-footer">
          <span><i class="bi bi-heart"></i> ${likes}</span>
          <span><i class="bi bi-chat"></i> ${comments}</span>
        </div>
      </div>
    </div>
  `;

  containerMain.insertAdjacentHTML('beforeend', cardHTML);
}

async function loadStory(){
    try {
        const res = await fetch(`http://localhost:${PORT}/get/my/story/get`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const data = await res.json();
        data.forEach(story => {
          addStoryCard(story.title,story.content)
        });
    } catch (err) {
        console.log(err.message);
    }

  }

loadStory()