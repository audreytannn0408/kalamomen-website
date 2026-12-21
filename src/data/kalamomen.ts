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
  motif: 'classic' | 'botanical' | 'blush' | 'burgundy' | 'espresso';
}

export interface VisualStyleOption {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
}

export interface TierOption {
  id: 'minimalist' | 'watercolor' | 'exclusive';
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
    id: 'ivory-champagne',
    name: 'Warm Ivory & Champagne',
    tagline: 'Timeless Classic',
    bg: '#FBF7F0',
    surface: '#F4ECE1',
    text: '#3D2A1D',
    accent: '#C5A472',
    muted: '#7B6756',
    swatch: ['#FBF7F0', '#C5A472', '#3D2A1D'],
    motif: 'classic',
  },
  {
    id: 'sage-botanical',
    name: 'Sage Botanical Fairytale',
    tagline: 'Garden Watercolor',
    bg: '#F4F6F1',
    surface: '#E6ECE0',
    text: '#2B3A2A',
    accent: '#7D8E70',
    muted: '#5D6E59',
    swatch: ['#F4F6F1', '#7D8E70', '#2B3A2A'],
    motif: 'botanical',
  },
  {
    id: 'blush-silk',
    name: 'Blush Pink & Silk',
    tagline: 'Romantic Fairytale',
    bg: '#FDF5F6',
    surface: '#F7E6E9',
    text: '#4A2B32',
    accent: '#C98A95',
    muted: '#8B626B',
    swatch: ['#FDF5F6', '#E4B5BE', '#4A2B32'],
    motif: 'blush',
  },
  {
    id: 'burgundy-wax',
    name: 'Burgundy Wax Seal',
    tagline: 'Royal Editorial',
    bg: '#FAF5F2',
    surface: '#F1E5DF',
    text: '#3A181F',
    accent: '#7E2634',
    muted: '#7A565C',
    swatch: ['#FAF5F2', '#7E2634', '#C5A472'],
    motif: 'burgundy',
  },
  {
    id: 'minimalist-espresso',
    name: 'Modern Minimalist Espresso',
    tagline: 'Clean Chic',
    bg: '#2A1E17',
    surface: '#3A2A21',
    text: '#F8F3EC',
    accent: '#D4B788',
    muted: '#C2B1A0',
    swatch: ['#2A1E17', '#D4B788', '#F8F3EC'],
    motif: 'espresso',
  },
];

export const VISUAL_STYLES: VisualStyleOption[] = [
  {
    id: 'illustration',
    label: 'Full Ilustrasi Custom',
    subtitle: 'Watercolor / Storybook',
    badge: 'Full Ilustrasi Watercolor',
  },
  {
    id: 'photo',
    label: 'Foto Sendiri',
    subtitle: 'Prewed / Portrait Editorial',
    badge: 'Editorial Photo Layout',
  },
  {
    id: 'mix',
    label: 'Mix (Ilustrasi + Foto)',
    subtitle: 'Artistic & Personal',
    badge: 'Mix Ilustrasi & Foto',
  },
];

