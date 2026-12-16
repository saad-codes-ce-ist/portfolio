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
const roles = ["Vibe Coder", "AI Prompt Engineer", "Graphic Designer", "Web Developer", "AI Agent Builder", "Computer Engineering Student"];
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
  'Illustrator · Photoshop · Figma · WordPress',
  '<span class="p">$</span> antigravity --vibe-coding',
  '<span class="s">✓</span> AI prompting: kaam nikalwana aata hai',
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
const words = ["VIBE CODING ✦", "GRAPHIC DESIGN ✦", "AI AGENTS ✦", "WEB DEVELOPMENT ✦", "WORDPRESS ✦", "FIGMA ✦", "ARDUINO ✦", "JARVIS ✦"];
document.getElementById("marqueeTrack").innerHTML =
  [...words, ...words, ...words, ...words].map(w => `<span>${w}</span>`).join("");

// ===== Skills =====
const skills = [
  ["AI Prompting & Vibe Coding", 90], ["Graphic Designing", 90],
  ["Adobe Illustrator", 85], ["Photoshop & CorelDRAW", 80],
  ["HTML, CSS & JavaScript", 75], ["WordPress", 72],
  ["Canva & Figma", 78], ["PHP, MySQL & C++", 68]
];
document.getElementById("skillsGrid").innerHTML = skills.map(([name, level]) => `
  <div class="skill">
    <div class="skill-head"><span>${name}</span><span>${level}%</span></div>
    <div class="bar"><div class="fill" data-level="${level}"></div></div>
  </div>`).join("");
document.getElementById("pillCloud").innerHTML =
  ["Antigravity","AI Prompting","Vibe Coding","Illustrator","Photoshop","CorelDRAW","Figma","Canva","WordPress","HTML5","CSS3","JavaScript","PHP","MySQL","C++","GitHub","Arduino","Hardware","Robotics","UAVs"]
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
const mouse = { x: -9999, y: -9999 };
addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
addEventListener("touchmove", e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }, { passive: true });
addEventListener("mouseleave", () => { mouse.x = -9999; mouse.y = -9999; });
addEventListener("click", e => {
  dots.forEach(d => {
    const dx = d.x - e.clientX, dy = d.y - e.clientY, dist = Math.hypot(dx, dy) || 1;
    if (dist < 220) { d.vx += dx / dist * 2.4; d.vy += dy / dist * 2.4; }
  });
});
(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach(d => {
    // mouse ke paas wale dots door bhagte hain (cher char!)
    const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy);
    if (dist < 130 && dist > 0) { d.vx += dx / dist * 0.055; d.vy += dy / dist * 0.055; }
    d.vx *= 0.985; d.vy *= 0.985;                       // friction
    if (Math.abs(d.vx) < 0.12) d.vx += (Math.random() - 0.5) * 0.03;
    if (Math.abs(d.vy) < 0.12) d.vy += (Math.random() - 0.5) * 0.03;
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
    if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
    d.x = Math.max(0, Math.min(canvas.width, d.x));
    d.y = Math.max(0, Math.min(canvas.height, d.y));
  });
  // mouse se neural links
  dots.forEach(d => {
    const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);
    if (dist < 190) {
      ctx.strokeStyle = `rgba(34,211,238,${(1 - dist / 190) * 0.75})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
  });
  ctx.lineWidth = 1;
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


// ===== Mobile bottom nav: active tab on scroll =====
const navLinks = document.querySelectorAll("#bottomNav a[href^='#']");
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
["home", "skills", "projects", "contact"].forEach(id => {
  const el = document.getElementById(id);
  if (el) spy.observe(el);
});
