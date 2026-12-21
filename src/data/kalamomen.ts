export interface EventOption {
  id: string;
  label: string;
  shortLabel: string;
  previewEyebrow: string;
  previewTitle: string;
  previewSubtitle: string;
  previewDate: string;
  previewVenue: string;
}

export interface VibeOption {
  id: string;
  name: string;
  tagline: string;
  bg: string;
  surface: string;
  text: string;
  accent: string;
  muted: string;
  swatch: [string, string, string];
  motif: 'classic' | 'botanical' | 'blush' | 'dusty-blue' | 'lilac' | 'custom';
}

export interface VisualStyleOption {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
}

export interface TierOption {
  id: 'minimalist' | 'watercolor';
  name: string;
  badge?: string;
  price: number;
  normalPrice?: number;
  styleLabel: string;
  styleDetail: string;
  timeline: string;
  revisions: string;
  activePeriod: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  number: string;
  thumbnails: { src: string; alt: string; kind: 'square' | 'phone' }[];
}

export interface AddOnOption {
  id: string;
  label: string;
  detail: string;
  price: number;
  exclusiveGroup?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Wedding' | 'Birthday' | 'Custom';
  subtitle: string;
  description: string;
  url: string;
  pills: string[];
  theme: 'bloomshire' | 'gazebo' | 'blush' | 'curtains' | 'embossed' | 'sweet17';
  sampleName: string;
  preview: string;
}

export const EVENT_OPTIONS: EventOption[] = [
  {
    id: 'wedding',
    label: 'Wedding',
    shortLabel: 'Wedding',
    previewEyebrow: 'THE WEDDING CELEBRATION OF',
    previewTitle: 'Clara & Daniel',
    previewSubtitle: 'Dengan penuh sukacita, kami mengundang kehadiranmu di hari bahagia kami.',
    previewDate: 'Sabtu, 18 Oktober 2026 • 18.00 WIB',
    previewVenue: 'Glasshouse Garden, Jakarta Selatan',
  },
  {
    id: 'lamaran',
    label: 'Lamaran / Sangjit',
    shortLabel: 'Lamaran / Sangjit',
    previewEyebrow: 'THE ENGAGEMENT & SANGJIT OF',
    previewTitle: 'Clara & Daniel',
    previewSubtitle: 'Sebuah langkah awal penuh syukur bersama keluarga dan sahabat terdekat.',
    previewDate: 'Minggu, 12 Juli 2026 • 11.00 WIB',
    previewVenue: 'The Conservatory, Menteng Jakarta',
  },
  {
    id: 'birthday',
    label: 'Birthday / Sweet 17',
    shortLabel: 'Sweet 17',
    previewEyebrow: "YOU'RE INVITED TO CELEBRATE",
    previewTitle: "Maya's 17th",
    previewSubtitle: 'An intimate dinner, music, and unforgettable memories under the lights.',
    previewDate: 'Sabtu, 22 Agustus 2026 • 19.00 WIB',
    previewVenue: 'Atelier Rooftop, SCBD Jakarta',
  },
  {
    id: 'bridal',
    label: 'Bridal Shower',
    shortLabel: 'Bridal Shower',
    previewEyebrow: 'A TOAST TO THE BRIDE-TO-BE',
    previewTitle: "Nadya's Soirée",
    previewSubtitle: 'Afternoon tea, florals, and heartfelt stories before the big day.',
    previewDate: 'Sabtu, 5 September 2026 • 15.00 WIB',
    previewVenue: 'Le Jardin Salon, Senopati',
  },
  {
    id: 'baby',
    label: 'Baby Shower',
    shortLabel: 'Baby Shower',
    previewEyebrow: 'OH BABY • CELEBRATING',
    previewTitle: 'Baby Oliver',
    previewSubtitle: 'Menyambut kehadiran si kecil dengan doa hangat dan kebersamaan.',
    previewDate: 'Minggu, 29 November 2026 • 13.00 WIB',
    previewVenue: 'Sunroom Pavilion, Kemang',
  },
  {
    id: 'custom',
    label: 'Custom Event Website',
    shortLabel: 'Custom Event',
    previewEyebrow: 'PRIVATE INVITATION & RSVP',
    previewTitle: 'Lumina Gala',
    previewSubtitle: 'Interactive microsite khusus untuk private dinner, brand launch, atau intimate gathering.',
    previewDate: 'Jumat, 13 November 2026 • 19.30 WIB',
    previewVenue: 'The Langham Ballroom, Jakarta',
  },
];

