const API_BASE = "http://localhost:5000";
const SIGNUP_URL = API_BASE + "/auth/signup";
const LOGIN_URL = API_BASE + "/auth/login";

function showMsg(el, text, type) {
  el.textContent = text;
  el.className = "msg " + type;
}

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  let data = {};
  try { data = await res.json(); } catch (_) {}
  if (!res.ok) {
    const message =
      data.err_message ||
      data.error ||
      (typeof data.message === "string" ? data.message : null);
    throw new Error(message || "Something went wrong (" + res.status + ")");
  }
  return data;
}

// ====== Signup ======
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("msg");
    const btn = signupForm.querySelector("button");

    const fullName = signupForm.name.value.trim();
    const email = signupForm.email.value.trim().toLowerCase();
    const password = signupForm.password.value;

    if (password.length < 6) {
      return showMsg(msg, "Password must be at least 6 characters", "error");
    }

    btn.disabled = true;
    showMsg(msg, "Creating your account...", "success");
    try {
      await postJSON(SIGNUP_URL, { fullName, email, password });
      showMsg(msg, "Account created! Redirecting to login...", "success");
      setTimeout(() => (window.location.href = "login.html"), 1200);
    } catch (err) {
      const text = err instanceof TypeError ? "Cannot reach the server" : err.message;
      showMsg(msg, text, "error");
      btn.disabled = false;
    }
  });
}

// ====== Login ======
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("msg");
    const btn = loginForm.querySelector("button");

    const email = loginForm.email.value.trim().toLowerCase();
    const password = loginForm.password.value;

    btn.disabled = true;
    showMsg(msg, "Logging in...", "success");
    try {
      const data = await postJSON(LOGIN_URL, { email, password });
      const userName =
        (data.data && (data.data.fullName || data.data.name)) ||
        (data.user && (data.user.fullName || data.user.name)) ||
        data.name ||
        email.split("@")[0];
      localStorage.setItem("userName", userName);

      window.location.href = "welcome.html";
    } catch (err) {
      const text = err instanceof TypeError ? "Cannot reach the server" : err.message;
      showMsg(msg, text, "error");
      btn.disabled = false;
    }
  });
}

const welcomeName = document.getElementById("welcomeName");
if (welcomeName) {
  if (!localStorage.getItem("userName")) {
    window.location.href = "login.html";
  }
  welcomeName.textContent = localStorage.getItem("userName");

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    window.location.href = "login.html";
  });

  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  resize();
  addEventListener("resize", resize);

  const colors = ["#ff8c00", "#ffc107", "#4caf50", "#2196f3", "#e91e63", "#9c27b0"];
  const pieces = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    w: 6 + Math.random() * 8,
    h: 8 + Math.random() * 10,
    c: colors[Math.floor(Math.random() * colors.length)],
    s: 2 + Math.random() * 4,
    r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.2,
  }));

  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.y += p.s;
      p.r += p.vr;
      if (p.y > canvas.height) { p.y = -20; p.x = Math.random() * canvas.width; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  })();
}
