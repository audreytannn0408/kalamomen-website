#!/usr/bin/env node
/**
 * Generate a luxury, print-crisp Interactive PDF with real clickable hyperlinks
 * (Google Maps, Add to Google Calendar, and RSVP / Open Web Invite)
 * from any data/clients/<slug>.json file using Headless Chrome.
 *
 * Usage:
 *   node scripts/generate-interactive-pdf.mjs clara-daniel [--out=/path/to/file.pdf] [--base-url=https://kalamomen.vercel.app]
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const THEME_MAP = {
  "velvet-royale": { heroImage: "/images/01-velvet-royale.jpg", bg: "#231217", surface: "#2E1820", ink: "#FAF3EC", muted: "#D5BFC6", primary: "#D9B08C", isDark: true },
  "watercolor-swans": { heroImage: "/images/02-watercolor-swans.jpg", bg: "#F8F9FB", surface: "#FFFFFF", ink: "#2E3545", muted: "#657087", primary: "#6E85A8" },
  "enchanted-garden": { heroImage: "/images/03-enchanted-garden.jpg", bg: "#FAF8F2", surface: "#FFFFFF", ink: "#2F3A2F", muted: "#637263", primary: "#5D7A5B" },
  "fairytale-castle": { heroImage: "/images/04-fairytale-castle.jpg", bg: "#FDF9F3", surface: "#FFFFFF", ink: "#3C3028", muted: "#776558", primary: "#A67C52" },
  "mocha-baroque": { heroImage: "/images/05-mocha-baroque.jpg", bg: "#F8F3EC", surface: "#FFFDF9", ink: "#3B2B22", muted: "#745E51", primary: "#7C5A46" },
  "blush-petal": { heroImage: "/images/06-blush-petal.jpg", bg: "#FDF7F7", surface: "#FFFFFF", ink: "#3D2B30", muted: "#7B6168", primary: "#B46A7A" },
  "crimson-photobooth": { heroImage: "/images/07-crimson-photobooth.jpg", bg: "#FBF7F4", surface: "#FFFFFF", ink: "#26181A", muted: "#6B5255", primary: "#8F2233" },
  "manor-garden": { heroImage: "/images/08-manor-garden.jpg", bg: "#FDF9F4", surface: "#FFFFFF", ink: "#3A2B26", muted: "#74625A", primary: "#9E5B68" },
  "wisteria-conservatory": { heroImage: "/images/09-wisteria-conservatory.jpg", bg: "#FAF8FC", surface: "#FFFFFF", ink: "#322A3D", muted: "#6E627D", primary: "#7E679B" },
  "editorial-quiet-luxury": { heroImage: "/images/10-editorial-quiet-luxury.jpg", bg: "#FAF9F7", surface: "#FFFFFF", ink: "#1E1C1A", muted: "#66615B", primary: "#2C2925" },
  "seoul-ink-sketch": { heroImage: "/templates/korean/seoul-ink-sketch.webp", bg: "#FCF9F4", surface: "#FFFFFF", ink: "#2D2A26", muted: "#706A61", primary: "#5A5248" },
  "pastel-cloud-meadow": { heroImage: "/templates/korean/pastel-cloud-meadow.webp", bg: "#FBF9FB", surface: "#FFFFFF", ink: "#363240", muted: "#736D80", primary: "#8A7CA8" },
  "stacked-date-minimal": { heroImage: "/templates/korean/stacked-date-minimal.webp", bg: "#FAF9F6", surface: "#FFFFFF", ink: "#22211F", muted: "#6B6862", primary: "#3D3B37" },
  "sunlit-seoul-studio": { heroImage: "/templates/korean/sunlit-seoul-studio.webp", bg: "#FCF9F3", surface: "#FFFFFF", ink: "#332B24", muted: "#75695E", primary: "#9A7A5C" },
  "seoul-silk-ribbon": { heroImage: "/templates/korean/seoul-silk-ribbon.webp", bg: "#FCF9F9", surface: "#FFFFFF", ink: "#33282B", muted: "#756368", primary: "#9F6B76" },
};

function esc(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatGoogleCalDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "20270612T030000Z";
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function buildCalendarUrl(config) {
  const start = formatGoogleCalDate(config.event.dateISO);
  const endIso =
    config.event.endDateISO ||
    new Date(new Date(config.event.dateISO).getTime() + 5 * 60 * 60 * 1000).toISOString();
  const end = formatGoogleCalDate(endIso);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `The Wedding of ${config.couple.displayNames}`,
    dates: `${start}/${end}`,
    location: `${config.event.ceremony.venueName}, ${config.event.ceremony.address}`,
    details: "Digital Invitation by Kala Invites",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function fileToDataUri(absPath) {
  if (!fs.existsSync(absPath)) return "";
  const ext = path.extname(absPath).toLowerCase();
  const mime =
    ext === ".webp" ? "image/webp" : ext === ".png" ? "image/png" : "image/jpeg";
  const b64 = fs.readFileSync(absPath).toString("base64");
  return `data:${mime};base64,${b64}`;
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error("Headless Chrome not found. Set CHROME_PATH environment variable.");
}

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
if (!slug) {
  console.error("Usage: node scripts/generate-interactive-pdf.mjs <slug> [--out=output.pdf] [--base-url=https://kalamomen.vercel.app]");
  process.exit(1);
}

const flags = Object.fromEntries(
  args
    .filter((a) => a.startsWith("--"))
    .map((a) => {
      const [k, ...rest] = a.slice(2).split("=");
      return [k, rest.join("=")];
    })
);

const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const clientPath = path.join(repoRoot, "data", "clients", `${slug}.json`);
if (!fs.existsSync(clientPath)) {
  console.error(`Client config not found: ${clientPath}`);
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(clientPath, "utf8"));
const basePreset = THEME_MAP[config.themeId] || THEME_MAP["manor-garden"];
const theme = {
  ...basePreset,
  ...(config.customColors || {}),
};

const baseUrl = (flags["base-url"] || "https://kalamomen.vercel.app").replace(/\/+$/, "");
const webInviteUrl = `${baseUrl}/u/${config.slug}`;
const rsvpUrl = `${webInviteUrl}#rsvp`;
const calendarUrl = buildCalendarUrl(config);
const heroDataUri = fileToDataUri(path.join(repoRoot, "public", theme.heroImage.replace(/^\/+/, "")));

const isEn = config.lang === "en";
const btnTextColor = theme.isDark ? "#231217" : "#FFFFFF";

const swatchesHtml = (config.dressCode?.palette || [])
  .map(
    (s) => `
      <div class="swatch">
        <span class="dot" style="background:${esc(s.hex)}"></span>
        <span>${esc(s.name)}</span>
      </div>`
  )
  .join("");

const giftsHtml = (config.gifts?.accounts || [])
  .map(
    (acc) => `
      <div class="gift-box">
        <div class="kicker">${esc(acc.bank)}</div>
        <div class="acc-num">${esc(acc.accountNumber)}</div>
        <div class="muted">a.n. ${esc(acc.accountHolder)}</div>
      </div>`
  )
  .join("");

const html = `<!DOCTYPE html>
<html lang="${esc(config.lang || "id")}">
<head>
<meta charset="utf-8" />
<title>${esc(config.couple.displayNames)} — Interactive Invitation</title>
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: Georgia, "Times New Roman", serif;
    background: ${theme.bg};
    color: ${theme.ink};
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 210mm;
    min-height: 297mm;
    padding: 14mm;
    page-break-after: always;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .page:last-child { page-break-after: auto; }
  .card {
    background: ${theme.surface};
    border: 1px solid rgba(58, 43, 38, 0.14);
    border-radius: 20px;
    overflow: hidden;
  }
  .hero-img {
    width: 100%;
    height: 148mm;
    object-fit: cover;
    display: block;
  }
  .hero-body {
    padding: 10mm 12mm 11mm;
    text-align: center;
  }
  .kicker {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: ${theme.primary};
  }
  h1 {
    margin: 4mm 0 2mm;
    font-size: 36pt;
    font-weight: 400;
    line-height: 1.05;
  }
  .date-line {
    font-size: 13pt;
    font-style: italic;
    color: ${theme.muted};
    margin: 0 0 2mm;
  }
  .quote {
    margin: 5mm auto 0;
    max-width: 135mm;
    font-size: 10.5pt;
    font-style: italic;
    line-height: 1.55;
    color: ${theme.muted};
  }
  .btn-row {
    margin-top: 6mm;
    display: flex;
    justify-content: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .btn {
    display: inline-block;
    text-decoration: none;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 9.5pt;
    font-weight: 600;
    padding: 9px 18px;
    border-radius: 999px;
    background: ${theme.primary};
    color: ${btnTextColor};
  }
  .btn-outline {
    background: transparent;
    color: ${theme.ink};
    border: 1px solid rgba(58, 43, 38, 0.25);
  }
  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6mm;
  }
  .box {
    background: ${theme.surface};
    border: 1px solid rgba(58, 43, 38, 0.14);
    border-radius: 16px;
    padding: 7mm;
  }
  h2 {
    margin: 2mm 0 3mm;
    font-size: 18pt;
    font-weight: 400;
  }
  .muted {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 9.5pt;
    line-height: 1.5;
    color: ${theme.muted};
  }
  .swatches {
    display: flex;
    justify-content: center;
    gap: 18px;
    margin-top: 4mm;
  }
  .swatch {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 8.5pt;
    color: ${theme.muted};
  }
  .dot {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1px solid rgba(0,0,0,0.12);
    display: inline-block;
  }
  .gift-box {
    padding: 4mm 5mm;
    border-radius: 12px;
    border: 1px solid rgba(58, 43, 38, 0.12);
    background: ${theme.bg};
  }
  .acc-num {
    font-family: "Courier New", monospace;
    font-size: 13pt;
    font-weight: 700;
    margin: 2mm 0 1mm;
  }
  .footer {
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 8.5pt;
    color: ${theme.muted};
    margin-top: 4mm;
  }
  .footer a { color: ${theme.primary}; text-decoration: none; font-weight: 600; }
</style>
</head>
<body>
  <!-- PAGE 1: OPEN ILLUSTRATED HERO -->
  <div class="page">
    <div class="card">
      ${heroDataUri ? `<img class="hero-img" src="${heroDataUri}" alt="" />` : ""}
      <div class="hero-body">
        <div class="kicker">${isEn ? "WEDDING INVITATION" : "UNDANGAN PERNIKAHAN"}</div>
        <h1>${esc(config.couple.displayNames)}</h1>
        <p class="date-line">${esc(config.event.dateDisplay)} · ${esc(config.event.city)}</p>
        <p class="quote">&ldquo;${esc(config.couple.quote)}&rdquo;</p>
        <div class="btn-row">
          <a class="btn" href="${esc(rsvpUrl)}">${isEn ? "RSVP & Open Web Invitation" : "RSVP & Buka Undangan Web"}</a>
          <a class="btn btn-outline" href="${esc(calendarUrl)}">${isEn ? "Add to Google Calendar" : "Tambah ke Google Calendar"}</a>
        </div>
      </div>
    </div>
    <div class="footer">
      ${isEn ? "Interactive PDF Invitation · Tap any button to open Maps, Calendar, or RSVP" : "Interactive PDF Invitation · Klik tombol untuk membuka Maps, Kalender, atau RSVP"} ·
      <a href="${esc(webInviteUrl)}">${esc(webInviteUrl)}</a>
    </div>
  </div>

  <!-- PAGE 2: COUPLE, SCHEDULE, DRESS CODE & GIFT -->
  <div class="page">
    <div style="display:flex; flex-direction:column; gap:6mm;">
      <div class="grid-2">
        <div class="box" style="text-align:center;">
          <div class="kicker">${isEn ? "THE BRIDE" : "MEMPELAI WANITA"}</div>
          <h2>${esc(config.couple.bride.fullName)}</h2>
          <p class="muted">${esc(config.couple.bride.parentsLine)}</p>
        </div>
        <div class="box" style="text-align:center;">
          <div class="kicker">${isEn ? "THE GROOM" : "MEMPELAI PRIA"}</div>
          <h2>${esc(config.couple.groom.fullName)}</h2>
          <p class="muted">${esc(config.couple.groom.parentsLine)}</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="box">
          <div class="kicker">${esc(config.event.ceremony.title)}</div>
          <h2>${esc(config.event.ceremony.venueName)}</h2>
          <p class="muted"><strong>${esc(config.event.ceremony.dateDisplay)}</strong><br />${esc(config.event.ceremony.timeDisplay)}</p>
          <p class="muted">${esc(config.event.ceremony.address)}</p>
          <div class="btn-row" style="justify-content:flex-start; margin-top:4mm;">
            <a class="btn" href="${esc(config.event.ceremony.mapsUrl)}">${isEn ? "Open Google Maps" : "Buka Google Maps"}</a>
          </div>
        </div>
        <div class="box">
          <div class="kicker">${esc(config.event.reception.title)}</div>
          <h2>${esc(config.event.reception.venueName)}</h2>
          <p class="muted"><strong>${esc(config.event.reception.dateDisplay)}</strong><br />${esc(config.event.reception.timeDisplay)}</p>
          <p class="muted">${esc(config.event.reception.address)}</p>
          <div class="btn-row" style="justify-content:flex-start; margin-top:4mm;">
            <a class="btn" href="${esc(config.event.reception.mapsUrl)}">${isEn ? "Open Google Maps" : "Buka Google Maps"}</a>
          </div>
        </div>
      </div>

      <div class="box" style="text-align:center;">
        <div class="kicker">DRESS CODE</div>
        <p class="muted" style="margin:3mm auto 0; max-width:140mm;">${esc(config.dressCode?.note)}</p>
        <div class="swatches">${swatchesHtml}</div>
      </div>

      <div class="box">
        <div class="kicker" style="text-align:center;">${isEn ? "WEDDING GIFT & RSVP" : "TANDA KASIH & RSVP"}</div>
        <p class="muted" style="text-align:center; margin:2mm auto 4mm; max-width:145mm;">${esc(config.gifts?.intro)}</p>
        <div class="grid-2">${giftsHtml}</div>
        <div class="btn-row" style="margin-top:6mm;">
          <a class="btn" href="${esc(rsvpUrl)}">${isEn ? "Confirm Attendance (RSVP Online)" : "Konfirmasi Kehadiran (RSVP Online)"}</a>
          <a class="btn btn-outline" href="${esc(calendarUrl)}">${isEn ? "Save the Date" : "Simpan ke Kalender"}</a>
        </div>
      </div>
    </div>

    <div class="footer">
      Crafted by <a href="${esc(baseUrl)}">Kala Invites</a> · <a href="${esc(webInviteUrl)}">${esc(webInviteUrl)}</a>
    </div>
  </div>
</body>
</html>`;

const outPath = path.resolve(flags.out || path.join(repoRoot, `${slug}-interactive-invite.pdf`));
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const tmpHtml = path.join(os.tmpdir(), `kala-pdf-${slug}-${Date.now()}.html`);
fs.writeFileSync(tmpHtml, html, "utf8");

try {
  const chrome = findChrome();
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--print-to-pdf=${outPath}`,
      `file://${tmpHtml}`,
    ],
    { stdio: "pipe" }
  );
  const stats = fs.statSync(outPath);
  console.log(`Generated interactive PDF: ${outPath} (${Math.round(stats.size / 1024)} KB)`);
} finally {
  fs.rmSync(tmpHtml, { force: true });
}