export const VIBE_OPTIONS: VibeOption[] = [
  {
    id: 'sage',
    name: 'Sage',
    tagline: 'Garden Watercolor',
    bg: '#F4F6F1',
    surface: '#E6ECE0',
    text: '#2B3A2A',
    accent: '#7D8E70',
    muted: '#5D6E59',
    swatch: ['#F4F6F1', '#A9B99B', '#7D8E70'],
    motif: 'botanical',
  },
  {
    id: 'blush',
    name: 'Blush',
    tagline: 'Romantic Fairytale',
    bg: '#FDF5F6',
    surface: '#F7E6E9',
    text: '#4A2B32',
    accent: '#C98A95',
    muted: '#8B626B',
    swatch: ['#FDF5F6', '#E4B5BE', '#C98A95'],
    motif: 'blush',
  },
  {
    id: 'dusty-blue',
    name: 'Dusty Blue',
    tagline: 'Soft & Dreamy',
    bg: '#F3F6F9',
    surface: '#E3EAF1',
    text: '#2C3A48',
    accent: '#8CA3B8',
    muted: '#5F7386',
    swatch: ['#F3F6F9', '#B7C7D6', '#8CA3B8'],
    motif: 'dusty-blue',
  },
  {
    id: 'lilac',
    name: 'Lilac',
    tagline: 'Sweet & Ethereal',
    bg: '#F8F5FB',
    surface: '#ECE5F3',
    text: '#3B2F49',
    accent: '#A692BE',
    muted: '#75658A',
    swatch: ['#F8F5FB', '#D2C5E2', '#A692BE'],
    motif: 'lilac',
  },
  {
    id: 'ivory-gold',
    name: 'Ivory-Gold',
    tagline: 'Timeless Classic',
    bg: '#FBF7F0',
    surface: '#F4ECE1',
    text: '#3D2A1D',
    accent: '#C5A472',
    muted: '#7B6756',
    swatch: ['#FBF7F0', '#E3D0AC', '#C5A472'],
    motif: 'classic',
  },
  {
    id: 'custom-color',
    name: 'Custom',
    tagline: 'Tulis warna / palet sendiri',
    bg: '#FBF7F0',
    surface: '#F4ECE1',
    text: '#3D2A1D',
    accent: '#9C7A4C',
    muted: '#7B6756',
    swatch: ['#A9B99B', '#E4B5BE', '#A692BE'],
    motif: 'custom',
  },
];

export interface IllustrationOption {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
  image?: string;
  tierHint: 'watercolor' | 'minimalist' | 'both';
}

export const ILLUSTRATION_OPTIONS: IllustrationOption[] = [
  {
    id: 'swans',
    label: 'Swans',
    subtitle: 'Dua angsa watercolor',
    badge: 'Watercolor Swans',
    image: '/images/portfolio/curtains-open.webp',
    tierHint: 'watercolor',
  },
  {
    id: 'floral-garden',
    label: 'Floral Garden',
    subtitle: 'Taman bunga & peony',
    badge: 'Watercolor Floral Garden',
    image: '/images/portfolio/bloomshire-open.webp',
    tierHint: 'watercolor',
  },
  {
    id: 'castle',
    label: 'Istana Fairytale',
    subtitle: 'Kastil dongeng blush',
    badge: 'Watercolor Fairytale Castle',
    image: '/images/portfolio/blush-open.webp',
    tierHint: 'watercolor',
  },
  {
    id: 'gazebo',
    label: 'Gazebo',
    subtitle: 'Gazebo taman & wisteria',
    badge: 'Watercolor Gazebo',
    image: '/images/portfolio/gazebo-open.webp',
    tierHint: 'watercolor',
  },
  {
    id: 'custom-illustration',
    label: 'Custom',
    subtitle: 'Tulis request bebas',
    badge: 'Ilustrasi Custom Request',
    tierHint: 'watercolor',
  },
  {
    id: 'plain',
    label: 'Tanpa Ilustrasi',
    subtitle: 'Minimalis / foto prewed',
    badge: 'Minimalist / Plain',
    image: '/images/portfolio/embossed-open.webp',
    tierHint: 'minimalist',
  },
];

