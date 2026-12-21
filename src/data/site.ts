export const TURNAROUND = "1–2 hari kerja";
export const EXPRESS_PRICE_LABEL = "+50k";
export const PDF_PRICE_LABEL = "< Rp 500k";
export const REVISIONS = "Revisi minor gratis 3×";

export const PRICE = {
  allIn: 199_000,
  allInWas: 349_000,
  domainMyId: 50_000,
  domainCom: 250_000,
  express: 50_000,
  admin: 200_000,
  bahasa: 75_000,
} as const;

export function kPrice(amount: number) {
  return `${Math.round(amount / 1000)}k`;
}

export type Category = "watercolor" | "korean" | "editorial" | "classic";

export type Template = {
  id: string;
  file: string;
  title: string;
  couple: string;
  category: Category;
  vibe: string;
  blurb: string;
  width?: number;
  height?: number;
};

export function templateImageSrc(template: Template) {
  return template.file.startsWith("/") ? template.file : `/images/${template.file}`;
}

export const templates: Template[] = [
  {
    id: "velvet-royale",
    file: "01-velvet-royale.jpg",
    title: "Velvet Royale",
    couple: "Elena & Adrian",
    category: "classic",
    vibe: "Classic Romance",
    blurb: "Malam beludru, lilin hangat, dan roman yang dalam.",
  },
  {
    id: "watercolor-swans",
    file: "02-watercolor-swans.jpg",
    title: "Watercolor Swans",
    couple: "Clara & Daniel",
    category: "watercolor",
    vibe: "Whimsical Watercolor",
    blurb: "Dua angsa, danau pastel, dan janji yang pelan.",
  },
  {
    id: "enchanted-garden",
    file: "03-enchanted-garden.jpg",
    title: "Enchanted Garden",
    couple: "Nadia & Julian",
    category: "watercolor",
    vibe: "Whimsical Watercolor",
    blurb: "Taman bunga, lengkung hijau, dan cahaya yang lembut.",
  },
  {
    id: "fairytale-castle",
    file: "04-fairytale-castle.jpg",
    title: "Fairytale Castle",
    couple: "Sofia & Liam",
    category: "watercolor",
    vibe: "Whimsical Watercolor",
    blurb: "Istana cerita, pita emas, dan awal yang manis.",
  },
  {
    id: "mocha-baroque",
    file: "05-mocha-baroque.jpg",
    title: "Mocha Baroque",
    couple: "Celine & Matteo",
    category: "classic",
    vibe: "Classic Romance",
    blurb: "Moka, mutiara, dan barok yang kalem.",
  },
  {
    id: "blush-petal",
    file: "06-blush-petal.jpg",
    title: "Blush Petal",
    couple: "Hana & Ezra",
    category: "watercolor",
    vibe: "Whimsical Watercolor",
    blurb: "Kelopak blush, pita, dan kertas yang hangat.",
  },
  {
    id: "crimson-photobooth",
    file: "07-crimson-photobooth.jpg",
    title: "Crimson Photobooth",
    couple: "Chloe & Nathan",
    category: "editorial",
    vibe: "Editorial & Photobooth",
    blurb: "Strip foto crimson, tirai beludru, tetap elegan.",
  },
  {
    id: "manor-garden",
    file: "08-manor-garden.jpg",
    title: "Manor Garden",
    couple: "Aurelia & Lucas",
    category: "watercolor",
    vibe: "Whimsical Watercolor",
    blurb: "Manor, air mancur, peony, dan taman yang dijemur matahari.",
  },
  {
    id: "wisteria-conservatory",
    file: "09-wisteria-conservatory.jpg",
    title: "Wisteria Conservatory",
    couple: "Isabelle & Oliver",
    category: "watercolor",
    vibe: "Whimsical Watercolor",
    blurb: "Wisteria, kaca konservatori, dan hujan yang lembut.",
  },
  {
    id: "editorial-quiet-luxury",
    file: "10-editorial-quiet-luxury.jpg",
    title: "Editorial Quiet Luxury",
    couple: "Camille & Henrik",
    category: "editorial",
    vibe: "Editorial & Photobooth",
    blurb: "Ruang putih, film tenang, dan quiet luxury.",
  },
  {
    id: "seoul-ink-sketch",
    file: "/templates/korean/seoul-ink-sketch.webp",
    title: "Seoul Ink Sketch",
    couple: "Sora & Noah",
    category: "korean",
    vibe: "Korean Wedding",
    blurb: "Sketsa tinta lembut, kertas krem hangat, dan romansa Seoul yang tenang.",
    width: 960,
    height: 1280,
  },
  {
    id: "pastel-cloud-meadow",
    file: "/templates/korean/pastel-cloud-meadow.webp",
    title: "Pastel Cloud Meadow",
    couple: "Yuna & Daniel",
    category: "korean",
    vibe: "Korean Wedding",
    blurb: "Awan pastel, padang bunga lembut, dan nuansa melamun yang manis.",
    width: 960,
    height: 1280,
  },
  {
    id: "stacked-date-minimal",
    file: "/templates/korean/stacked-date-minimal.webp",
    title: "Stacked Date Minimal",
    couple: "Minji & Lucas",
    category: "korean",
    vibe: "Korean Wedding",
    blurb: "Tipografi tanggal bertumpuk, ruang lega, dan minimalis ala studio Korea.",
    width: 960,
    height: 1280,
  },
  {
    id: "sunlit-seoul-studio",
    file: "/templates/korean/sunlit-seoul-studio.webp",
    title: "Sunlit Seoul Studio",
    couple: "Hana & Theo",
    category: "korean",
    vibe: "Korean Wedding",
    blurb: "Cahaya jendela pagi, potret hangat, dan gaya studio Seoul yang bersih.",
    width: 960,
    height: 1280,
  },
  {
    id: "seoul-silk-ribbon",
    file: "/templates/korean/seoul-silk-ribbon.webp",
    title: "Seoul Silk Ribbon",
    couple: "Jisoo & Ryan",
    category: "korean",
    vibe: "Korean Wedding",
    blurb: "Pita sutra halus, palet porselen, dan kesan anggun yang lembut.",
    width: 960,
    height: 1280,
  },
];

