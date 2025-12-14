// ---------- Theme toggle with localStorage ----------
(function(){
  const root = document.documentElement;
  const cur = localStorage.getItem("theme");
  if (cur) root.setAttribute("data-theme", cur);

  const btn = document.getElementById("themeToggle");
  const setIcon = () => {
    const t = root.getAttribute("data-theme") || "dark";
    btn.innerHTML = t === "light" ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-clear-line"></i>';
  };
  setIcon();

  btn.addEventListener("click", () => {
    const t = root.getAttribute("data-theme") || (matchMedia('(prefers-color-scheme: light)').matches ? 'light':'dark');
    const next = t === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    setIcon();
  });
})();

// ---------- Mobile drawer ----------
const ham = document.getElementById("hamburger");
const drawer = document.getElementById("drawer");
if (ham) {
  ham.addEventListener("click", () => drawer.classList.toggle("open"));
}
document.querySelectorAll('.mobile-drawer a').forEach(a=>{
  a.addEventListener('click', ()=> drawer.classList.remove('open'));
});

// ---------- Typed.js (hero roles) ----------
document.addEventListener("DOMContentLoaded", () => {
  if (window.Typed) {
    new Typed("#typed", {
      strings: [
        "Frontend Developer",
        "React Enthusiast",
        "UI Perf Lover",
        "Java Learner"
      ],
      typeSpeed: 45,
      backSpeed: 26,
      backDelay: 1000,
      loop: true,
      smartBackspace: true
    });
  } else {
    // fallback
    document.getElementById("typed").textContent = "Frontend Developer";
  }
});

// ---------- Projects data (EDIT LINKS) ----------
const projects = [
  {
    title: "Weather App",
    desc: "Real-time weather via OpenWeather API. Search by city, dark mode.",
    img: "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?q=80&w=1400&auto=format&fit=crop",
    tags: ["frontend","api"],
    tech: ["HTML","CSS","JavaScript","OpenWeather"],
    live: "#", // replace with Netlify link
    code: "#", // replace with GitHub repo
  },
  {
    title: "Blog App",
    desc: "Responsive blog UI + comments using JSONPlaceholder. Search & filter.",
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1400&auto=format&fit=crop",
    tags: ["frontend","api"],
    tech: ["React","CSS Modules","JS"],
    live: "#",
    code: "#",
  },
  {
    title: "E-Commerce UI",
    desc: "Product grid, detail modal, cart preview, state management basics.",
    img: "https://images.unsplash.com/photo-1561948955-2c1d1f9b2e4e?crop=entropy&cs=tinysrgb&fit=max&w=1080&q=80",
    tags: ["frontend"],
    tech: ["React","Tailwind","Redux Toolkit"],
    live: "#",
    code: "#",
  },
  {
    title: "Task Manager",
    desc: "CRUD tasks with LocalStorage, filters, keyboard shortcuts.",
    img: "https://images.unsplash.com/photo-1494173853739-c21f58b16055?q=80&w=1400&auto=format&fit=crop",
    tags: ["frontend"],
    tech: ["HTML","CSS","JavaScript"],
    live: "#",
    code: "#",
  },
];

// ---------- Render projects + filters ----------
const grid = document.getElementById("projectGrid");
const tpl = document.getElementById("projTpl");

function renderProjects(filter = "all") {
  grid.innerHTML = "";
  projects
    .filter(p => filter === "all" || p.tags.includes(filter))
    .forEach(p => {
      const node = tpl.content.cloneNode(true);
      const card = node.querySelector(".card");
      card.dataset.tags = p.tags.join(",");
      const img = node.querySelector("img");
      img.src = p.img; img.alt = p.title + " preview";
      node.querySelector("h3").textContent = p.title;
      node.querySelector(".desc").textContent = p.desc;
      const tech = node.querySelector(".tech");
      p.tech.forEach(t => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        tech.appendChild(span);
      });
      node.querySelector(".live").href = p.live;
      node.querySelector(".code").href = p.code;
      grid.appendChild(node);
    });
}
renderProjects();

document.querySelectorAll("[data-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// ---------- Skills with meters ----------
const skills = [
  { icon: "ri-html5-line", label: "HTML5", level: 95 },
  { icon: "ri-css3-line", label: "CSS3", level: 90 },
  { icon: "ri-javascript-line", label: "JavaScript", level: 85 },
  { icon: "ri-reactjs-line", label: "React", level: 80 },
  { icon: "ri-tailwind-css-line", label: "Tailwind", level: 80 },
  { icon: "ri-git-branch-line", label: "Git", level: 85 },
  { icon: "ri-cup-line", label: "Java (Basics)", level: 70 },
  { icon: "ri-window-2-line", label: "Vite/Webpack", level: 70 },
  { icon: "ri-device-line", label: "Responsive", level: 90 },
  { icon: "ri-bar-chart-2-line", label: "Perf/SEO", level: 75 },
  { icon: "ri-lock-line", label: "Security", level: 65 },
  { icon: "ri-accessibility-line", label: "A11y", level: 70 },
];
const skillGrid = document.getElementById("skillGrid");
skillGrid.innerHTML = skills.map(s => `
  <div class="skill reveal">
    <span><i class="${s.icon}"></i> ${s.label}</span>
    <div class="meter"><span style="width:${s.level}%"></span></div>
  </div>
`).join("");

// ---------- IntersectionObserver reveal ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [{opacity:0, transform:"translateY(10px)"},{opacity:1, transform:"translateY(0)"}],
        {duration:520, easing:"ease-out", fill:"forwards"}
      );
      io.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// ---------- Smooth scroll for internal links ----------
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener("click", e=>{
    const id = a.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:"smooth", block:"start"}); }
  });
});

// ---------- Contact form (EmailJS-ready mock) ----------//
/*
 * Make it real:
 * 1) Go to https://www.emailjs.com/ and create account.
 * 2) Create service & template -> get SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY.
 * 3) Add <script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script> in index.html (head or before closing body).
 * 4) In code below, uncomment emailjs.init(...) and emailjs.send(...) with your IDs.
 */
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  if(!data.name || !data.email || !data.message){
    statusEl.textContent = "Please fill all fields."; return;
  }
  statusEl.textContent = "Sending…";
  try {
    // emailjs.init("YOUR_PUBLIC_KEY");
    // await emailjs.send("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID", data);
    await new Promise(r => setTimeout(r, 900)); // demo delay
    statusEl.textContent = "Thanks! I’ll reply soon.";
    form.reset();
  } catch(err){
    statusEl.textContent = "Error sending message. Try again.";
  }
});
// -------- Character Animation with Button --------
const animContainer2 = document.getElementById("characterAnim");
const btnWrapper = document.getElementById("animBtnWrapper");
const gotoBtn = document.getElementById("gotoPortfolio");

if (animContainer2) {
  const anim = lottie.loadAnimation({
    container: animContainer2,
    renderer: "svg",
    loop: false,
    autoplay: true,
    path: "https://assets9.lottiefiles.com/packages/lf20_zrqthn6o.json" // walking person with bag
  });

  // Jab animation khatam ho jaye, button dikhao
  anim.addEventListener("complete", () => {
    btnWrapper.classList.remove("hidden");
  });
}

// Button click → Hero section par scroll
gotoBtn?.addEventListener("click", () => {
  document.getElementById("hero")?.scrollIntoView({
    behavior: "smooth"
  });
});


