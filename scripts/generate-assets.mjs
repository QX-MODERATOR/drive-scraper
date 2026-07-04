import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { deflateSync } from "node:zlib";

const root = process.cwd();

const colors = {
  ink: "#102033",
  blue: "#0ea5e9",
  cyan: "#22d3ee",
  green: "#22c55e",
  violet: "#7c3aed",
  light: "#f8fafc",
};

async function write(path, content) {
  const full = join(root, path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, content);
}

function svgLogo({ dark = false, mono = false } = {}) {
  const bg = dark ? "#0f172a" : "#ffffff";
  const text = dark ? "#f8fafc" : colors.ink;
  const stroke = mono ? text : colors.blue;
  const fill = mono ? "none" : "url(#markGradient)";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="280" viewBox="0 0 960 280" role="img" aria-labelledby="title desc">
  <title id="title">Drive Scraper</title>
  <desc id="desc">A folder mark with structured data lines and a sparkle.</desc>
  <defs>
    <linearGradient id="markGradient" x1="90" y1="40" x2="240" y2="230" gradientUnits="userSpaceOnUse">
      <stop stop-color="${colors.cyan}"/>
      <stop offset="0.55" stop-color="${colors.blue}"/>
      <stop offset="1" stop-color="${colors.violet}"/>
    </linearGradient>
  </defs>
  <rect width="960" height="280" rx="40" fill="${bg}"/>
  <g transform="translate(72 54)">
    <path d="M22 48c0-15.5 12.5-28 28-28h66c9 0 17.4 4.3 22.6 11.6l15.8 22.4H226c17.7 0 32 14.3 32 32v70c0 17.7-14.3 32-32 32H50c-15.5 0-28-12.5-28-28V48Z" fill="${fill}" stroke="${stroke}" stroke-width="8"/>
    <path d="M64 100h136M64 132h104M64 164h132" stroke="${mono ? text : "#ffffff"}" stroke-width="12" stroke-linecap="round" opacity="${mono ? "1" : "0.9"}"/>
    <path d="M224 20l9.5 24.5L258 54l-24.5 9.5L224 88l-9.5-24.5L190 54l24.5-9.5L224 20Z" fill="${mono ? text : colors.green}"/>
  </g>
  <g font-family="Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif">
    <text x="380" y="123" fill="${text}" font-size="62" font-weight="800">Drive Scraper</text>
    <text x="384" y="166" fill="${dark ? "#cbd5e1" : "#475569"}" font-size="24" font-weight="500">Google Drive links into clean file metadata</text>
  </g>
</svg>
`;
}

function iconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" role="img" aria-label="Drive Scraper icon">
  <defs>
    <linearGradient id="g" x1="34" y1="24" x2="216" y2="224" gradientUnits="userSpaceOnUse">
      <stop stop-color="${colors.cyan}"/>
      <stop offset="0.55" stop-color="${colors.blue}"/>
      <stop offset="1" stop-color="${colors.violet}"/>
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="56" fill="#0f172a"/>
  <path d="M42 78c0-15.5 12.5-28 28-28h48c8.6 0 16.7 4 22 10.8L154 78h32c17.7 0 32 14.3 32 32v66c0 17.7-14.3 32-32 32H70c-15.5 0-28-12.5-28-28V78Z" fill="url(#g)"/>
  <path d="M78 122h92M78 150h70M78 178h88" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="0.92"/>
  <path d="M198 34l8 20 20 8-20 8-8 20-8-20-20-8 20-8 8-20Z" fill="${colors.green}"/>
</svg>
`;
}

function bannerSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="480" viewBox="0 0 1280 480" role="img" aria-labelledby="title desc">
  <title id="title">Drive Scraper repository banner</title>
  <desc id="desc">A branded banner for the Drive Scraper monorepo.</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1280" y2="480" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0f172a"/>
      <stop offset="0.5" stop-color="#164e63"/>
      <stop offset="1" stop-color="#312e81"/>
    </linearGradient>
    <linearGradient id="mark" x1="112" y1="90" x2="360" y2="370" gradientUnits="userSpaceOnUse">
      <stop stop-color="${colors.cyan}"/>
      <stop offset="0.55" stop-color="${colors.blue}"/>
      <stop offset="1" stop-color="${colors.violet}"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="480" fill="url(#bg)"/>
  <circle cx="1080" cy="80" r="170" fill="#22c55e" opacity="0.16"/>
  <circle cx="80" cy="440" r="210" fill="#38bdf8" opacity="0.14"/>
  <g transform="translate(110 112)">
    <path d="M0 68c0-22 18-40 40-40h78c12 0 23.3 5.7 30.8 15.2L172 72h92c25 0 46 20.6 46 46v92c0 25.4-20.6 46-46 46H40c-22 0-40-18-40-40V68Z" fill="url(#mark)"/>
    <path d="M58 132h166M58 174h126M58 216h158" stroke="#fff" stroke-width="17" stroke-linecap="round" opacity="0.92"/>
    <path d="M284 0l13 34 35 14-35 13-13 35-14-35-34-13 34-14 14-34Z" fill="${colors.green}"/>
  </g>
  <g font-family="Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif">
    <text x="500" y="205" fill="#ffffff" font-size="76" font-weight="850">Drive Scraper</text>
    <text x="505" y="260" fill="#dbeafe" font-size="30" font-weight="500">A production-ready monorepo for extracting Google Drive file metadata</text>
    <text x="506" y="318" fill="#a7f3d0" font-size="24" font-weight="700">React • Express • TypeScript • Docker • CI</text>
  </g>
