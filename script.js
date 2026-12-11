const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}
document.querySelectorAll("[data-toast]").forEach(button => {
  button.addEventListener("click", () => showToast(button.dataset.toast));
});
document.querySelectorAll("[data-game]").forEach(button => {
  button.addEventListener("click", () => showToast(`${button.dataset.game} selected. Connect the game engine to start a live match.`));
});
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("schedule-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const game = form.querySelector("select").value;
  const date = form.querySelector('input[type="date"]').value;
  const time = form.querySelector('input[type="time"]').value;
  const code = `RR-${game.replace(/\W/g, "").toUpperCase().slice(0, 3)}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  document.getElementById("schedule-result").textContent = `Demo match created: ${code} · ${date} at ${time}.`;
});
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".main-nav a")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));
