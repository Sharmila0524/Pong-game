document.getElementById("loginBtn").addEventListener("click", function () {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  // Dummy credentials (you can make this dynamic or connect with signup page)
  const savedUser = localStorage.getItem("username") || "admin";
  const savedPass = localStorage.getItem("password") || "1234";

  if (!username || !password) {
    message.textContent = "Please fill in all fields.";
    return;
  }

  if (username === savedUser && password === savedPass) {
    message.style.color = "green";
    message.textContent = "Login successful! Redirecting...";
    setTimeout(() => {
      window.location.href = "index.html"; // Replace with pong game page
    }, 1000);
  } else {
    message.textContent = "Invalid username or password.";
  }
});