export const HERO_STYLE_IDS = [
  "manor-garden",
  "watercolor-swans",
  "enchanted-garden",
  "blush-petal",
  "fairytale-castle",
] as const;

export const filters = [
  { id: "all", label: "Semua (15)" },
  { id: "watercolor", label: "Whimsical Watercolor" },
  { id: "korean", label: "Korean" },
  { id: "editorial", label: "Editorial & Photobooth" },
  { id: "classic", label: "Classic Romance" },
] as const;

export type FilterId = (typeof filters)[number]["id"];

export function templateById(id: string) {
  return templates.find((template) => template.id === id);
}

export function heroTemplates() {
  return HERO_STYLE_IDS.map((id) => templateById(id)).filter((template): template is Template => Boolean(template));
}

export function filterTemplates(filter: FilterId) {
  if (filter === "all") return templates;
  return templates.filter((template) => template.category === filter);
}

export const allInPackage = {
  id: "all-in" as const,
  name: "All-In Digital Invitation",
  themes: "Semua Tema: Whimsical, Editorial, Korean, Playful",
  price: PRICE.allIn,
  was: PRICE.allInWas,
  turnaround: TURNAROUND,
  blurb: "Satu harga untuk semua tema. Paletnya bisa disesuaikan, RSVP-nya masuk spreadsheet, tamunya tanpa batas.",
  includes: [
    "Bebas pilih tema apa saja",
    "Penyesuaian palet warna & nuansa",
    "RSVP Auto-Sync ke Google Sheets",
    "Unlimited nama tamu",
    "Musik latar & love story",
    "Google Maps & amplop digital",
    "Bersih tanpa watermark",
    REVISIONS,
  ],
};

export const valueRows: { market: string; kala: string; emphasize?: "curated" }[] = [
  {
    market: "Desain pasaran & kaku",
    kala: "Desain curated & bisa sesuaikan palet warna acara",
    emphasize: "curated",
  },
  {
    market: "Input sendiri lewat form kaku",
    kala: `Terima beres ${TURNAROUND} + revisi minor gratis 3×`,
  },
  {
    market: "RSVP cuma numpuk di halaman web",
    kala: "RSVP Auto-Sync rapi ke Google Sheets",
  },
  {
    market: "Ada watermark/iklan & batas tamu",
    kala: "Bersih tanpa watermark & Unlimited nama tamu",
  },
  {
    market: "Tidak ada opsi PDF",
    kala: "Tersedia opsi Interactive PDF buat keluarga/orang tua",
  },
];

