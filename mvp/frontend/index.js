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