import { headerMarkup } from "./components/header.js";
import { footerMarkup } from "./components/footer.js";
import { setLanguage, savedLanguage } from "./core/i18n.js";

const active = location.pathname.split("/").pop() || "index.html";
document.getElementById("site-header").innerHTML = headerMarkup(active);
document.getElementById("site-footer").innerHTML = footerMarkup();

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
setLanguage(savedLanguage()).catch(error => console.warn(error));

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

document.getElementById("year").textContent = new Date().getFullYear();
document.addEventListener("click", event => {
  const button = event.target.closest(".accordion-button");
  if (button) {
    const panel = button.nextElementSibling;
    const open = panel.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  }
});

const revealObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); } });
}, { threshold: .12 }) : null;
document.querySelectorAll(".reveal").forEach(el => revealObserver ? revealObserver.observe(el) : el.classList.add("visible"));

const backTop = document.querySelector(".back-top");
const progress = document.querySelector(".scroll-progress");
const whatsapp = document.querySelector(".floating-whatsapp");
const hero = document.querySelector(".hero");
if (whatsapp && hero && "IntersectionObserver" in window) {
  whatsapp.classList.add("hero-contact-deferred");
  const heroObserver = new IntersectionObserver(([entry]) => {
    whatsapp.classList.toggle("hero-passed", !entry.isIntersecting);
  });
  heroObserver.observe(hero);
}
window.addEventListener("scroll", () => {
  backTop?.classList.toggle("show", window.scrollY > 600);
  if (progress) {
    const height = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${height > 0 ? (scrollY / height) * 100 : 0}%`;
  }
}, { passive: true });
