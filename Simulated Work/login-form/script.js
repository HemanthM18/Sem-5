const VALID_USERNAME = "user123";
const VALID_PASSWORD = "mypassword";

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const showPasswordCheckbox = document.getElementById("showPassword");
const loginBtn = document.getElementById("loginBtn");

const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const submitError = document.getElementById("submitError");

let loginAttempts = 0;
const MAX_ATTEMPTS = 3;

function validateUsername() {
  const val = usernameInput.value.trim();
  if (!val) {
    usernameError.textContent = "Username is required.";
    return false;
  }
  usernameError.textContent = "";
  return true;
}

function validatePassword() {
  const val = passwordInput.value;
  if (!val) {
    passwordError.textContent = "Password is required.";
    return false;
  }
  if (val.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    return false;
  }
  passwordError.textContent = "";
  return true;
}

usernameInput.addEventListener("input", validateUsername);
passwordInput.addEventListener("input", validatePassword);

showPasswordCheckbox.addEventListener("change", () => {
  passwordInput.type = showPasswordCheckbox.checked ? "text" : "password";
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (loginAttempts >= MAX_ATTEMPTS) {
    submitError.textContent = "Maximum login attempts exceeded.";
    return;
  }

  const isUsernameValid = validateUsername();
  const isPasswordValid = validatePassword();

  if (!isUsernameValid || !isPasswordValid) {
    submitError.textContent = "Please fix the errors above before logging in.";
    return;
  }

  submitError.textContent = "";
  loginBtn.disabled = true;

  if (
    usernameInput.value.trim() === VALID_USERNAME &&
    passwordInput.value === VALID_PASSWORD
  ) {
    document.body.innerHTML = `
      <main style="background:#fff; padding:2.5rem 3rem; border-radius:12px; box-shadow:0 6px 18px rgba(0,0,0,0.1); max-width:380px; margin:auto; margin-top:5rem;">
        <h2 style="color:#368f89; font-weight:700; margin-bottom:1rem;">Login Successful!</h2>
        <p>You have successfully logged in.</p>
      </main>
    `;
  } else {
    loginAttempts++;
    submitError.textContent = `Invalid username or password. Attempts left: ${
      MAX_ATTEMPTS - loginAttempts
    }`;
    loginBtn.disabled = false;
  }
});
