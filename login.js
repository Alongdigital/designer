
// ALONG DIGITAL - DEMO LOGIN

const DEMO_ID = "20170394862";
const DEMO_PASSWORD = "Shankar@123";

const form = document.getElementById("loginForm");
const idInput = document.getElementById("adminId");
const passInput = document.getElementById("password");
const toggleBtn = document.getElementById("togglePassword");
const remember = document.getElementById("rememberMe");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("loginMessage");

// Show / Hide Password
toggleBtn.addEventListener("click", () => {
  const hidden = passInput.type === "password";
  passInput.type = hidden ? "text" : "password";
  toggleBtn.textContent = hidden ? "Hide" : "Show";
});

// Remember Admin ID
window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("along_admin_id");

  if (saved) {
    idInput.value = saved;
    remember.checked = true;
  }
});

// Login
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = idInput.value.trim();
  const password = passInput.value;

  loginBtn.disabled = true;
  loginBtn.textContent = "Verifying...";

  if (id === DEMO_ID && password === DEMO_PASSWORD) {

    if (remember.checked) {
      localStorage.setItem("along_admin_id", id);
    } else {
      localStorage.removeItem("along_admin_id");
    }

    message.textContent = "Login successful!";
    message.style.color = "#4ade80";

    sessionStorage.setItem("demo_admin_logged_in", "true");

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 700);

  } else {

    message.textContent = "Invalid Admin ID or Password.";
    message.style.color = "#f87171";

    loginBtn.disabled = false;
    loginBtn.textContent = "S
      ign In";

  }
});
