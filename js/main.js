// Mobile navigation toggle
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

// Respect "reduce motion": freeze the animated robot illustration
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const animatedSvgs = document.querySelectorAll("svg.animated");

function applyMotionPreference() {
  animatedSvgs.forEach((svg) => {
    if (motionQuery.matches) {
      svg.setCurrentTime(3);
      svg.pauseAnimations();
    } else {
      svg.unpauseAnimations();
    }
  });
}

applyMotionPreference();
motionQuery.addEventListener("change", applyMotionPreference);
