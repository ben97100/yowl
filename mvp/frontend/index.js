const toggle = document.getElementById("themeToggle");
const textZoneStory = document.getElementById("storyZoneText")
const postMyStory = document.getElementById("postMyStory")
const myTittleStory = document.getElementById("titleMyStory")
const PORT = 7721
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
console.log(storySend)

  const sendStory = await fetch (`http://localhost:${PORT}/post/my/story`,{
    method : "POST",
    headers: { "Content-Type": "application/json" },
  })
})