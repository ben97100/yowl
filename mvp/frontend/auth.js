const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

const titleLogin = document.getElementById("title-login");
const titleRegister = document.getElementById("title-register");

function showRegister() {
  loginForm.classList.add("d-none");
  registerForm.classList.remove("d-none");

  titleLogin.classList.add("d-none");
  titleRegister.classList.remove("d-none");
}

function showLogin() {
  registerForm.classList.add("d-none");
  loginForm.classList.remove("d-none");

  titleRegister.classList.add("d-none");
  titleLogin.classList.remove("d-none");
}

