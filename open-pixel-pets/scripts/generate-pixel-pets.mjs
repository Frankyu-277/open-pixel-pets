import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const catalogPath = path.join(root, "data", "catalog.json");
const distDir = path.join(root, "dist");
const spriteDir = path.join(distDir, "sprites");

const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const states = catalog.states;
const outline = catalog.style.outline;
const grid = catalog.style.grid;

await fs.mkdir(spriteDir, { recursive: true });

function r(x, y, w, h, fill) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" />`;
}

function svg(rects) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${grid} ${grid}" shape-rendering="crispEdges">`,
    r(0, 0, grid, grid, "#ffffff"),
    ...rects,
    `</svg>`
  ].join("");
}

function face(state, cx, eyeY, iris, mouthColor = outline) {
  const rects = [];
  if (state === "blink") {
    rects.push(r(cx - 3, eyeY, 2, 1, outline));
    rects.push(r(cx + 1, eyeY, 2, 1, outline));
  } else if (state === "surprised") {
    rects.push(r(cx - 3, eyeY - 1, 2, 2, outline));
    rects.push(r(cx - 2.5, eyeY - 0.5, 1, 1, iris));
    rects.push(r(cx + 1, eyeY - 1, 2, 2, outline));
    rects.push(r(cx + 1.5, eyeY - 0.5, 1, 1, iris));
  } else {
    rects.push(r(cx - 3, eyeY - 1, 2, 2, outline));
    rects.push(r(cx - 2.5, eyeY - 0.5, 1, 1, iris));
    rects.push(r(cx + 1, eyeY - 1, 2, 2, outline));
    rects.push(r(cx + 1.5, eyeY - 0.5, 1, 1, iris));
  }

  if (state === "happy") {
    rects.push(r(cx - 1, eyeY + 3, 2, 1, mouthColor));
    rects.push(r(cx - 2, eyeY + 2, 1, 1, mouthColor));
    rects.push(r(cx + 1, eyeY + 2, 1, 1, mouthColor));
  } else if (state === "surprised") {
    rects.push(r(cx - 0.5, eyeY + 2, 1, 2, mouthColor));
  } else {
    rects.push(r(cx - 1, eyeY + 3, 2, 1, mouthColor));
  }

  return rects;
}

function catRects(breed, state, colors) {
  const { primary, secondary, accent } = colors;
  const rects = [
    r(8, 4, 1, 2, outline), r(9, 3, 2, 2, outline), r(13, 3, 2, 2, outline), r(15, 4, 1, 2, outline),
    r(7, 6, 10, 8, outline),
    r(8, 7, 8, 6, primary),
    r(8, 5, 2, 1, primary), r(14, 5, 2, 1, primary),
    r(9, 4, 2, 1, primary), r(13, 4, 2, 1, primary),
    r(9, 11, 2, 2, secondary), r(13, 11, 2, 2, secondary), r(11, 10, 2, 3, secondary),
    r(8, 14, 8, 5, outline), r(9, 15, 6, 3, primary),
    r(16, 14, 3, 1, outline), r(18, 15, 2, 1, outline), r(19, 16, 1, 2, outline),
    r(17, 15, 2, 1, primary), r(18, 16, 1, 2, primary)
  ];

  if (breed.id === "orange-tabby") {
    rects.push(r(9, 7, 1, 3, accent), r(12, 6, 1, 3, accent), r(14, 8, 1, 2, accent));
    rects.push(r(10, 15, 1, 2, accent), r(13, 15, 1, 2, accent));
  }

  rects.push(...face(state, 12, 9, "#78b86d"));
  rects.push(r(11.5, 11, 1, 1, "#d78f84"));
  rects.push(r(8, 11, 1, 1, outline), r(7, 12, 1, 1, outline), r(6, 13, 2, 1, outline));
  rects.push(r(15, 11, 1, 1, outline), r(16, 12, 1, 1, outline), r(17, 13, 2, 1, outline));
  return rects;
}

function dogRects(breed, state, colors) {
  const { primary, secondary, accent } = colors;
  const rects = [
    r(6, 6, 2, 4, outline), r(16, 6, 2, 4, outline),
    r(8, 5, 8, 9, outline),
    r(9, 6, 6, 7, primary),
    r(7, 7, 1, 2, accent), r(16, 7, 1, 2, accent),
    r(10, 11, 4, 2, secondary),
    r(8, 14, 8, 5, outline), r(9, 15, 6, 3, primary),
    r(16, 14, 2, 1, outline), r(17, 15, 2, 1, outline), r(18, 16, 1, 1, outline),
    r(17, 15, 1, 1, primary), r(18, 15, 1, 1, primary)
  ];

  if (breed.id === "corgi") {
    rects.push(r(7, 14, 1, 3, outline), r(15, 14, 1, 3, outline));
    rects.push(r(7, 15, 1, 2, secondary), r(15, 15, 1, 2, secondary));
  } else {
    rects.push(r(6, 14, 1, 4, outline), r(17, 14, 1, 4, outline));
    rects.push(r(7, 15, 1, 2, secondary), r(16, 15, 1, 2, secondary));
  }

  rects.push(...face(state, 12, 9, "#2b2b2b"));
  rects.push(r(11, 11, 2, 2, secondary), r(11.5, 12, 1, 1, "#6a4432"));
  return rects;
}

