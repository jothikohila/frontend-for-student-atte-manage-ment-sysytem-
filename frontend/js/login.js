const message = document.getElementById("message");

function showMessage(text, isError = true) {
  message.textContent = text;
  message.className = "message " + (isError ? "error" : "ok");
}

function showTab(name) {
  const student = name === "student";
  document.getElementById("student-box").classList.toggle("hidden", !student);
  document.getElementById("staff-box").classList.toggle("hidden", student);
  document.getElementById("tab-student").classList.toggle("active", student);
  document.getElementById("tab-staff").classList.toggle("active", !student);
  document.getElementById("tab-student").setAttribute("aria-selected", String(student));
  document.getElementById("tab-staff").setAttribute("aria-selected", String(!student));
  showMessage("");
}

function setBusy(button, busy, text) {
  button.disabled = busy;
  button.setAttribute("aria-busy", String(busy));
  if (busy) {
    button.dataset.originalHtml = button.innerHTML;
    button.textContent = text;
  } else if (button.dataset.originalHtml) {
    button.innerHTML = button.dataset.originalHtml;
    delete button.dataset.originalHtml;
  }
}

function goToDashboard(user) {
  window.location.href = user.role === "STUDENT" ? "student.html" : "staff.html";
}

document.getElementById("tab-student").addEventListener("click", () => showTab("student"));
document.getElementById("tab-staff").addEventListener("click", () => showTab("staff"));

document.getElementById("student-login").addEventListener("click", async () => {
  const button = document.getElementById("student-login");
  const email = document.getElementById("email").value.trim();
  if (!email) return showMessage("Please enter your email.");
  setBusy(button, true, "Signing in…");
  try {
    const res = await api("/auth/student-dev-login", "POST", { email });
    saveSession(res.data.token, res.data.user);
    goToDashboard(res.data.user);
  } catch (e) {
    showMessage(e.message);
  } finally {
    setBusy(button, false);
  }
});

document.getElementById("staff-login").addEventListener("click", async () => {
  const button = document.getElementById("staff-login");
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  if (!username || !password) return showMessage("Enter username and password.");
  setBusy(button, true, "Signing in…");
  try {
    const res = await api("/auth/login", "POST", { username, password });
    saveSession(res.data.token, res.data.user);
    goToDashboard(res.data.user);
  } catch (e) {
    showMessage(e.message);
  } finally {
    setBusy(button, false);
  }
});

document.getElementById("email").addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.getElementById("student-login").click();
});
["username", "password"].forEach((id) => {
  document.getElementById(id).addEventListener("keydown", (event) => {
    if (event.key === "Enter") document.getElementById("staff-login").click();
  });
});