export const addOnCards = [
  {
    id: "domain",
    name: "Custom Domain",
    detail: "Link undangan dengan nama kalian sendiri.",
    prices: [`.my.id +${kPrice(PRICE.domainMyId)}`, `.com +${kPrice(PRICE.domainCom)}`],
  },
  {
    id: "express",
    name: "Express 24 Jam",
    detail: "Selesai dalam 24 jam setelah DP dan materi lengkap.",
    prices: [EXPRESS_PRICE_LABEL],
  },
  {
    id: "admin",
    name: "Admin Guest List",
    detail: "Kami bantu rapikan daftar tamu sebelum link disebar.",
    prices: [`+${kPrice(PRICE.admin)}`],
  },
  {
    id: "bahasa",
    name: "Extra Bahasa",
    detail: "Undangan dwibahasa, misalnya Indonesia dan Inggris.",
    prices: [`+${kPrice(PRICE.bahasa)}`],
  },
  {
    id: "pdf",
    name: "Interactive PDF Invite",
    detail: "File undangan yang tetap terasa hidup, bukan PDF kaku.",
    prices: [PDF_PRICE_LABEL],
  },
];

export const orderAddOns = [
  { id: "domain-myid", name: "Custom Domain .my.id", priceLabel: `+${kPrice(PRICE.domainMyId)}` },
  { id: "domain-com", name: "Custom Domain .com", priceLabel: `+${kPrice(PRICE.domainCom)}` },
  { id: "express", name: "Express 24 Jam", priceLabel: EXPRESS_PRICE_LABEL },
  { id: "admin", name: "Admin Guest List", priceLabel: `+${kPrice(PRICE.admin)}` },
  { id: "bahasa", name: "Extra Bahasa", priceLabel: `+${kPrice(PRICE.bahasa)}` },
  { id: "pdf", name: "Interactive PDF Invite", priceLabel: PDF_PRICE_LABEL },
] as const;

export type OrderAddOnId = (typeof orderAddOns)[number]["id"];

export const eventTypes = ["Wedding", "Sweet 17", "Birthday / Intimate Event"] as const;
export type EventType = (typeof eventTypes)[number];

export const palettes = [
  "Ikuti palet tema",
  "Cotton Paper & Peony Blush",
  "Meadow Sage & Buttercream",
  "Periwinkle Wash",
  "Blush & Sage",
  "Custom",
] as const;

export const illustrations = [
  "Ikuti ilustrasi tema",
  "Floral arch & pressed botanicals",
  "Angsa, pita, & wax seal",
  "Storybook castle",
  "Custom request",
] as const;

export const steps = [
  {
    n: "01",
    title: "Pilih Tema & Paket",
    body: `Bolak-balik Pilihan Design, lalu kunci temanya. Semua tema satu harga all-in Rp ${kPrice(PRICE.allIn)}, dikerjakan ${TURNAROUND}.`,
  },
  {
    n: "02",
    title: "Isi Format Order & Kirim ke DM/WA",
    body: `Salin format order, lalu kirim ke DM Instagram @kalamomen.invites. Centang Express 24 Jam kalau kamu butuh selesai dalam 24 jam — add-on-nya ${EXPRESS_PRICE_LABEL}.`,
  },
  {
    n: "03",
    title: "DP 50%",
    body: "Slot soft-launch dikunci setelah DP masuk dan materi lengkap. Baru kami mulai menggambar.",
  },
  {
    n: "04",
    title: "Preview & Revisi Minor Gratis 3×",
    body: `Preview datang dalam ${TURNAROUND}. ${REVISIONS}. Kalau kamu mengambil Express 24 Jam (${EXPRESS_PRICE_LABEL}), preview-nya menyusul dalam 24 jam.`,
  },
  {
    n: "05",
    title: "Pelunasan & Link Siap Sebar",
    body: "Setelah kamu senang dengan preview-nya, pelunasan, lalu link undangan siap dikirim ke tamu.",
  },
];

