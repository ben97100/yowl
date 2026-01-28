const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const registerUser = document.getElementById("register")
const titleLogin = document.getElementById("title-login");
const titleRegister = document.getElementById("title-register");
const cardLogin = document.getElementById("cardLogin")
const email = document.getElementById("email")
const userNames = document.getElementById("userNames")
const passwordUsers = document.getElementById("passwordUsers")
const PORT = 7790

registerUser.addEventListener("click",async(e)=>{
  e.preventDefault()
  console.log("lol")
   const data = 
   {
     email: email.value,
     userNames : userNames.value,
     passwordUsers: passwordUsers.value
   }
   console.log(data)
   const sendData = await fetch(`http://localhost:${PORT}/auth/register/check`,{
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify(data)
 })
 const resData = await sendData.json()
   if (resData.message){
   p.className = "color-succsses"
   p.textContent= resData.message

   }
   cardLogin.appendChild(p)
})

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


const userName = document.getElementById("userName")
const passwordUser = document.getElementById("passwordUser")
const logInUser = document.getElementById("logInUser")
 const p = document.createElement('p')

logInUser.addEventListener("click",async(e)=>{
  e.preventDefault()

  const data = {
    username : userName.value,
    password : passwordUser.value
  }
  try{
  const sendData = await fetch(`http://localhost:${PORT}/auth/login/check`,{
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
 
  const resData = await sendData.json()

 
  if (resData.message){
  p.className = "text-success fw-bolder"
  p.textContent= resData.message
  localStorage.setItem("token",resData.token)
  window.location.href= `http://localhost:${PORT}/`
  }else if (resData.messageError){
  p.className="text-danger fw-bolder"
  p.textContent=resData.messageError
  }

  cardLogin.appendChild(p)
}catch(e){
  console.log(e)
}
})


// envoie les données du register



