//-----------Fonction pour mode Dark/Light-------------\\
const toggle = document.getElementById("themeToggle");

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
//-----------------------------------------------------\\


//----Fonction pour ouvrir la page de l'histoire quand on clique, à changer pour adapter à la db----\\
  function openStory(id) {
  window.location.href = `story.html?id=${id}`;
}
const stories = {
  1: {
    title: "L'incroyable histoire de la magie des malbars",
    content: `
      <p>Lorem ipsum dolor aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaat...</p>
      <p>efffjejnffefzefkze,klfez,kfezk,f,kezf,klzefzekl,f,zkflz</p>
    `
  },
  2: {
    title: "exemple pour voir si ca marche",
    content: `
    <p>salut raph</p>`
  }
}
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (stories[id]) {
  document.querySelector(".story-title").innerText = stories[id].title;
  document.querySelector(".story-text").innerHTML = stories[id].content;
}
//-----------------------------------------------------------------------------------------------------\\

const settings = document.querySelector(".bi-gear")
settings.addEventListener("click", () =>{
  window.location.href = `settings.html`;
})