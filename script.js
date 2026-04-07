/ Navigation
function goToLogin() {
  window.location.href = "login.html";
}

function goToChecker() {
  window.location.href = "checker.html";
}

function goToDashboard() {
  window.location.href = "dashboard.html";
}

function logout() {
  window.location.href = "index.html";
}

// Password Strength
function checkStrength() {
  var password = document.getElementById("password").value;
  var result = document.getElementById("result");

  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[@$!%*?&]/.test(password)) strength++;

  if (password.length === 0) {
    result.innerHTML = "";
  }
  else if (strength <= 2) {
    result.innerHTML = "WEAK PASSWORD ❌";
    result.style.color = "red";
  }
  else if (strength <= 4) {
    result.innerHTML = "MEDIUM PASSWORD ⚠️";
    result.style.color = "orange";
  }
  else {
    result.innerHTML = "STRONG PASSWORD ✅";
    result.style.color = "lightgreen";
  }
}