export const TIER_OPTIONS: TierOption[] = [
  {
    id: 'minimalist',
    name: 'Minimalist / Plain',
    number: '01',
    badge: 'Soft-Launch Promo',
    price: 149000,
    normalPrice: 249000,
    timeline: '1–2 hari kerja',
    revisions: '2× revisi minor',
    activePeriod: 'Masa aktif 6 bulan',
    styleLabel: 'Gaya Visual: Plain / Minimalist',
    styleDetail: 'Tipografi & layout clean minimalis, atau pakai foto prewed sendiri — dibuka lewat amplop segel lilin interaktif.',
    description: 'Untuk yang suka tampilan bersih, elegan, dan timeless: desain minimalis atau foto prewed sendiri.',
    features: [
      'Tipografi & layout clean minimalis atau foto prewed sendiri',
      'Amplop segel lilin interaktif',
      'Auto musik latar',
      'RSVP & ucapan tamu real-time',
      'Amplop digital / Wedding Gift',
      'Self-Service Guest Sheet (auto-link ?to= + rekap RSVP)',
      'Gratis 2× revisi minor • Masa aktif 6 bulan',
    ],
    thumbnails: [{ src: '/images/embossed-envelope.webp', alt: 'Amplop emboss dengan segel lilin burgundy', kind: 'square' }],
  },
  {
    id: 'watercolor',
    name: 'Watercolor / Illustrated',
    number: '02',
    badge: 'Most Popular',
    price: 299000,
    normalPrice: 449000,
    timeline: '3–5 hari kerja',
    revisions: '3× revisi minor',
    activePeriod: 'Masa aktif 12 bulan',
    styleLabel: 'Gaya Visual: Ilustrasi Watercolor',
    styleDetail: 'Custom ilustrasi watercolor (angsa, gazebo, kastil, floral) atau mix dengan foto prewed, dengan palet warna & vibe custom.',
    description: 'Undangan bercerita dengan ilustrasi watercolor custom — angsa, gazebo, kastil, atau floral — atau mix dengan foto prewed.',
    features: [
      'Custom ilustrasi watercolor (angsa, gazebo, kastil, floral)',
      'Bisa mix ilustrasi dengan foto prewed',
      'Palet warna & vibe custom',
      'Semua fitur interaktif Minimalist / Plain',
      'Love story timeline & galeri editorial',
      'Self-Service Guest Sheet + template chat WA siap kirim',
      'Gratis 3× revisi minor • Masa aktif 12 bulan',
    ],
    thumbnails: [
      { src: '/images/watercolor-swans.webp', alt: 'Ilustrasi watercolor dua angsa di danau', kind: 'phone' },
      { src: '/images/watercolor-garden.webp', alt: 'Ilustrasi watercolor gazebo taman bunga', kind: 'phone' },
    ],
    highlighted: true,
  },
];