export const faqs = [
  {
    q: "Berapa lama pengerjaannya?",
    a: `Paket All-In Digital Invitation selesai dalam ${TURNAROUND}, dihitung setelah DP masuk dan materi lengkap (nama, tanggal, lokasi, foto, dan lagu kalau ada). Kalau butuh lebih cepat, Express 24 Jam tersedia seharga ${EXPRESS_PRICE_LABEL} selama slot soft-launch masih ada.`,
  },
  {
    q: "Semua tema harganya sama?",
    a: `Ya. Whimsical, Editorial, Korean, dan Playful masuk satu paket All-In Digital Invitation: Rp ${kPrice(PRICE.allIn)} di soft-launch, dari ${kPrice(PRICE.allInWas)}. Sudah termasuk pilihan tema, penyesuaian palet & nuansa, RSVP ke Google Sheets, unlimited tamu, musik, maps, amplop digital, tanpa watermark, dan revisi minor gratis 3×.`,
  },
  {
    q: "Nama tamu benar-benar unlimited?",
    a: `Ya. Di paket all-in Rp ${kPrice(PRICE.allIn)}, nama tamu unlimited tanpa biaya per nama, dan undangannya bersih tanpa watermark.`,
  },
  {
    q: "Warna dan ilustrasinya bisa diganti?",
    a: `Bisa. Kamu boleh ikut palet dan lukisan temanya, atau request warna dan elemen sendiri lewat Format Order. ${REVISIONS}. Kalau arah desainnya berubah besar, kita obrolin dulu biar tetap adil.`,
  },
  {
    q: "Ada opsi Interactive PDF?",
    a: `Ada. Selain undangan web, Interactive PDF Invite tersedia ${PDF_PRICE_LABEL} — untuk yang tetap mau file, dengan rasa yang lebih hidup dari PDF biasa.`,
  },
  {
    q: "Selain wedding, bisa untuk acara lain?",
    a: "Bisa. Sweet 17, ulang tahun, tunangan, dan intimate celebration lain. Makanya kalimatnya “Ceritamu, dilukis jadi undangan.” — ceritanya nggak harus pernikahan.",
  },
  {
    q: "Alur bayarnya gimana?",
    a: `DP 50% mengunci slot dan mulai pengerjaan ${TURNAROUND}. Setelah preview beres dan revisi minor gratis 3× selesai, pelunasan — lalu link siap sebar.`,
  },
];

export const rsvpRows = [
  { name: "Sari Wulandari", status: "Hadir", pax: "2" },
  { name: "Dimas Pratama", status: "Hadir", pax: "1" },
  { name: "Keisha Amara", status: "Belum", pax: "—" },
  { name: "Raka Mahendra", status: "Tidak hadir", pax: "0" },
  { name: "Intan Savitri", status: "Hadir", pax: "2" },
];

export type OrderDraft = {
  eventType: EventType;
  themeId: string;
  palette: (typeof palettes)[number];
  paletteNote: string;
  illustration: (typeof illustrations)[number];
  customRequest: string;
  date: string;
  addOnIds: OrderAddOnId[];
};

export function buildOrderMessage(draft: OrderDraft) {
  const theme = templateById(draft.themeId);
  const pack = allInPackage;
  const dateLabel = draft.date
    ? new Date(`${draft.date}T00:00:00`).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "(belum diisi)";
  const paletteLabel =
    draft.palette === "Custom"
      ? draft.paletteNote.trim() || "Custom (belum diisi)"
      : draft.palette;
  const illustrationLabel =
    draft.illustration === "Custom request"
      ? draft.customRequest.trim() || "Custom request (belum diisi)"
      : draft.illustration;
  const selectedAddOns = orderAddOns.filter((addOn) => draft.addOnIds.includes(addOn.id));
  const express = draft.addOnIds.includes("express");
  const eta = express ? `Express 24 Jam (${EXPRESS_PRICE_LABEL})` : TURNAROUND;

  return [
    "Halo Kala Invites,",
    "",
    "Aku mau pesan undangan digital ya.",
    "",
    `• Acara: ${draft.eventType}`,
    `• Paket: ${pack.name} — Rp ${kPrice(pack.price)} (soft-launch, dari ${kPrice(pack.was)})`,
    `• Tema yang dicakup: ${pack.themes}`,
    `• Estimasi: ${eta}`,
    `• Tema favorit: ${theme ? `${theme.title} — ${theme.couple}` : "(belum dipilih)"}`,
    `• Palet warna: ${paletteLabel}`,
    `• Ilustrasi: ${illustrationLabel}`,
    `• Tanggal acara: ${dateLabel}`,
    selectedAddOns.length
      ? `• Add-on: ${selectedAddOns.map((addOn) => `${addOn.name} (${addOn.priceLabel})`).join(", ")}`
      : "• Add-on: tidak ada",
    "",
    "Terima kasih, ditunggu kabarnya ya!",
  ].join("\n");
}

export const INSTAGRAM_URL = "https://www.instagram.com/kalamomen.invites/";
export const THREADS_URL = "https://www.threads.net/@kalamomen.invites";
export const HANDLE = "@kalamomen.invites";
