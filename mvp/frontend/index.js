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

  function openStory(id) {
  window.location.href = `story.html?id=${id}`;
}
const stories = {
  1: {
    title: "L'incroyable histoire de la magie des malbars",
    content: `
      <p>Lorem ipsum dolor sit amet...</p>
      <p>Duiz aliquet a quam et vestibulum...</p>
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
