const revealItems = document.querySelectorAll(".reveal");
const cursorGlow = document.querySelector(".cursor-glow");
const parallaxLayers = document.querySelectorAll(".parallax-layer");
const magneticItems = document.querySelectorAll(
    ".magnetic-btn, .page-card, .glass-card, .tech-card, .gallery-card, .experience-card, .hobby-card"
);
const navLinks = document.querySelectorAll('a[href$=".html"]');
const body = document.body;

const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX;
let glowY = mouseY;

window.addEventListener("mousemove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;

  parallaxLayers.forEach((layer) => {
    const speed = Number(layer.dataset.speed || 0.05);
    const x = (window.innerWidth / 2 - event.clientX) * speed * 0.08;
    const y = (window.innerHeight / 2 - event.clientY) * speed * 0.08;
    layer.style.transform = `translate(${x}px, ${y}px)`;
  });
});

function animateGlow() {
  glowX += (mouseX - glowX) * 0.12;
  glowY += (mouseY - glowY) * 0.12;

  if (cursorGlow) {
    cursorGlow.style.left = `${glowX}px`;
    cursorGlow.style.top = `${glowY}px`;
  }

  requestAnimationFrame(animateGlow);
}
animateGlow();

magneticItems.forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const moveX = (x - centerX) / 30;
    const moveY = (y - centerY) / 30;

    item.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.01)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const isExternal = link.target === "_blank";

    if (!href || isExternal) return;

    event.preventDefault();
    body.classList.add("is-leaving");

    setTimeout(() => {
      window.location.href = href;
    }, 420);
  });
});