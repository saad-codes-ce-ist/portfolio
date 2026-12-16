// ===== Preloader =====
let load = 0;
const preTimer = setInterval(() => {
  load += Math.floor(Math.random() * 14) + 6;
  if (load >= 100) {
    load = 100; clearInterval(preTimer);
    setTimeout(() => document.getElementById("preloader").classList.add("done"), 250);
  }
  document.getElementById("preFill").style.width = load + "%";
  document.getElementById("preNum").textContent = load;
}, 90);

// ===== Custom cursor =====
const cursor = document.getElementById("cursor"), ring = document.getElementById("cursorRing");
let mx = -100, my = -100, rx = -100, ry = -100;
addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
(function moveCursor() {
  rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
  cursor.style.left = mx + "px"; cursor.style.top = my + "px";
  ring.style.left = rx + "px"; ring.style.top = ry + "px";
  requestAnimationFrame(moveCursor);
})();
document.querySelectorAll("a, button, .project, .service").forEach(el => {
  el.addEventListener("mouseenter", () => ring.classList.add("big"));
  el.addEventListener("mouseleave", () => ring.classList.remove("big"));
});

// ===== Magnetic buttons =====
document.querySelectorAll(".magnetic").forEach(el => {
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.32}px)`;
  });
  el.addEventListener("mouseleave", () => el.style.transform = "");
});

// ===== Typing effect =====
const roles = ["Web Developer", "AI Agent Builder", "Computer Engineering Student", "Automation Lover", "Graphic Designer"];
let role = 0, letter = 0, deleting = false;
const typing = document.getElementById("typing");
(function type() {
  const word = roles[role];
  typing.textContent = word.slice(0, letter);
  let wait = deleting ? 36 : 72;
  if (!deleting && letter === word.length) { deleting = true; wait = 1500; }
  else if (deleting && letter === 0) { deleting = false; role = (role + 1) % roles.length; wait = 320; }
  else letter += deleting ? -1 : 1;
  setTimeout(type, wait);
})();

// ===== Terminal typing =====
const lines = [
  '<span class="p">$</span> whoami',
  '<span class="s">Muhammad Saad Raza</span>',
  '<span class="p">$</span> cat skills.txt',
  'HTML · CSS · JavaScript · PHP · C++',
  '<span class="p">$</span> ./build --project attendance-system',
  '<span class="s">✓ LIVE</span> — used daily by teachers',
  '<span class="p">$</span> ./jarvis --start',
  '<span class="k">Jarvis:</span> "At your service, Saad."'
];
const terminal = document.getElementById("terminal");
let li = 0;
(function printLine() {
  if (li < lines.length) {
    terminal.innerHTML += lines[li++] + "\n";
    setTimeout(printLine, li % 2 ? 650 : 420);
  } else setTimeout(() => { terminal.innerHTML = ""; li = 0; printLine(); }, 6000);
})();

// ===== Marquee =====
const words = ["WEB DEVELOPMENT ✦", "AI AGENTS ✦", "AUTOMATION ✦", "C++ ✦", "GRAPHIC DESIGN ✦", "JARVIS ✦"];
document.getElementById("marqueeTrack").innerHTML =
  [...words, ...words, ...words, ...words].map(w => `<span>${w}</span>`).join("");

// ===== Skills =====
const skills = [
  ["HTML & CSS", 80], ["JavaScript", 65], ["PHP & MySQL", 70], ["C++", 65],
  ["Python", 55], ["Adobe Illustrator", 85], ["AI Agents", 75], ["Web Hosting", 70]
];
document.getElementById("skillsGrid").innerHTML = skills.map(([name, level]) => `
  <div class="skill">
    <div class="skill-head"><span>${name}</span><span>${level}%</span></div>
    <div class="bar"><div class="fill" data-level="${level}"></div></div>
  </div>`).join("");
document.getElementById("pillCloud").innerHTML =
  ["HTML5","CSS3","JavaScript","PHP","MySQL","C++","Python","Git","GitHub","Illustrator","Canva","WordPress","Hosting","AI Tools","Arduino","Robotics"]
  .map(s => `<span>${s}</span>`).join("");

// ===== Scroll reveal, bars, counters =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    entry.target.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.level + "%");
    entry.target.querySelectorAll(".count").forEach(c => {
      if (c.dataset.done) return; c.dataset.done = 1;
      let n = 0, target = +c.dataset.target;
      const t = setInterval(() => { c.textContent = ++n; if (n >= target) clearInterval(t); }, 180);
    });
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== Project filter =====
document.querySelectorAll(".filter").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".project").forEach(card => {
      card.classList.toggle("hide", btn.dataset.filter !== "all" && card.dataset.type !== btn.dataset.filter);
    });
  };
});

// ===== 3D tilt =====
document.querySelectorAll(".tilt").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(850px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => card.style.transform = "");
});

// ===== FAQ accordion =====
document.querySelectorAll(".faq-item button").forEach(btn => {
  btn.onclick = () => {
    const item = btn.parentElement, wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
  };
});

// ===== Theme, menu, progress, top button, year =====
const themeBtn = document.getElementById("themeBtn");
themeBtn.onclick = () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
};
document.getElementById("menuBtn").onclick = () =>
  document.getElementById("menu").classList.toggle("open");
const topBtn = document.getElementById("topBtn");
addEventListener("scroll", () => {
  topBtn.style.display = scrollY > 500 ? "block" : "none";
  const h = document.documentElement;
  document.getElementById("progress").style.width =
    (scrollY / (h.scrollHeight - innerHeight) * 100) + "%";
});
topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Contact form =====
document.getElementById("contactForm").onsubmit = e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const msg = document.getElementById("formMsg");
  if (!name || !email.includes("@") || !message) {
    msg.style.color = "#f87171";
    msg.textContent = "Please fill all fields with a valid email.";
    return;
  }
  msg.style.color = "#34d399";
  msg.textContent = "Thanks " + name + "! Opening your email app...";
  location.href = "mailto:muhammadsaadraza151@gmail.com?subject=" +
    encodeURIComponent("Portfolio message from " + name) + "&body=" + encodeURIComponent(message);
};

// ===== Particle network background =====
const canvas = document.getElementById("particles"), ctx = canvas.getContext("2d");
let dots = [];
function resize() {
  canvas.width = innerWidth; canvas.height = innerHeight;
  dots = Array.from({ length: 75 }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    r: Math.random() * 1.9 + 0.5, vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45
  }));
}
resize(); addEventListener("resize", resize);
(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach(d => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
    if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
  });
  for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
    const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y, dist = Math.hypot(dx, dy);
    if (dist < 125) {
      ctx.strokeStyle = `rgba(110,150,255,${(1 - dist / 125) * 0.32})`;
      ctx.beginPath(); ctx.moveTo(dots[i].x, dots[i].y); ctx.lineTo(dots[j].x, dots[j].y); ctx.stroke();
    }
  }
  ctx.fillStyle = "rgba(140,180,255,0.85)";
  dots.forEach(d => { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill(); });
  requestAnimationFrame(draw);
})();
