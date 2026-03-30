const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const fades = document.querySelectorAll(".fade");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
  });

  document.addEventListener("click", (e) => {
    const insideNav = nav.contains(e.target);
    const insideToggle = toggle.contains(e.target);

    if (!insideNav && !insideToggle) {
      nav.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function revealOnScroll() {
  fades.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("year").textContent = new Date().getFullYear();
});