</svg>
`;
}

function crc32(buf) {
  let c = ~0;
  for (const b of buf) {
    c ^= b;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([len, name, data, crc]);
}

function png(width, height, painter) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const row = y * (width * 4 + 1);
    raw[row] = 0;
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = painter(x, y);
      const i = row + 1 + x * 4;
      raw[i] = r;
      raw[i + 1] = g;
      raw[i + 2] = b;
      raw[i + 3] = a;
    }
  }

  const header = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    header,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function lerp(a, b, t) {
  return Math.round(a + (b - a) * t);
}

function logoPng(width, height) {
  return png(width, height, (x, y) => {
    const t = (x + y) / (width + height);
    const bg = [15, 23, 42];
    const accent = [14, 165, 233];
    let r = lerp(bg[0], 49, t);
    let g = lerp(bg[1], 46, t);
    let b = lerp(bg[2], 129, t);
    let a = 255;

    const cx = width * 0.33;
    const cy = height * 0.5;
    const rx = width * 0.18;
    const ry = height * 0.32;
    if (Math.abs(x - cx) < rx && Math.abs(y - cy) < ry) {
      r = lerp(accent[0], 124, t);
      g = lerp(accent[1], 58, t);
      b = lerp(accent[2], 237, t);
    }
    if (x > width * 0.42 && x < width * 0.78 && y > height * 0.35 && y < height * 0.42) [r, g, b] = [248, 250, 252];
    if (x > width * 0.42 && x < width * 0.68 && y > height * 0.49 && y < height * 0.56) [r, g, b] = [248, 250, 252];
    if (x > width * 0.42 && x < width * 0.73 && y > height * 0.63 && y < height * 0.7) [r, g, b] = [248, 250, 252];
    if (Math.abs(x - width * 0.78) + Math.abs(y - height * 0.25) < width * 0.045) [r, g, b] = [34, 197, 94];
    return [r, g, b, a];
  });
}

function icoFromPng(pngBuffer) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header[6] = 32;
  header[7] = 32;
  header[8] = 0;
  header[9] = 0;
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(pngBuffer.length, 14);
  header.writeUInt32LE(22, 18);
  return Buffer.concat([header, pngBuffer]);
}

function screenshot(name, title, subtitle) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="900" viewBox="0 0 1440 900" role="img" aria-labelledby="title desc">
  <title id="title">${title}</title>
  <desc id="desc">${subtitle}</desc>
  <rect width="1440" height="900" fill="#f8fafc"/>
  <rect x="72" y="64" width="1296" height="772" rx="28" fill="#ffffff" stroke="#dbe3ef"/>
  <rect x="72" y="64" width="1296" height="92" rx="28" fill="#0f172a"/>
  <circle cx="126" cy="110" r="12" fill="#ef4444"/>
  <circle cx="166" cy="110" r="12" fill="#f59e0b"/>
  <circle cx="206" cy="110" r="12" fill="#22c55e"/>
  <text x="104" y="248" fill="#102033" font-family="Inter, ui-sans-serif, system-ui" font-size="56" font-weight="800">${title}</text>
  <text x="108" y="306" fill="#475569" font-family="Inter, ui-sans-serif, system-ui" font-size="28">${subtitle}</text>
  <rect x="108" y="380" width="820" height="72" rx="16" fill="#e0f2fe" stroke="#bae6fd"/>
  <rect x="960" y="380" width="300" height="72" rx="16" fill="#0ea5e9"/>
  <rect x="108" y="520" width="1150" height="58" rx="12" fill="#f1f5f9"/>
  <rect x="108" y="602" width="1150" height="58" rx="12" fill="#f1f5f9"/>
  <rect x="108" y="684" width="1150" height="58" rx="12" fill="#f1f5f9"/>
  <text x="108" y="820" fill="#64748b" font-family="Inter, ui-sans-serif, system-ui" font-size="20">Placeholder screenshot: replace with live capture before publishing if desired. Asset: ${name}</text>
</svg>
`;
}

await write("assets/logo/logo.svg", svgLogo());
await write("assets/logo/logo-dark.svg", svgLogo({ dark: true }));
await write("assets/logo/logo-light.svg", svgLogo());
await write("assets/logo/logo-monochrome.svg", svgLogo({ mono: true }));
await write("assets/logo/icon.svg", iconSvg());
await write("assets/logo/readme-banner.svg", bannerSvg());
await write("assets/logo/logo.png", logoPng(960, 280));
const favicon = logoPng(32, 32);
await write("assets/logo/favicon.png", favicon);
await write("assets/logo/favicon.ico", icoFromPng(favicon));
await write("assets/logo/repository-social-preview.png", logoPng(1280, 640));

const screenshots = [
  ["dashboard.svg", "Dashboard", "Overview of extraction status and recent Drive folders"],
  ["main-page.svg", "Main Page", "Paste a Google Drive folder link and extract metadata"],
  ["search.svg", "Search", "Search and filter extracted Drive file results"],
  ["results.svg", "Results", "Browse file names, MIME types, view URLs, and download links"],
  ["settings.svg", "Settings", "Configure API origins and deployment settings"],
  ["api-example.svg", "Backend API", "Example response from the extraction endpoint"],
];

for (const [file, title, subtitle] of screenshots) {
  await write(`assets/screenshots/${file}`, screenshot(file, title, subtitle));
}

await write("assets/icons/.gitkeep", "");