export const TIER_OPTIONS: TierOption[] = [
  {
    id: 'minimalist',
    name: 'Minimalist / Plain',
    badge: 'Promo Soft-Launch',
    price: 199000,
    normalPrice: 299000,
    timeline: '1–2 hari kerja',
    revisions: '2× revisi minor',
    activePeriod: 'Masa aktif 6 bulan',
    styleLabel: 'Gaya Visual: Plain / Minimalist',
    styleDetail: 'Desain clean & elegan atau pakai foto sendiri — amplop emboss dengan wax seal.',
    description: 'Untuk yang suka tampilan bersih, elegan, dan timeless: gaya minimalist/plain atau foto sendiri, dibuka lewat amplop emboss dengan wax seal.',
    features: [
      'Amplop emboss interaktif dengan wax seal',
      'Gaya clean/elegan atau foto sendiri (Prewed / Portrait)',
      'Kustomisasi warna, font & musik latar',
      'Countdown, Google Maps, RSVP & Ucapan real-time',
      'Self-Service Client Google Sheet (auto-link ?to= + rekap RSVP)',
      'Gratis 2× revisi minor • Masa aktif 6 bulan',
    ],
  },
  {
    id: 'watercolor',
    name: 'Watercolor / Storybook',
    badge: 'Most Popular',
    price: 499000,
    timeline: '3–5 hari kerja',
    revisions: '3× revisi minor',
    activePeriod: 'Masa aktif 12 bulan',
    styleLabel: 'Gaya Visual: Ilustrasi Watercolor / Storybook',
    styleDetail: 'Ilustrasi watercolor custom (gazebo, angsa, kastil, floral) atau mix ilustrasi + foto.',
    description: 'Undangan bercerita dengan ilustrasi watercolor custom — gazebo, angsa, kastil, atau floral — atau mix ilustrasi dengan fotomu.',
    features: [
      'Semua fitur Minimalist / Plain',
      'Ilustrasi watercolor custom (gazebo, angsa, kastil, floral)',
      'Bisa mix ilustrasi + foto sendiri',
      'Love story timeline & galeri editorial interaktif',
      'Self-Service Client Google Sheet + template chat WA siap kirim',
      'Gratis 3× revisi minor • Masa aktif 12 bulan',
    ],
    highlighted: true,
  },
  {
    id: 'exclusive',
    name: 'Full Custom Exclusive',
    badge: 'Full Custom',
    price: 999000,
    timeline: '5–7 hari kerja',
    revisions: '3× revisi + sesi review',
    activePeriod: 'Masa aktif 12 bulan',
    styleLabel: 'Gaya Visual: 100% Dibuat Khusus dari Nol',
    styleDetail: 'Desain, layout, dan interaksi dirancang khusus sesuai tema/venue impianmu + custom domain pribadi.',
    description: 'Desain 100% dibuat khusus dari nol sesuai tema atau venue impianmu, lengkap dengan custom domain pribadi dan prioritas pengerjaan.',
    features: [
      'Desain, layout & micro-animations 100% khusus dari nol',
      'Sesuai tema / venue impianmu',
      'Termasuk custom domain pribadi',
      'Multi-event / multi-sesi (Akad, Resepsi, Afterparty)',
      'Self-Service Client Google Sheet + prioritas support',
      'Masa aktif 12 bulan (bisa diperpanjang)',
    ],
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
    label: 'Done-For-You Guest List & WA Blast Support',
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
    sampleName: "Maya's 17th",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Konsultasi & Pilih Paket',
    desc: 'Coba customizer kami, pilih nuansa & paket favoritmu, lalu kirim brief ke DM Instagram @kalamomen.invites.',
  },
  {
    step: '02',
    title: 'Isi Brief & DP 50%',
    desc: 'Kirim detail acara, foto/referensi (jika ada), dan konfirmasi DP 50% untuk mengamankan slot pengerjaan.',
  },
  {
    step: '03',
    title: 'Preview & Revisi',
    desc: 'Kami kirim link preview interaktif agar kamu bisa cek langsung di HP dan ajukan revisi minor sesuai kuota paket.',
  },
  {
    step: '04',
    title: 'Pelunasan, Live Link & Guest Sheet',
    desc: 'Setelah pelunasan 50%, link final aktif (open to all) dan Self-Service Client Google Sheet langsung diserahkan ke kamu.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Bagaimana sistem pembayaran & booking slot di Kala Momen?',
    a: 'Untuk memulai pengerjaan dan mengamankan slot, cukup DP 50% di awal setelah konsep disepakati. Pelunasan 50% sisanya dilakukan setelah preview selesai kamu setujui, tepat sebelum link final diaktifkan dan diserahkan.',
  },
  {
    q: 'Bagaimana ketentuan revisi desain?',
    a: 'Revisi minor (perubahan teks, tanggal, jam, lokasi, susunan acara, atau ganti foto) GRATIS sesuai kuota paket: 2× untuk Minimalist / Plain dan 3× untuk Watercolor / Storybook serta Full Custom Exclusive. Perubahan tema, palet, atau konsep ilustrasi secara total setelah preview jadi akan dihitung sebagai add-on.',
  },
  {
    q: 'Berapa lama masa aktif link undangan digitalnya?',
    a: 'Masa aktif link adalah 6 bulan untuk paket Minimalist / Plain dan 12 bulan untuk paket Watercolor / Storybook serta Full Custom Exclusive. Ingin tetap menyimpan kenangannya lebih lama? Masa aktif bisa diperpanjang kapan saja.',
  },
  {
    q: 'Bagaimana cara kirim undangan ke banyak tamu? Apakah Kala Momen yang kelola?',
    a: 'Setiap paket sudah termasuk Self-Service Client Google Sheet milikmu sendiri! Di dalamnya sudah tersedia generator link otomatis (?to=Nama+Tamu), template pesan WhatsApp siap kirim, dan tab rekap RSVP real-time—jadi kamu bebas tambah/edit tamu kapan saja tanpa repot menunggu admin. Kalau ingin kami yang bantu input & siapkan blast tamu, tersedia add-on Done-For-You Guest List (+Rp 200.000).',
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
