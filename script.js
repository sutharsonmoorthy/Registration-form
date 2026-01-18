const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const timeInput = document.getElementById("time");
const submitBtn = document.getElementById("submitBtn");

function validateForm() {
  let valid = true;

  // Name 
  if (nameInput.value === "") {
    document.getElementById("nameError").innerText = "Name required";
    valid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Email 
  if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
    document.getElementById("emailError").innerText = "Invalid email";
    valid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Password 
  if (passwordInput.value.length < 6) {
    document.getElementById("passwordError").innerText = "Min 6 characters";
    valid = false;
  } else {
    document.getElementById("passwordError").innerText = "";
  }

  if (timeInput.value === "") {
    timeError.innerText = "Select time slot";
    valid = false;
  } else timeError.innerText = "";

  submitBtn.disabled = !valid;
}

document.querySelectorAll("input, select").forEach(function (el) {
  el.addEventListener("input", validateForm);
});


nameInput.addEventListener("input", validateForm);
emailInput.addEventListener("input", validateForm);
passwordInput.addEventListener("input", validateForm);

document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Your slot is confirmed. See you on the turf!");
});
