// Draws the opening graph, and lowers the sun behind the mountains while the page scrolls

// Add one shape to the opening graph, starting its animation after a wait in seconds
function add_shape(name, attributes, wait) {
  const shape = document.createElementNS("http://www.w3.org/2000/svg", name);

  // Copy over the shape's position and look
  for (const [key, value] of Object.entries(attributes)) {
    shape.setAttribute(key, value);
  }

  shape.style.setProperty("--wait", `${wait}s`);
  document.querySelector(".trend").append(shape);
}

// Pick a random number between -size and size
function wobble(size) {
  return (Math.random() * 2 - 1) * size;
}

// Trace a rising curve from left to right as an SVG path
function curve_path(start, height, bend) {
  const points = [];

  // Walk across the graph in 50 small steps
  for (let i = 0; i <= 50; i++) {
    const across = i / 50;
    points.push(`${(40 + across * 525).toFixed(1)} ${(start - across ** bend * height).toFixed(1)}`);
  }

  return `M${points.join("L")}`;
}

// Draw the y axis down and the x axis across, then their tick marks
function draw_axes() {
  add_shape("path", { class: "axis", pathLength: 1, d: "M16 40V362H571" }, 0.4);

  // Five ticks along the bottom
  for (let i = 1; i <= 5; i++) {
    add_shape("path", { class: "axis", pathLength: 1, d: `M${16 + i * 105} 362v9` }, 1.2 + i * 0.1);
  }

  // Four ticks up the side
  for (let i = 1; i <= 4; i++) {
    add_shape("path", { class: "axis", pathLength: 1, d: `M16 ${362 - i * 72}h-9` }, 1.2 - i * 0.1);
  }
}

// Draw the axes, faint sample lines and the main curve, then the dots on top
function draw_trend() {
  draw_axes();

  // Each faint line is a slightly different version of the main curve
  for (let i = 0; i < 16; i++) {
    const path = curve_path(330 + wobble(16), 250 + wobble(34), 1.75 + wobble(0.35));
    add_shape("path", { class: "sample", pathLength: 1, d: path }, 1.9 + i * 0.06);
  }

  add_shape("path", { pathLength: 1, d: curve_path(330, 250, 1.7) }, 2.6);

  // The dots appear first, one after another
  for (let i = 0; i < 26; i++) {
    const height = 330 - (i / 25) ** 1.7 * 250 + wobble(22);
    add_shape("circle", { cx: 40 + i * 21, cy: height.toFixed(1), r: 6 }, 0.9 + i * 0.05);
  }
}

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
draw_trend();
