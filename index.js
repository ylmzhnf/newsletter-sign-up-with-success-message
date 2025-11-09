const successMessage = document.querySelector(".success-message-card");
const signupForm = document.getElementById("signup-form");
const signupContainer = document.querySelector(".signup-container");

const dismissBtn = document.querySelector(".dismiss-btn");

const emailInput = document.getElementById("email");
const errorMessage = document.querySelector(".error-message");
const userEmail = document.getElementById("user-email");

function showError() {
  emailInput.classList.add("error-state");
  errorMessage.classList.add("show");
}
function hideError() {
  emailInput.classList.remove("error-state");
  errorMessage.classList.remove("show");
}
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
    const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    showError();
    return;
  }
  hideError();
  signupContainer.classList.remove("display");
  signupContainer.classList.add("hidden");
  successMessage.classList.add("display");
  userEmail.textContent = email;
});

dismissBtn.addEventListener("click", () => {
  successMessage.classList.remove("display");
  signupContainer.classList.remove("hidden");
  signupContainer.classList.add("display");
  emailInput.value = "";
  emailInput.classList.remove("error-state");
});
