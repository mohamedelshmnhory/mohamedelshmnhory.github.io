if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => registration.unregister());
  });
}

const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
const backdrop = document.getElementById("navBackdrop");
const toTop = document.getElementById("toTop");
const year = document.getElementById("year");

if (year) year.textContent = String(new Date().getFullYear());

function setMenu(open) {
  links?.classList.toggle("open", open);
  toggle?.setAttribute("aria-expanded", String(open));
  toggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", open);
  if (backdrop) backdrop.hidden = !open;
}

toggle?.addEventListener("click", () => {
  setMenu(!links.classList.contains("open"));
});

backdrop?.addEventListener("click", () => setMenu(false));

links?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

function updateToTop() {
  toTop?.classList.toggle("visible", window.scrollY > 420);
}

window.addEventListener("scroll", updateToTop, { passive: true });
updateToTop();

toTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