export const ADD_ON_OPTIONS: AddOnOption[] = [
  {
    id: 'domain-myid',
    label: 'Custom Domain .my.id',
    detail: 'Link cantik mis. claradaniel.my.id (1 tahun)',
    price: 50000,
    exclusiveGroup: 'domain',
  },
  {
    id: 'domain-com',
    label: 'Custom Domain .com',
    detail: 'Link premium mis. claradaniel.com (1 tahun)',
    price: 250000,
    exclusiveGroup: 'domain',
  },
  {
    id: 'express-24h',
    label: 'Express 24 Jam',
    detail: 'Prioritas pengerjaan selesai dalam 1×24 jam',
    price: 150000,
  },
  {
    id: 'dfy-guest',
    label: 'Admin Guest List & WA Blast',
    detail: 'Tim kami bantu input daftar tamu & siapkan pesan WA',
    price: 200000,
  },
  {
    id: 'extra-lang',
    label: 'Extra Bahasa',
    detail: 'Tambahan toggle Bahasa Inggris / Mandarin / lainnya',
    price: 75000,
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'bloomshire',
    title: 'Bloomshire Sage Fairytale',
    category: 'Wedding',
    subtitle: 'Full Watercolor Botanical + Auto Music',
    description: 'Nuansa taman sage lembut dengan ilustrasi botani cat air, tipografi editorial, dan alunan musik otomatis saat undangan dibuka.',
    url: 'https://audrey-remi-bloomshire.vercel.app/?to=Tamu+Undangan',
    pills: ['Watercolor Botanical', 'Auto Music', 'Interactive RSVP'],
    theme: 'bloomshire',
    preview: '/images/portfolio/bloomshire-open.webp',
    sampleName: 'Clara & Daniel',
  },
  {
    id: 'gazebo',
    title: 'Garden Gazebo Arch',
    category: 'Wedding',
    subtitle: 'Full-Bleed Marble Gazebo & Wisteria',
    description: 'Pembuka penuh pesona dengan gazebo marmer dan wisteria menjuntai—memberi kesan garden wedding mewah sejak detik pertama.',
    url: 'https://audrey-remi-garden-gazebo.vercel.app/?to=Tamu+Undangan',
    pills: ['Full-Bleed Arch', 'Wisteria Art', 'Romantic Scroll'],
    theme: 'gazebo',
    preview: '/images/portfolio/gazebo-open.webp',
    sampleName: 'Clara & Daniel',
  },
  {
    id: 'blush',
    title: 'Blush Pink Castle',
    category: 'Wedding',
    subtitle: 'Blush & Ivory Romantic Fairytale',
    description: 'Palet blush pink dan ivory hangat berpadu siluet kastil dongeng untuk pasangan yang mendambakan suasana dreamy nan elegan.',
    url: 'https://audrey-remi-blush-bloom.vercel.app/?to=Tamu+Undangan',
    pills: ['Fairytale Castle', 'Blush & Ivory', 'Dreamy Motion'],
    theme: 'blush',
    preview: '/images/portfolio/blush-open.webp',
    sampleName: 'Clara & Daniel',
  },
  {
    id: 'curtains',
    title: 'Pink Silk Curtains & Swans',
    category: 'Wedding',
    subtitle: 'Interactive Parting Curtains',
    description: 'Tirai sutra merah muda yang benar-benar tersibak saat diketuk, dihiasi ilustrasi angsa klasik untuk efek teaterikal yang tak terlupakan.',
    url: 'https://audrey-remi-curtains-swans.vercel.app/?to=Tamu+Undangan',
    pills: ['Parting Curtains', 'Classic Swans', 'Tactile Reveal'],
    theme: 'curtains',
    preview: '/images/portfolio/curtains-open.webp',
    sampleName: 'Clara & Daniel',
  },
  {
    id: 'embossed',
    title: 'Embossed Burgundy Wax Seal',
    category: 'Wedding',
    subtitle: 'Tactile Envelope & Wax Seal',
    description: 'Amplop kertas tekstur emboss dengan segel lilin burgundy klasik—rasa membuka undangan fisik mewah langsung dari layar ponsel.',
    url: 'https://audrey-remi-embossed.vercel.app/?to=Tamu+Undangan',
    pills: ['Burgundy Wax Seal', 'Embossed Paper', 'Royal Editorial'],
    theme: 'embossed',
    preview: '/images/portfolio/embossed-open.webp',
    sampleName: 'Clara & Daniel',
  },
  {
    id: 'sweet17',
    title: 'Sweet 17 Interactive',
    category: 'Birthday',
    subtitle: 'Modern Interactive Celebration',
    description: 'Undangan ulang tahun & Sweet 17 yang modern, playful namun tetap chic—dilengkapi dress code board, countdown, dan RSVP praktis.',
    url: 'https://sweet17-invitation-demo.vercel.app/?to=Maya',
    pills: ['Sweet 17 / Birthday', 'Modern Chic', 'Guest RSVP'],
    theme: 'sweet17',
    preview: '/images/portfolio/sweet17-open.webp',
    sampleName: "Maya's 17th",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Pilih Vibe & Kirim Format Order',
    desc: 'Racik warna, ilustrasi watercolor, dan paket di customizer, lalu kirim Format Order ke DM Instagram @kalamomen.invites atau WhatsApp.',
  },
  {
    step: '02',
    title: 'Konfirmasi & DP 50%',
    desc: 'Kami konfirmasi konsep, ketersediaan slot, dan total harga. Setelah DP 50%, slot pengerjaanmu langsung diamankan.',
  },
  {
    step: '03',
    title: 'Kirim Data Acara, Foto & Lagu',
    desc: 'Kirim detail acara (nama, tanggal, jam, lokasi, rekening gift), foto prewed bila ada, dan lagu favorit untuk musik latar.',
  },
  {
    step: '04',
    title: 'Cek Preview & Revisi',
    desc: 'Kami kirim link preview interaktif untuk kamu cek langsung di HP. Revisi minor gratis sesuai kuota paket.',
  },
  {
    step: '05',
    title: 'Pelunasan 50% & Link Live',
    desc: 'Setelah preview kamu setujui, lakukan pelunasan 50%. Link undangan final langsung live (open to all) + Self-Service Guest Sheet diserahkan.',
  },
];

