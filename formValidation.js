// REGISTRATION FORM VALIDATION
document.getElementById("registrationForm").onsubmit = function(e) {
  e.preventDefault();
  let valid = true;

  // Name validation
  const regName = document.getElementById("regName");
  const regNameError = document.getElementById("regNameError");
  if(regName.value.trim() === "") {
    regNameError.textContent = "Name is required";
    valid = false;
  } else {
    regNameError.textContent = "";
  }

  // Email validation
  const regEmail = document.getElementById("regEmail");
  const regEmailError = document.getElementById("regEmailError");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(regEmail.value.trim())) {
    regEmailError.textContent = "Enter a valid email";
    valid = false;
  } else {
    regEmailError.textContent = "";
  }

  // Password validation
  const regPassword = document.getElementById("regPassword");
  const regPasswordError = document.getElementById("regPasswordError");
  if(regPassword.value.length < 6) {
    regPasswordError.textContent = "Password must be at least 6 characters";
    valid = false;
  } else {
    regPasswordError.textContent = "";
  }

  if(valid) {
    document.getElementById("regSuccess").textContent = "Registration Successful!";
    this.reset();
  }
};

// LOGIN FORM VALIDATION
document.getElementById("loginForm").onsubmit = function(e) {
  e.preventDefault();
  let valid = true;

  const loginEmail = document.getElementById("loginEmail");
  const loginEmailError = document.getElementById("loginEmailError");
  const loginPassword = document.getElementById("loginPassword");
  const loginPasswordError = document.getElementById("loginPasswordError");

  if(loginEmail.value.trim() === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail.value)) {
    loginEmailError.textContent = "Valid email required";
    valid = false;
  } else loginEmailError.textContent = "";

  if(loginPassword.value.trim() === "") {
    loginPasswordError.textContent = "Password required";
    valid = false;
  } else loginPasswordError.textContent = "";

  if(valid) {
    document.getElementById("loginSuccess").textContent = "Login Successful!";
    this.reset();
  }
};

// FEEDBACK FORM VALIDATION
document.getElementById("feedbackForm").onsubmit = function(e) {
  e.preventDefault();
  let valid = true;

  const feedbackName = document.getElementById("feedbackName");
  const feedbackNameError = document.getElementById("feedbackNameError");
  const feedbackEmail = document.getElementById("feedbackEmail");
  const feedbackEmailError = document.getElementById("feedbackEmailError");
  const feedbackMessage = document.getElementById("feedbackMessage");
  const feedbackMessageError = document.getElementById("feedbackMessageError");

  if(feedbackName.value.trim() === "") {
    feedbackNameError.textContent = "Name is required";
    valid = false;
  } else feedbackNameError.textContent = "";

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(feedbackEmail.value.trim())) {
    feedbackEmailError.textContent = "Valid email required";
    valid = false;
  } else feedbackEmailError.textContent = "";

  if(feedbackMessage.value.trim() === "") {
    feedbackMessageError.textContent = "Message cannot be empty";
    valid = false;
  } else feedbackMessageError.textContent = "";

  if(valid) {
    document.getElementById("feedbackSuccess").textContent = "Feedback Submitted!";
    this.reset();
  }
};
