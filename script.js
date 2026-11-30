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
const replyTo = document.getElementById("replyTo");
form.addEventListener("submit", () => {
  replyTo.value = document.getElementById("email").value;
});

document.getElementById("year").textContent = new Date().getFullYear();