export const FORMAT_ORDER_TEMPLATE = [
  'FORMAT ORDER — KALA MOMEN',
  'Nama Pemesan:',
  'Jenis Acara:',
  'Nama Pasangan / Yang Berulang Tahun:',
  'Paket: 01 Minimalist / Plain (Rp 149.000) / 02 Watercolor / Illustrated (Rp 299.000)',
  'Warna: Sage / Blush / Dusty Blue / Lilac / Ivory-Gold / Custom: ___',
  'Ilustrasi Watercolor: Swans / Floral Garden / Istana Fairytale / Gazebo / Custom: ___',
  'Tanggal Acara:',
  'Add-Ons (opsional):',
  'Catatan / Request:',
].join('\n');

export const FAQ_ITEMS = [
  {
    q: 'Bagaimana sistem pembayaran & booking slot di Kala Momen?',
    a: 'Untuk memulai pengerjaan dan mengamankan slot, cukup DP 50% di awal setelah konsep disepakati. Pelunasan 50% sisanya dilakukan setelah preview selesai kamu setujui, tepat sebelum link final diaktifkan dan diserahkan.',
  },
  {
    q: 'Bagaimana ketentuan revisi desain?',
    a: 'Revisi minor (perubahan teks, tanggal, jam, lokasi, susunan acara, atau ganti foto) GRATIS sesuai kuota paket: 2× untuk Minimalist / Plain dan 3× untuk Watercolor / Illustrated. Perubahan tema, palet, atau konsep ilustrasi secara total setelah preview jadi akan dihitung sebagai add-on.',
  },
  {
    q: 'Berapa lama masa aktif link undangan digitalnya?',
    a: 'Masa aktif link adalah 6 bulan untuk paket Minimalist / Plain dan 12 bulan untuk paket Watercolor / Illustrated. Ingin tetap menyimpan kenangannya lebih lama? Masa aktif bisa diperpanjang kapan saja.',
  },
  {
    q: 'Bagaimana cara kirim undangan ke banyak tamu? Apakah Kala Momen yang kelola?',
    a: 'Setiap paket sudah termasuk Self-Service Client Google Sheet milikmu sendiri! Di dalamnya sudah tersedia generator link otomatis (?to=Nama+Tamu), template pesan WhatsApp siap kirim, dan tab rekap RSVP real-time—jadi kamu bebas tambah/edit tamu kapan saja tanpa repot menunggu admin. Kalau ingin kami yang bantu input & siapkan blast tamu, tersedia add-on Admin Guest List & WA Blast (+Rp 200.000).',
  },
  {
    q: 'Apakah bisa reschedule tanggal acara setelah undangan jadi?',
    a: 'Bisa banget! Kami berikan GRATIS 1× update tanggal acara sebelum hari-H tanpa biaya tambahan, karena kami paham persiapan acara terkadang butuh penyesuaian.',
  },
  {
    q: 'Apakah link undangan bisa dibuka semua tamu tanpa login, dan bisa pakai domain sendiri?',
    a: 'Tentu! Semua link undangan Kala Momen bersifat publik (open to all), cepat dibuka di iOS maupun Android tanpa perlu login atau install aplikasi. Kamu juga bisa upgrade ke custom domain pribadi (.my.id +Rp 50.000 atau .com +Rp 250.000) agar link-nya makin eksklusif.',
  },
];

export function formatIDR(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID');
}
