const form = document.getElementById("signupForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  clearErrors();

  // Email Validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value)) {
    showError(email, "Please enter a valid email address");
    isValid = false;
  } else {
    showSuccess(email);
  }

  // Password Validation
  const passwordPattern =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!passwordPattern.test(password.value)) {
    showError(
      password,
      "Password must be 8+ chars, include uppercase, number & symbol"
    );
    isValid = false;
  } else {
    showSuccess(password);
  }

  // Confirm Password
  if (password.value !== confirmPassword.value) {
    showError(confirmPassword, "Passwords do not match");
    isValid = false;
  } else {
    showSuccess(confirmPassword);
  }

  if (isValid) {
    successMessage.textContent = "Signup successful!";
    form.reset();
  }
});

function showError(input, message) {
  const field = input.parentElement;
  const error = field.querySelector(".error");
  error.textContent = message;
  input.classList.add("error");
}

function showSuccess(input) {
  input.classList.add("success");
}

function clearErrors() {
  document.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
  document.querySelectorAll("input").forEach((i) => {
    i.classList.remove("error", "success");
  });
  successMessage.textContent = "";
}
