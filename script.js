const header = document.querySelector(".site-header");
const toggleButton = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const revealTargets = document.querySelectorAll(".reveal-up");

if (toggleButton && header) {
  toggleButton.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    toggleButton.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header?.classList.remove("is-open");
    toggleButton?.setAttribute("aria-expanded", "false");
  });
});

if (revealTargets.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -6% 0px",
    }
  );

  revealTargets.forEach((target) => observer.observe(target));
}