function rabbitRects(breed, state, colors) {
  const { primary, secondary } = colors;
  const rects = [
    r(9, 2, 2, 5, outline), r(13, 2, 2, 5, outline),
    r(10, 3, 1, 3, secondary), r(13, 3, 1, 3, secondary),
    r(8, 6, 8, 8, outline), r(9, 7, 6, 6, primary),
    r(8, 14, 8, 5, outline), r(9, 15, 6, 3, primary)
  ];
  if (breed.id === "lop") {
    rects.push(r(7, 7, 1, 5, outline), r(16, 7, 1, 5, outline));
    rects.push(r(7, 8, 1, 3, secondary), r(16, 8, 1, 3, secondary));
  }
  rects.push(...face(state, 12, 9, "#8b6f55"));
  rects.push(r(11, 12, 2, 1, "#d79f94"));
  return rects;
}

function birdRects(breed, state, colors) {
  const { primary, secondary, accent } = colors;
  const rects = [
    r(9, 5, 6, 1, outline), r(8, 6, 8, 8, outline), r(9, 7, 6, 6, primary),
    r(7, 10, 2, 3, outline), r(8, 10, 1, 2, accent),
    r(10, 13, 4, 4, outline), r(11, 14, 2, 2, secondary),
    r(10, 17, 1, 2, outline), r(13, 17, 1, 2, outline)
  ];
  if (breed.id === "parrot") {
    rects.push(r(9, 8, 2, 3, secondary), r(13, 8, 1, 2, accent));
  } else {
    rects.push(r(10, 14, 4, 2, primary), r(8, 7, 8, 3, primary));
  }
  rects.push(...face(state, 12, 9, "#2b2b2b", "#5b4433"));
  rects.push(r(15, 10, 2, 1, "#f29a49"), r(16, 11, 1, 1, "#f29a49"));
  return rects;
}

function hamsterRects(breed, state, colors) {
  const { primary, secondary, accent } = colors;
  const rects = [
    r(9, 5, 2, 2, outline), r(13, 5, 2, 2, outline),
    r(10, 6, 1, 1, secondary), r(13, 6, 1, 1, secondary),
    r(8, 7, 8, 9, outline), r(9, 8, 6, 7, primary),
    r(9, 12, 2, 3, secondary), r(13, 12, 2, 3, secondary),
    r(10, 16, 1, 2, outline), r(13, 16, 1, 2, outline)
  ];
  if (breed.id === "golden") {
    rects.push(r(11, 8, 2, 3, accent));
  }
  rects.push(...face(state, 12, 10, "#2b2b2b"));
  rects.push(r(11.5, 12, 1, 1, "#d8978b"));
  return rects;
}

function fishRects(breed, state, colors) {
  const { primary, secondary, accent } = colors;
  const rects = [
    r(6, 10, 1, 4, outline), r(7, 9, 1, 6, outline), r(8, 8, 7, 8, outline),
    r(15, 9, 3, 6, outline), r(18, 10, 2, 4, outline),
    r(9, 9, 5, 6, primary), r(15, 10, 2, 4, secondary), r(18, 11, 1, 2, secondary),
    r(10, 8, 2, 1, outline), r(11, 7, 1, 1, outline), r(11, 8, 1, 1, secondary),
    r(10, 16, 2, 1, outline), r(11, 16, 1, 1, secondary)
  ];
  if (breed.id === "clownfish") {
    rects.push(r(10, 9, 1, 6, secondary), r(12, 9, 1, 6, secondary), r(14, 10, 1, 4, accent));
  }
  if (state === "blink") {
    rects.push(r(9, 11, 2, 1, outline));
  } else {
    rects.push(r(9, 10, 2, 2, outline), r(9.5, 10.5, 1, 1, "#ffffff"));
  }
  rects.push(r(10, 13, 2, 1, outline));
  return rects;
}

