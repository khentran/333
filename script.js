const form = document.querySelector("#login-form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const passwordToggle = document.querySelector(".password-toggle");
const toast = document.querySelector("#toast");

passwordToggle.addEventListener("click", () => {
  const isHidden = password.type === "password";
  password.type = isHidden ? "text" : "password";
  passwordToggle.setAttribute("aria-pressed", String(isHidden));
  passwordToggle.setAttribute("aria-label", isHidden ? "Ẩn mật khẩu" : "Hiện mật khẩu");
});

function validateEmail() {
  const value = email.value.trim();
  email.classList.toggle("invalid", !email.validity.valid);

  if (!value) {
    emailError.textContent = "Vui lòng nhập email.";
  } else if (!email.validity.valid) {
    emailError.textContent = "Email không đúng định dạng.";
  } else {
    emailError.textContent = "";
  }

  return email.validity.valid;
}

function validatePassword() {
  const value = password.value;
  const isValid = value.length >= 6;
  password.classList.toggle("invalid", !isValid);

  if (!value) {
    passwordError.textContent = "Vui lòng nhập mật khẩu.";
  } else if (!isValid) {
    passwordError.textContent = "Mật khẩu phải có ít nhất 6 ký tự.";
  } else {
    passwordError.textContent = "";
  }

  return isValid;
}

email.addEventListener("blur", validateEmail);
password.addEventListener("blur", validatePassword);

email.addEventListener("input", () => {
  if (email.classList.contains("invalid")) validateEmail();
});

password.addEventListener("input", () => {
  if (password.classList.contains("invalid")) validatePassword();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailValid = validateEmail();
  const passwordValid = validatePassword();

  if (emailValid && passwordValid) {
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2600);
  }
});
