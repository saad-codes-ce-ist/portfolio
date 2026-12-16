// ===== Typing effect =====
const roles = ["Web Developer", "AI Agent Builder", "Computer Engineering Student", "Automation Lover"];
let role = 0, letter = 0, deleting = false;
const typing = document.getElementById("typing");
function type() {
  const word = roles[role];
  typing.textContent = word.slice(0, letter);
  if (!deleting && letter < word.length) { letter++; setTimeout(type, 75); }
  else if (!deleting) { deleting = true; setTimeout(type, 1400); }
  else if (letter > 0) { letter--; setTimeout(type, 38); }
  else { deleting = false; role = (role + 1) % roles.length; setTimeout(type, 300); }
}
type();

// ===== Skills (JavaScript builds these cards) =====
const skills = [
  ["HTML & CSS", 80], ["JavaScript", 65], ["PHP & MySQL", 70], ["C++", 65],
  ["Python", 55], ["Adobe Illustrator", 85], ["AI Agents", 75], ["Web Hosting", 70]
];
document.getElementById("skillsGrid").innerHTML = skills.map(([name, level]) => `
  <div class="skill">
    <div class="skill-head"><span>${name}</span><span>${level}%</span></div>
    <div class="bar"><div class="fill" data-level="${level}"></div></div>
  </div>`).join("");

// ===== Scroll reveal + skill bars + counters =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    entry.target.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.level + "%");
    entry.target.querySelectorAll(".count").forEach(c => {
      let n = 0, target = +c.dataset.target;
      const timer = setInterval(() => { c.textContent = ++n; if (n >= target) clearInterval(timer); }, 160);
    });
  });
}, { threshold: 0.15 });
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

// ===== 3D tilt on cards =====
document.querySelectorAll(".tilt").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  card.addEventListener("mouseleave", () => card.style.transform = "");
});

// ===== Theme, menu, back-to-top, year =====
const themeBtn = document.getElementById("themeBtn");
themeBtn.onclick = () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
};
document.getElementById("menuBtn").onclick = () =>
  document.getElementById("menu").classList.toggle("open");
const topBtn = document.getElementById("topBtn");
window.onscroll = () => topBtn.style.display = scrollY > 500 ? "block" : "none";
topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Contact form validation =====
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

// ===== Particle background =====
const canvas = document.getElementById("particles"), ctx = canvas.getContext("2d");
let dots = [];
function resize() {
  canvas.width = innerWidth; canvas.height = innerHeight;
  dots = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
  }));
}
resize(); addEventListener("resize", resize);
(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(120,160,255,0.7)";
  dots.forEach(d => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
    if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
  });
  requestAnimationFrame(draw);
})();
