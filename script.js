// Put your Formspree (or similar) form URL here to receive messages directly.
// While empty, the form opens the visitor's email app instead.
const FORM_ENDPOINT = "";
const MY_EMAIL = "you@example.com";

const root = document.documentElement;
root.classList.add("js");

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Theme (remembered when the browser allows it)
const themeBtn = document.getElementById("themeBtn");
function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Project filter
const filters = document.querySelectorAll(".filter");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => b.setAttribute("aria-pressed", b === btn));
  document.querySelectorAll(".project").forEach(p => {
    p.hidden = btn.dataset.filter !== "all" && p.dataset.type !== btn.dataset.filter;
  });
}));

// Highlight the current section in the menu
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.querySelectorAll("a").forEach(a =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach(s => observer.observe(s));

// Contact form
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");
form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = new FormData(form);
  if (!FORM_ENDPOINT) {
    const subject = encodeURIComponent("Portfolio message from " + data.get("name"));
    const body = encodeURIComponent(data.get("message") + "\n\nReply to: " + data.get("email"));
    location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
    statusText.textContent = "Opening your email app. Press send there to finish.";
    return;
  }
  statusText.textContent = "Sending...";
  try {
    const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    statusText.textContent = "Thank you. Your message was sent.";
  } catch (e) {
    statusText.textContent = "Message not sent. Please email " + MY_EMAIL + " instead.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
