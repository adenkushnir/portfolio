// Draws the two class work pictures and lowers the sun while the page scrolls
const storms_per_year = [0, 1, 2, 0, 2, 1, 1, 0, 0, 1, 1, 1, 4, 1, 1, 2, 0, 1, 4, 1, 1, 2, 2, 4, 2, 1, 5, 1, 6, 6, 4, 10, 7,
  7, 7, 6, 8, 11, 10, 8, 13, 11, 11, 19, 17, 21];
const genes_found = [
  { cancer: "Melanoma", count: 41 },
  { cancer: "Leukemia", count: 25 },
  { cancer: "Brain and nervous system", count: 0 },
];

// Draw one bar per year, with a few years and heights labeled
function draw_storms() {
  const first_year = 1980;
  const bar_step = 11.4;
  const floor = 260;
  const unit = 11.4;
  let shapes = "";

  // Lines and numbers up the side
  for (const height of [0, 10, 20]) {
    const y = floor - height * unit;
    shapes += `<line x1="28" x2="560" y1="${y}" y2="${y}"/><text x="20" y="${y + 5}" text-anchor="end">${height}</text>`;
  }

  // One bar for each year
  storms_per_year.forEach((count, index) => {
    const x = 32 + index * bar_step;
    shapes += `<rect x="${x}" y="${floor - count * unit}" width="8.4" height="${count * unit}"/>`;

    // Label every tenth year
    if (index % 10 === 0) {
      shapes += `<text x="${x + 4}" y="282" text-anchor="middle">${first_year + index}</text>`;
    }
  });
  document.getElementById("storms").innerHTML = shapes;
}

// Draw one dot per gene that stood out
function draw_genes() {
  document.getElementById("genes").innerHTML = genes_found.map(({ cancer, count }) =>
    `<div><p>${cancer}: ${count}</p><div class="dots" aria-hidden="true">${"<i></i>".repeat(count)}</div></div>`).join("");
}

// Sink the sun behind the ridge as the sunset passes through the window
function move_sun() {
  const dusk = document.querySelector(".dusk");
  const box = dusk.getBoundingClientRect();
  const passed = (window.innerHeight - box.top) / (window.innerHeight + box.height);
  const progress = Math.min(1, Math.max(0, passed));
  dusk.style.setProperty("--sink", `${progress * 130}%`);
}
draw_storms();
draw_genes();

// Keep the sun still for people who ask for less motion
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addEventListener("scroll", move_sun, { passive: true });
  addEventListener("resize", move_sun);
  move_sun();
}
