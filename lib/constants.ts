import {
  BadgeCheck,
  Banknote,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  FileText,
  Gauge,
  Globe2,
  ImageUp,
  Images,
  MonitorSmartphone,
  ReceiptText,
  Search,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export const BRAND = {
  name: "SolusiVendor.com",
  line: "Solusi Digitalisasi Vendor by VJMRTIM",
  shortLine: "Website murah khusus vendor event",
  email: "halo@solusivendor.com",
  instagram: "@solusivendor",
  whatsappNumber: "6281234567890",
};

export const DEFAULT_WHATSAPP_MESSAGE =
  "Halo SolusiVendor, saya mau konsultasi website untuk vendor event.";

export const NAV_ITEMS = [
  { label: "Website", href: "/website" },
  { label: "Paket", href: "/#paket" },
  { label: "Project", href: "/projects" },
  { label: "Tools", href: "/#tools" },
  { label: "Kontak", href: "/contact" },
];

export const BANNERS = ["/banner1.png", "/banner2.png", "/banner3.png", "/banner4.png"];

export const VENDOR_CATEGORIES = [
  "Rental sound system",
  "Multimedia dan LED screen",
  "Lighting vendor",
  "Wedding organizer",
  "Event organizer",
  "Dokumentasi foto/video",
  "Live streaming vendor",
  "Dekorasi event",
  "Production house kecil",
  "Event gereja dan corporate",
];

export const PAIN_POINTS = [
  "Portfolio tercecer di feed, chat, dan file PDF.",
  "Calon client sulit menemukan layanan, area, dan kontak yang jelas.",
  "Vendor terlihat kurang siap saat masuk ke client corporate atau wedding.",
  "Pertanyaan harga, paket, dan dokumentasi harus dijawab berulang-ulang.",
];

export const WEBSITE_BENEFITS = [
  "Portfolio tertata sebagai rumah digital vendor.",
  "Tombol WhatsApp langsung menuju pesan konsultasi.",
  "Profil, layanan, pricelist, dan area kerja lebih mudah dipercaya.",
  "Website tetap ringan, mobile friendly, dan siap dipakai untuk promosi.",
];

export const PACKAGES = [
  {
    name: "Super Hemat",
    label: "Entry offer",
    price: "Rp99rb",
    priceNote: "dibayar sekali untuk website simple",
    renewal: "Mulai Rp17.500/tahun",
    description: "Cocok untuk vendor yang butuh halaman online sederhana dan tombol WhatsApp.",
    features: [
      "1 landing page simple",
      "Responsive di HP",
      "Tombol WhatsApp",
      "Hosting 1 tahun pertama",
      "Domain disiapkan oleh client",
    ],
    highlighted: false,
  },
  {
    name: "Vendor Baru Mulai",
    label: "Untuk mulai rapi",
    price: null,
    priceNote: "Detail via WhatsApp",
    renewal: "+/- 700 perak / hari untuk biaya tahun berikutnya",
    description: "Untuk vendor yang ingin profil, layanan, portfolio, dan kontak lebih rapi.",
    features: [
      "Landing page vendor lebih lengkap",
      "Domain .my.id 1 tahun",
      "SEO basic",
      "Section profile, service, portfolio, contact",
      "Maintenance error 24 bulan",
    ],
    highlighted: false,
  },
  {
    name: "Vendor Keren",
    label: "Rekomendasi",
    price: null,
    priceNote: "Konsultasi paket",
    renewal: "700 perak / hari, sekitar Rp299rb/tahun",
    description: "Website profesional multi-section untuk vendor yang ingin lebih dipercaya client.",
    features: [
      "Domain .com 1 tahun pertama",
      "Website profesional multi-section",
      "Portfolio lebih kuat",
      "SEO basic",
      "Mobile responsive",
      "Lifetime maintenance",
    ],
    highlighted: true,
  },
  {
    name: "Vendor Serius",
    label: "Siap berkembang",
    price: null,
    priceNote: "Konsultasi admin panel",
    renewal: "+/- 700 perak / hari untuk domain, hosting, dan care",
    description: "Untuk vendor yang ingin bisa update foto, teks, dan pricelist sendiri.",
    features: [
      "Semua fitur Vendor Keren",
      "Konsep admin panel",
      "Update gambar dan teks",
      "Website ringan anti-lag",
      "Lifetime maintenance",
    ],
    highlighted: false,
  },
];

export const FUTURE_TOOLS = [
  {
    title: "Pricelist Plus",
    href: "/pricelistplus",
    icon: BarChart3,
    description: "Pricelist online interaktif yang bisa dibuka 24 jam tanpa kirim PDF berulang.",
  },
  {
    title: "Invoice Maker",
    href: "/invoicemaker",
    icon: ReceiptText,
    description: "Tools invoice profesional dengan logo, tema, dan export PDF di versi berikutnya.",
  },
  {
    title: "Billing Checker",
    href: "/billing",
    icon: CalendarClock,
    description: "Client bisa cek jadwal perpanjangan domain, hosting, dan maintenance.",
  },
  {
    title: "Status Checker",
    href: "/status",
    icon: Gauge,
    description: "Cek website, domain, SSL, dan status koneksi secara sederhana.",
  },
];

export const ADMIN_FEATURES = [
  { title: "Tambah Portfolio Event", description: "Masukkan dokumentasi event terbaru.", icon: ImageUp },
  { title: "Edit Layanan", description: "Update layanan, deskripsi, dan detail paket.", icon: Wrench },
  { title: "Update Pricelist", description: "Ubah harga dan add-on tanpa kirim PDF lagi.", icon: Banknote },
  { title: "Ganti Banner Promo", description: "Pasang promo musiman dan campaign vendor.", icon: Images },
  { title: "Kelola Kontak", description: "Ubah WhatsApp, Instagram, email, dan area layanan.", icon: Globe2 },
  { title: "Realtime Update", description: "Konsep dynamic version untuk update cepat.", icon: Sparkles },
];

export const FAQS = [
  {
    question: "Apakah vendor kecil cocok punya website?",
    answer:
      "Cocok. Justru website membantu vendor kecil terlihat lebih siap, punya portfolio rapi, dan mudah dikontak calon client.",
  },
  {
    question: "Apakah website langsung muncul di Google?",
    answer:
      "Website dibuat dengan struktur SEO basic. Proses tampil dan naik di Google tetap butuh waktu, nama brand yang konsisten, dan konten yang jelas.",
  },
  {
    question: "Apakah harus punya domain sendiri?",
    answer:
      "Tidak harus untuk konsultasi awal. Paket tertentu bisa dibantu domain .my.id atau .com, sedangkan Super Hemat memakai domain yang disiapkan client.",
  },
  {
    question: "Kenapa biaya tahunannya bisa murah?",
    answer:
      "Kami mengelola server sendiri untuk kebutuhan website vendor yang ringan, sehingga biaya hosting, perawatan, dan monitoring bisa ditekan.",
  },
  {
    question: "Bahan apa yang perlu disiapkan?",
    answer:
      "Profil singkat, daftar layanan, foto portfolio, area layanan, kontak WhatsApp, Instagram, dan jika ada file pricelist lama.",
  },
  {
    question: "Apakah bisa update sendiri?",
    answer:
      "Bisa lewat paket atau add-on admin panel. Untuk MVP sekarang, admin panel diposisikan sebagai fitur premium/future concept.",
  },
];

export const PROJECTS = [
  {
    slug: "sound-system",
    title: "Sound System",
    category: "Rental audio event",
    href: "/projects/sound-system",
    summary: "Demo website rental sound system untuk wedding, ibadah, dan corporate event.",
    accent: "bg-signal",
  },
  {
    slug: "multimedia",
    title: "Multimedia & LED",
    category: "LED screen dan visual",
    href: "/projects/multimedia",
    summary: "Demo website vendor multimedia dengan layanan LED screen, operator, dan visual.",
    accent: "bg-vendorBlue",
  },
  {
    slug: "lighting",
    title: "Lighting",
    category: "Lighting event",
    href: "/projects/lighting",
    summary: "Demo website lighting untuk panggung, wedding, konser kecil, dan indoor event.",
    accent: "bg-field",
  },
  {
    slug: "wedding",
    title: "Wedding",
    category: "Wedding organizer",
    href: "/projects/wedding",
    summary: "Demo website WO dengan paket, gallery, dan CTA konsultasi calon pengantin.",
    accent: "bg-rose-400",
  },
  {
    slug: "event-organizer",
    title: "Event Organizer",
    category: "EO corporate",
    href: "/projects/event-organizer",
    summary: "Demo website EO untuk launching, gathering, seminar, dan event kantor.",
    accent: "bg-cyan-400",
  },
  {
    slug: "documentation",
    title: "Documentation",
    category: "Foto dan video",
    href: "/projects/documentation",
    summary: "Demo website dokumentasi untuk wedding, church event, dan corporate event.",
    accent: "bg-amber-400",
  },
];

export const PROJECT_DEMOS = {
  "sound-system": {
    name: "Prime Audio Rental",
    category: "Rental Sound System",
    headline: "Suara jelas untuk wedding, ibadah, dan event corporate.",
    about:
      "Demo vendor audio yang menampilkan paket sound system, operator, mixer, microphone, dan dokumentasi setup lapangan.",
    services: ["Sound system indoor", "Soundman operator", "Wireless microphone", "Mixer digital", "Paket wedding"],
    why: ["Tim paham venue", "Setup rapi", "Peralatan terawat", "Fast response WhatsApp"],
  },
  multimedia: {
    name: "Brightwall Multimedia",
    category: "LED Screen & Multimedia",
    headline: "Visual event lebih hidup dengan LED screen dan multimedia operator.",
    about:
      "Demo vendor multimedia untuk menampilkan layanan LED, projector, live feed, operator visual, dan kebutuhan presentasi.",
    services: ["LED screen indoor", "Projector event", "Live camera feed", "Operator multimedia", "Content playback"],
    why: ["Visual clean", "Operator standby", "Support rundown", "Cocok corporate"],
  },
  lighting: {
    name: "StageGlow Lighting",
    category: "Lighting Vendor",
    headline: "Lighting panggung yang membuat acara terasa lebih profesional.",
    about:
      "Demo vendor lighting untuk wedding, panggung musik, ibadah, gathering, dan event indoor dengan gallery setup.",
    services: ["Moving beam", "Par LED", "Ambient lighting", "Lighting operator", "Paket stage kecil"],
    why: ["Mood event kuat", "Layout aman", "Tim teknis siap", "Bisa survey venue"],
  },
  wedding: {
    name: "Liora Wedding Planner",
    category: "Wedding Organizer",
    headline: "Rencana hari bahagia lebih tenang, rapi, dan terarah.",
    about:
      "Demo website wedding organizer dengan paket layanan, dokumentasi event, rundown, dan CTA konsultasi wedding.",
    services: ["Full wedding planner", "Wedding day coordinator", "Vendor coordination", "Rundown management", "Family briefing"],
    why: ["Detail acara terjaga", "Komunikasi jelas", "Portfolio mudah dilihat", "Tim lapangan responsif"],
  },
  "event-organizer": {
    name: "Orbit Event Organizer",
    category: "Event Organizer",
    headline: "Acara kantor, launching, dan gathering ditangani dari konsep sampai eksekusi.",
    about:
      "Demo website EO untuk menampilkan pengalaman, layanan event, vendor partner, dan portfolio acara corporate.",
    services: ["Corporate gathering", "Product launching", "Seminar", "Stage management", "Vendor coordination"],
    why: ["Konsep terarah", "Produksi rapi", "Tim lengkap", "Laporan event jelas"],
  },
  documentation: {
    name: "FrameStory Documentation",
    category: "Photo & Video Documentation",
    headline: "Momen penting terekam rapi untuk wedding, gereja, dan corporate event.",
    about:
      "Demo website dokumentasi yang menampilkan paket foto-video, highlight, gallery, dan proses booking.",
    services: ["Photo event", "Video highlight", "Same-day edit", "Live streaming support", "Album digital"],
    why: ["Angle storytelling", "File tertata", "Delivery jelas", "Tim ramah event"],
  },
} as const;

export const CHECK_ITEMS = [
  { label: "Website online", icon: MonitorSmartphone },
  { label: "Domain aktif", icon: Globe2 },
  { label: "SSL aman", icon: ShieldCheck },
  { label: "Response normal", icon: CheckCircle2 },
];

export const BILLING_EXAMPLE = {
  domain: "vendorcontoh.com",
  package: "Vendor Keren",
  status: "Aktif",
  nextDue: "12 Juni 2026",
  amount: "Rp299.000",
  description: "Perpanjangan domain .com, hosting, monitoring, dan basic maintenance tahunan.",
};

export const WEBSITE_FEATURES = [
  { title: "Portfolio Rapi", description: "Foto event, layanan, dan profil vendor tersusun dalam satu halaman.", icon: Images },
  { title: "WhatsApp Cepat", description: "CTA langsung membuka chat dengan pesan yang sudah siap.", icon: BadgeCheck },
  { title: "SEO Basic", description: "Struktur halaman disiapkan agar brand vendor mudah ditemukan.", icon: Search },
  { title: "Server Terurus", description: "Hosting ringan di server SolusiVendor untuk biaya tahunan yang hemat.", icon: ServerCog },
  { title: "Pricelist Digital", description: "Harga dan paket bisa diarahkan ke halaman yang lebih jelas.", icon: FileText },
  { title: "Mobile Friendly", description: "Tampilan enak dibuka dari HP calon client di lapangan.", icon: MonitorSmartphone },
];
