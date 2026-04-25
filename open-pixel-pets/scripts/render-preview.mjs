import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const spriteDir = path.join(root, "dist", "sprites");
const previewDir = path.join(root, "dist", "preview");
const boardPath = path.join(root, "dist", "visual-check.html");

await fs.mkdir(previewDir, { recursive: true });

const sampleFiles = [
  "cat-orange-tabby-idle.svg",
  "dog-shiba-happy.svg",
  "rabbit-lop-idle.svg",
  "bird-parrot-surprised.svg",
  "hamster-golden-happy.svg",
  "fish-clownfish-idle.svg",
  "turtle-slider-happy.svg"
];

const pngs = [];
const pngBuffers = [];

for (const file of sampleFiles) {
  const svgPath = path.join(spriteDir, file);
  const svg = await fs.readFile(svgPath, "utf8");
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 320 },
    background: "white"
  });
  const png = resvg.render().asPng();
  const outName = file.replace(".svg", ".png");
  const outPath = path.join(previewDir, outName);
  await fs.writeFile(outPath, png);
  pngs.push(outName);
  pngBuffers.push({ name: outName, base64: Buffer.from(png).toString("base64") });
}

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Open Pixel Pets Visual Check</title>
    <style>
      :root {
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
        max-width: 1200px;
        margin: 0 auto;
        padding: 40px 24px 80px;
      }
      h1 {
        margin: 0 0 8px;
        font-size: 36px;
      }
      p {
        margin: 0 0 24px;
        color: var(--muted);
        line-height: 1.6;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 16px;
      }
      .card {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 24px;
        padding: 16px;
        box-shadow: 0 10px 24px rgba(49, 38, 77, 0.06);
      }
      .card img {
        width: 100%;
        display: block;
        image-rendering: pixelated;
        image-rendering: crisp-edges;
        border-radius: 18px;
        background: #fff;
      }
      .name {
        margin-top: 10px;
        font-size: 14px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="wrap">
      <h1>Open Pixel Pets · Visual Check</h1>
      <p>Quick validation board for the first multi-species pixel pet direction.</p>
      <div class="grid">
        ${pngs.map((file) => `
          <div class="card">
            <img src="./preview/${file}" alt="${file}" />
            <div class="name">${file}</div>
          </div>
        `).join("")}
      </div>
    </div>
  </body>
</html>`;

await fs.writeFile(boardPath, html);

const cols = 3;
const tile = 320;
const gap = 28;
const padding = 36;
const rows = Math.ceil(pngBuffers.length / cols);
const boardWidth = padding * 2 + cols * tile + (cols - 1) * gap;
const boardHeight = padding * 2 + rows * (tile + 36) + (rows - 1) * gap + 40;

const contactSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${boardWidth}" height="${boardHeight}" viewBox="0 0 ${boardWidth} ${boardHeight}">
  <rect width="100%" height="100%" fill="#faf7fb"/>
  <text x="${padding}" y="28" font-size="28" font-family="Inter, system-ui, sans-serif" font-weight="700" fill="#1b1821">Open Pixel Pets · Contact Sheet</text>
  ${pngBuffers.map((item, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const x = padding + col * (tile + gap);
    const y = padding + 20 + row * (tile + 36 + gap);
    return `
      <rect x="${x - 8}" y="${y - 8}" width="${tile + 16}" height="${tile + 44}" rx="24" fill="#ffffff" stroke="#ece6f4"/>
      <image x="${x}" y="${y}" width="${tile}" height="${tile}" href="data:image/png;base64,${item.base64}" />
      <text x="${x}" y="${y + tile + 26}" font-size="14" font-family="Inter, system-ui, sans-serif" font-weight="600" fill="#5e5970">${item.name}</text>
    `;
  }).join("")}
</svg>`;

const contactPng = new Resvg(contactSvg, {
  fitTo: { mode: "width", value: boardWidth }
}).render().asPng();

await fs.writeFile(path.join(root, "dist", "contact-sheet.png"), contactPng);
console.log(`Rendered ${pngs.length} preview PNGs into ${previewDir}`);