function turtleRects(breed, state, colors) {
  const { primary, secondary, accent } = colors;
  const rects = [
    r(7, 8, 10, 8, outline), r(8, 9, 8, 6, primary),
    r(10, 7, 4, 2, outline), r(11, 8, 2, 1, primary),
    r(10, 16, 2, 2, outline), r(13, 16, 2, 2, outline), r(8, 15, 2, 2, outline), r(15, 15, 2, 2, outline),
    r(10, 17, 1, 1, secondary), r(14, 17, 1, 1, secondary), r(8, 16, 1, 1, secondary), r(16, 16, 1, 1, secondary)
  ];
  if (breed.id === "slider") {
    rects.push(r(9, 10, 2, 2, accent), r(13, 10, 2, 2, accent), r(11, 12, 2, 2, accent));
  } else {
    rects.push(r(9, 10, 2, 2, secondary), r(13, 10, 2, 2, secondary), r(11, 12, 2, 2, secondary), r(11, 9, 2, 1, secondary));
  }
  if (state === "blink") {
    rects.push(r(10, 8, 1, 1, outline), r(13, 8, 1, 1, outline));
  } else {
    rects.push(r(10, 8, 1, 1, "#ffffff"), r(13, 8, 1, 1, "#ffffff"));
    rects.push(r(10, 8, 1, 1, outline), r(13, 8, 1, 1, outline));
  }
  rects.push(r(11, 10, 2, 1, outline));
  return rects;
}

function renderPet(species, breed, state) {
  const colors = {
    primary: breed.primary,
    secondary: breed.secondary,
    accent: breed.accent
  };

  switch (species.id) {
    case "cat":
      return catRects(breed, state, colors);
    case "dog":
      return dogRects(breed, state, colors);
    case "rabbit":
      return rabbitRects(breed, state, colors);
    case "bird":
      return birdRects(breed, state, colors);
    case "hamster":
      return hamsterRects(breed, state, colors);
    case "fish":
      return fishRects(breed, state, colors);
    case "turtle":
      return turtleRects(breed, state, colors);
    default:
      return [];
  }
}

const cards = [];

for (const species of catalog.species) {
  for (const breed of species.breeds) {
    for (const state of states) {
      const filename = `${species.id}-${breed.id}-${state}.svg`;
      const filePath = path.join(spriteDir, filename);
      const rects = renderPet(species, breed, state);
      await fs.writeFile(filePath, svg(rects));
      cards.push({
        filename,
        species: species.name,
        breed: breed.name,
        state
      });
    }
  }
}

const gallery = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Open Pixel Pets Gallery</title>
    <style>
      :root {
        color-scheme: light;
        --bg: #faf7fb;
        --card: #ffffff;
        --text: #1b1821;
        --muted: #7d7692;
        --line: #ece6f4;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: ui-rounded, "SF Pro Rounded", "Inter", system-ui, sans-serif;
        background: radial-gradient(circle at top left, #ffe4ee, transparent 30%), radial-gradient(circle at top right, #e7eeff, transparent 30%), var(--bg);
        color: var(--text);
      }
      .wrap {
        max-width: 1120px;
        margin: 0 auto;
        padding: 40px 24px 80px;
      }
      h1 {
        margin: 0 0 8px;
        font-size: 40px;
      }
      p {
        margin: 0 0 28px;
        color: var(--muted);
        line-height: 1.6;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: 16px;
      }
      .card {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 20px;
        padding: 16px;
        box-shadow: 0 10px 24px rgba(49, 38, 77, 0.06);
      }
      .card img {
        width: 100%;
        aspect-ratio: 1;
        display: block;
        image-rendering: pixelated;
        image-rendering: crisp-edges;
        background: #fff;
        border-radius: 16px;
      }
      .meta {
        margin-top: 12px;
        display: grid;
        gap: 6px;
      }
      .title {
        font-weight: 700;
        font-size: 15px;
      }
      .sub {
        color: var(--muted);
        font-size: 13px;
      }
    </style>
  </head>
  <body>
    <div class="wrap">
      <h1>Open Pixel Pets</h1>
      <p>A first open-source multi-species pixel pet gallery with breeds, states, and colorways. This is the starting point for a GitHub-publishable pet image system.</p>
      <div class="grid">
        ${cards.map((card) => `
          <div class="card">
            <img src="./sprites/${card.filename}" alt="${card.species} ${card.breed} ${card.state}" />
            <div class="meta">
              <div class="title">${card.species} · ${card.breed}</div>
              <div class="sub">state: ${card.state}</div>
              <div class="sub">${card.filename}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  </body>
</html>`;

await fs.writeFile(path.join(distDir, "gallery.html"), gallery);

console.log(`Generated ${cards.length} sprites in ${spriteDir}`);
