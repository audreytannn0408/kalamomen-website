#!/usr/bin/env node
/**
 * Scaffold a new Kala Invites client JSON file in 1 command.
 * Usage:
 *   node scripts/new-client.mjs nadia-julian --theme=manor-garden --bride=Nadia --groom=Julian --lang=id
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const slugArg = args.find((a) => !a.startsWith("--"));

if (!slugArg) {
  console.error("Usage: node scripts/new-client.mjs <slug> [--theme=manor-garden] [--bride=Nadia] [--groom=Julian] [--lang=id]");
  process.exit(1);
}

const flags = Object.fromEntries(
  args
    .filter((a) => a.startsWith("--"))
    .map((a) => {
      const [k, ...rest] = a.slice(2).split("=");
      return [k, rest.join("=") || "true"];
    })
);

const slug = slugArg.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
const bride = flags.bride || slug.split("-")[0]?.replace(/^./, (c) => c.toUpperCase()) || "Clara";
const groom = flags.groom || slug.split("-")[1]?.replace(/^./, (c) => c.toUpperCase()) || "Daniel";
const themeId = flags.theme || "manor-garden";
const lang = flags.lang === "en" ? "en" : "id";

const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(repoRoot, "data", "clients");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${slug}.json`);

if (fs.existsSync(outPath) && flags.force !== "true") {
  console.error(`File already exists: ${outPath} (pass --force=true to overwrite)`);
  process.exit(1);
}

const template = {
  slug,
  themeId,
  lang,
  eventType: "wedding",
  couple: {
    displayNames: `${bride} & ${groom}`,
    monogram: `${bride[0].toUpperCase()} & ${groom[0].toUpperCase()}`,
    subtitle: "The Wedding Celebration",
    quote:
      lang === "en"
        ? "Two hearts, one quiet promise, and a lifetime of mornings together."
        : "Di antara jutaan langkah di dunia, terima kasih telah memilih berjalan bersama di satu cerita yang sama.",
    quoteAuthor: `${bride} & ${groom}`,
    bride: {
      shortName: bride,
      fullName: `${bride} Wijaya`,
      parentsLine:
        lang === "en"
          ? "Daughter of Mr. & Mrs. Wijaya"
          : "Putri dari Bpk. & Ibu Wijaya",
    },
    groom: {
      shortName: groom,
      fullName: `${groom} Pratama`,
      parentsLine:
        lang === "en"
          ? "Son of Mr. & Mrs. Pratama"
          : "Putra dari Bpk. & Ibu Pratama",
    },
  },
  event: {
    dateISO: "2027-07-17T10:00:00+07:00",
    endDateISO: "2027-07-17T21:00:00+07:00",
    dateDisplay: lang === "en" ? "Saturday, 17 July 2027" : "Sabtu, 17 Juli 2027",
    city: "Jakarta",
    ceremony: {
      title: lang === "en" ? "Holy Matrimony" : "Akad / Pemberkatan Nikah",
      dateDisplay: lang === "en" ? "Saturday, 17 July 2027" : "Sabtu, 17 Juli 2027",
      timeDisplay: "10.00 – 12.00 WIB",
      venueName: "Plataran Menteng",
      address: "Jl. HOS. Cokroaminoto No. 42, Jakarta Pusat",
      mapsUrl: "https://maps.google.com/?q=Plataran+Menteng+Jakarta",
    },
    reception: {
      title: lang === "en" ? "Dinner Reception" : "Resepsi Pernikahan",
      dateDisplay: lang === "en" ? "Saturday, 17 July 2027" : "Sabtu, 17 Juli 2027",
      timeDisplay: "18.00 – 21.00 WIB",
      venueName: "The Dharmawangsa Jakarta",
      address: "Jl. Brawijaya Raya No. 26, Jakarta Selatan",
      mapsUrl: "https://maps.google.com/?q=The+Dharmawangsa+Jakarta",
    },
  },
  loveStory: [
    {
      year: "2022",
      title: lang === "en" ? "First Hello" : "Pertemuan Pertama",
      story:
        lang === "en"
          ? "A quiet conversation that became the start of our favorite chapter."
          : "Obrolan singkat yang tanpa sadar menjadi awal cerita terpanjang kami.",
    },
  ],
  dressCode: {
    note:
      lang === "en"
        ? "We kindly invite guests to wear soft pastel or warm neutral tones."
        : "Kami sangat senang bila Bapak/Ibu/Saudara/i berkenan mengenakan busana bernuansa pastel atau earth tone lembut.",
    palette: [
      { name: "Ivory", hex: "#F5EFE6" },
      { name: "Dusty Rose", hex: "#C88E99" },
      { name: "Sage", hex: "#9EB293" },
    ],
  },
  gallery: [{ src: "/images/08-manor-garden.jpg", caption: `${bride} & ${groom}` }],
  gifts: {
    enabled: true,
    intro:
      lang === "en"
        ? "Your presence and prayers are our greatest gift. Should you wish to bless us:"
        : "Doa restu Bapak/Ibu/Saudara/i merupakan karunia terindah bagi kami. Namun bila berkenan memberikan tanda kasih:",
    accounts: [
      { bank: "BCA", accountNumber: "5271000000", accountHolder: `${bride} Wijaya` },
    ],
  },
  rsvp: {
    enabled: true,
    deadlineDisplay: lang === "en" ? "3 July 2027" : "3 Juli 2027",
    maxGuests: 4,
    webhookUrl: "",
    initialWishes: [],
  },
};

fs.writeFileSync(outPath, JSON.stringify(template, null, 2) + "\n", "utf8");
console.log(`Created ${outPath}`);
console.log(`Live route once deployed: https://kalamomen.vercel.app/u/${slug}`);
