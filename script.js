// Lowers the sun behind the mountains while the page scrolls

// Sink the sun behind the ridge as the sunset passes through the window
function move_sun() {
  const dusk = document.querySelector(".dusk");
  const box = dusk.getBoundingClientRect();
  const passed = (window.innerHeight - box.top) / (window.innerHeight + box.height);
  const progress = Math.min(1, Math.max(0, passed));
  dusk.style.setProperty("--sink", `${progress * 130}%`);
}

// Keep the sun still for people who ask for less motion
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addEventListener("scroll", move_sun, { passive: true });
  addEventListener("resize", move_sun);
  move_sun();
}
