/* =========================================================
   Fathya Fathazz — Services & Client Showcase
   ========================================================= */
(() => {
  "use strict";

  /* ---------------------------------------------------------
     1. PENGATURAN
     --------------------------------------------------------- */
  const CONFIG = {
    // Format internasional tanpa '+' atau spasi
    whatsappNumber: "6285759043680",
    // Email ditulis terbalik untuk mencegah scraping sederhana
    emailReversed: "moc.liamg@arzzahtafayhtaf",
    // Promo otomatis berakhir setelah tanggal ini (WIB). Ubah di sini kalau diperpanjang.
    promoUntil: "2026-12-31T23:59:59+07:00",
  };

  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => [...scope.querySelectorAll(sel)];
  const getEmail = () => CONFIG.emailReversed.split("").reverse().join("");

  let currentLang = "id";

  /* ---------------------------------------------------------
     2. Kamus Bahasa (ID | EN)
     --------------------------------------------------------- */
  const I18N = {
    id: {
      skip: "Lewati ke konten",
      "nav.label": "Jasa & Layanan",
      "nav.services": "Jasa",
      "nav.work": "Karya",
      "nav.faq": "FAQ",
      "nav.portfolio": "Portofolio",
      "nav.cta": "Kerja Sama",
      "wa.float": "Chat WhatsApp",
      "faq.a6": "Bisa. Tambahan halaman atau modul di luar kesepakatan awal, integrasi API eksternal, dan fitur khusus dihitung sebagai add-on dengan estimasi biaya terpisah.",
      "faq.q6": "Bagaimana kalau butuh halaman atau fitur di luar paket?",
      "faq.a5": "Teks utama, logo, dan foto produk disiapkan olehmu. Penyesuaian copywriting ringan sudah termasuk. Kamu juga boleh membawa contoh tampilan yang kamu suka sebagai referensi.",
      "faq.q5": "Apa yang perlu kusiapkan sebelum mulai?",
      "design.priceUnit": "/ 10 slide",
      "web.cm.r": "Rancangan sistem dan antarmuka selesai dan dipresentasikan sebagai laporan magang. Isi laporan tidak ditampilkan karena bersifat internal.",
      "web.cm.s": "Merancang sistem informasi monitoring: formulir laporan kerusakan, data ruangan, perangkat, dan vendor, tiket perbaikan, serta dashboard admin (CMS), disertai analisis kepuasan pengguna dari ulasan Google.",
      "web.cm.p": "Museum membutuhkan cara yang terstruktur untuk melaporkan kerusakan perangkat keras dan memantau perbaikannya.",
      "web.cm.title": "Sistem Monitoring Servis Perangkat Keras — Museum Geologi",
      "web.cm.tag": "Sistem Informasi · Perancangan · UI & CMS",
      "web.footnote3": "<strong>Early Partner Rate:</strong> ada proyek yang berbeda dari karya yang sudah tampil di sini? Tanyakan harga khusus untuk klien pertama di jenis proyek baru, dengan imbalan testimoni dan izin menampilkan hasilnya.",
      "web.p4.cta": "Diskusi Sistem Kustom",
      "web.p4.f6": "14–30 hari kerja · revisi disepakati per tahap",
      "web.p4.f5": "Opsi pembayaran dan integrasi dibahas saat brief",
      "web.p4.f4": "Hosting dan layanan pihak ketiga di luar biaya jasa",
      "web.p4.f3": "Dikerjakan bertahap, hasil tiap tahap disepakati",
      "web.p4.f2": "Dashboard admin sesuai kebutuhan operasional",
      "web.p4.f1": "Alur pengguna dan fitur inti dirancang bersama",
      "web.p4.desc": "Untuk inventory, kasir (POS), toko online, atau aplikasi dengan banyak peran. Harga final ditentukan setelah brief.",
      "web.p4.name": "Sistem Kustom / Web App",
      "web.p4.badge": "Sistem & Transaksi",
      "web.p3.f6": "7–14 hari kerja · revisi minor 3x",
      "web.p2.f6": "5–7 hari kerja · revisi minor 2x",
      "web.p1.ctaOff": "Pilih Landing Page",
      "web.p1.f6": "3–5 hari kerja · revisi minor 2x",
      "web.p1.badgeOff": "Cepat & Ringkas",
      "web.priceNoteOff": "Landing Page Rp650.000 · Company Profile Rp750.000 · Sistem kustom mulai Rp2.500.000.",
      "price.ppt": "Rp50.000",
      "price.custom": "Rp2.500.000",
      "price.cms.was": "Rp1.100.000",
      "price.cms.now": "Rp900.000",
      "price.compro": "Rp750.000",
      "price.landing.was": "Rp650.000",
      "price.landing.now": "Rp500.000",
      "web.promoTagOff": "",
      "web.promoUntil": "Promo sampai 31 Des 2026",
      "proof.s1": "Website live",
      "proof.s2": "SKU aktif, naik dari 5",
      "proof.s3": "Perbaikan dari permintaan klien",

      "hero.badge": "Menerima proyek baru",
      "hero.title1": "Usahamu sudah jalan.",
      "hero.title2": "Sisanya aku",
      "hero.title3": "yang rapikan.",
      "hero.lead":
        "Kebanyakan orang batal mulai karena khawatir prosesnya berbelit: revisi tidak jelas, biaya tiba-tiba membengkak. Di sini harga awal disebut di muka, revisi dibatasi sejak awal, dan hasilnya langsung bisa dipakai.",
      "hero.ctaPrimary": "Lihat Jasa & Paket",
      "hero.ctaSecondary": "Tanyakan Harga",
      "hero.s1Title": "Custom, bukan template jadi",
      "hero.s1Desc": "Dibuat dari nol, menyesuaikan usahamu.",
      "hero.s2Title": "Harga jelas sejak awal",
      "hero.s2Desc": "Cakupan dan batas revisi disepakati sebelum mulai.",
      "hero.s3Title": "Update progres berkala",
      "hero.s3Desc": "Kabar progres pakai bahasa biasa, bukan istilah teknis.",

      "selector.eyebrow": "Pilih Layanan",
      "selector.title": "Apa yang sedang kamu butuhkan?",

      "tabs.web.title": "Web Development",
      "tabs.design.title": "Design (Poster & PPT)",
      "tabs.va.title": "VA E-Commerce",

      "common.startingPrice": "Harga Mulai Dari",
      "common.tools": "Tools & Stack",
      "common.from": "Promo",
      "common.fromStandard": "Mulai",
      "common.problemSolutionResult": "Masalah → Solusi → Hasil",
      "common.problem": "Masalah",
      "common.solution": "Solusi",
      "common.result": "Hasil",
      "common.visit": "Kunjungi website",

      "web.eyebrow": "Web Development",
      "web.title":
        "Website yang cepat, nyaman dibuka di HP, dan mudah ditemukan di Google.",
      "web.lead":
        "Dibuat dari nol menyesuaikan usahamu, bukan template murahan. Setup dasar Google Search Console sudah termasuk supaya websitemu lebih mudah ditemukan.",
      "web.b1": "Tampil rapi di HP, tablet, dan laptop",
      "web.b2":
        "Setup dasar Google Search Console sudah termasuk",
      "web.b3":
        "Online cepat dan aman, tanpa sewa hosting tahunan (untuk website statis)",
      "web.b4": "Revisi dan serah terima akses yang jelas, tanpa berbelit",
      "web.promoTag": "(Promo)",
      "web.priceNote":
        "Landing Page promo Rp500.000 · Company Profile Rp750.000 · Sistem kustom mulai Rp2.500.000.",
      "web.packagesTitle": "Pilihan Paket Website Custom",
      "web.packagesHint":
        "Semua paket dikerjakan custom dan sudah termasuk setup dasar Google Search Console",

      "web.p1.badge": "Promo Desember",
      "web.p1.name": "Landing Page (1 Halaman)",
      "web.p1.desc":
        "Satu halaman dengan beberapa section yang fokus menjual atau memperkenalkan usahamu.",
      "web.p1.f1": "1 halaman, beberapa section, fokus mengajak pengunjung menghubungimu",
      "web.p1.f2": "Desain sesuai brand, bukan template jadi",
      "web.p1.f3": "Tombol WhatsApp atau Email langsung",
      "web.p1.f4": "Online cepat dan aman, tanpa sewa hosting tahunan",
      "web.p1.f5": "Setup dasar Google Search Console",
      "web.p1.f5b": "Gratis domain .com tahun pertama (perpanjangan ditanggung klien)",
      "web.p1.f5c": "Bonus dibantu daftar Google Maps jika usaha memenuhi syarat dan belum terdaftar",
      "web.p1.cta": "Ambil Promo Landing Page",

      "web.p2.badge": "Paling Pas untuk Bisnis & UMKM",
      "web.p2.name": "Company Profile (3–5 Halaman)",
      "web.p2.desc":
        "Untuk bisnis atau studio yang butuh profil lengkap supaya calon klien langsung percaya.",
      "web.p2.f1":
        "3–5 halaman statis (Profil, Layanan, Karya, Kontak)",
      "web.p2.f2":
        "Desain yang menguatkan identitas dan kepercayaan usahamu",
      "web.p2.f3": "Online cepat dan aman, tanpa sewa hosting tahunan",
      "web.p2.f4":
        "Setup dasar Google Search Console, siap terindeks",
      "web.p2.f5": "Tombol WhatsApp dan peta lokasi usaha",
      "web.p2.cta": "Pilih Company Profile",

      "web.p3.badge": "Kelola Konten Sendiri",
      "web.p3.name": "Website + CMS",
      "web.p3.desc":
        "Hingga 5 halaman publik plus 1 modul konten (katalog, blog, atau galeri) yang bisa kamu kelola sendiri lewat panel admin.",
      "web.p3.f1": "Panel admin dan database untuk kelola konten sendiri",
      "web.p3.f2":
        "Hingga 5 halaman publik + 1 modul konten",
      "web.p3.f3":
        "Hosting berbayar atas namamu, kubantu setup sampai online",
      "web.p3.f4": "Setup dasar Google Search Console dan SEO rapi",
      "web.p3.f5": "Panduan singkat cara edit dan tambah konten",
      "web.p3.cta": "Pilih Website + CMS",

      "web.footnote1":
        "<strong>Soal perpanjangan:</strong> biaya perpanjang domain atau hosting di tahun berikutnya mengikuti tarif penyedia yang dipakai.",
      "web.footnote2":
        "<strong>Di luar paket:</strong> halaman atau modul tambahan, integrasi API eksternal, dan fitur khusus (misalnya wishlist, kupon, atau multi-peran yang kompleks) dihitung sebagai add-on dengan estimasi biaya terpisah.",
      "web.customCta": "Diskusi Sistem Kustom",
      "web.promoQueueNote":
        "Promo berlaku untuk DP yang masuk sampai 31 Desember 2026. Waktu pengerjaan dihitung setelah bahan lengkap dan mengikuti antrean.",
      "web.showcaseTitle": "Karya yang Telah Dikerjakan",

      "web.c0.tag": "Katalog & CMS · PHP & MySQL · Live",
      "web.c0.title": "BLA — Website Katalog & CMS Makloon Konveksi",
      "web.c0.p":
        "Usaha makloon konveksi di Cimahi butuh etalase online sendiri untuk memajang produk Ruang Garis, tanpa harus memanggil developer setiap katalog berubah.",
      "web.c0.s":
        "Membangun website 4 halaman dengan PHP, MySQL, HTML, CSS, dan JavaScript murni: landing page, katalog produk, login admin, dan dashboard admin (CMS) untuk mengelola katalog.",
      "web.c0.r":
        "Sudah live, dan katalog bisa diperbarui sendiri lewat dashboard admin.",

      "web.cx.tag": "Perawatan & Pengembangan · Laravel",
      "web.cx.title": "Explora Nusantara — Platform Pemantauan Perdagangan",
      "web.cx.p":
        "Prototipe platform pemantauan perdagangan internasional ini punya beberapa masalah: akses Zoom bermasalah, data dashboard masih dummy, aturan status pesanan belum tegas.",
      "web.cx.s":
        "Menyelesaikan 30 perbaikan dari permintaan klien (Laravel 11, Livewire, MySQL): Zoom API tersambung lagi, data dashboard real-time, chat pembeli–penjual, dan ID transaksi yang terstruktur.",
      "web.cx.r":
        "Akses meeting dan status pesanan jadi lebih terkontrol. Dokumentasi modulnya tercatat sebagai HKI.",

      "web.c1.tag": "Fullstack · Go & MongoDB · Live",
      "web.c1.title": "Logic Coffee — Website Kedai Kopi",
      "web.c1.p":
        "Kedai kopi butuh website sendiri untuk memajang menu dan mengelola akun pelanggan.",
      "web.c1.s":
        "Dibangun fullstack dengan Golang (GoCroot), MongoDB, dan JavaScript murni, lengkap dengan login Google OAuth.",
      "web.c1.r": "Sudah live, bisa langsung dicoba lewat demo.",

      "web.c2.tag": "Sistem Kustom · Multi-Peran",
      "web.c2.title": "KosConnect — Manajemen & Pencarian Kos",
      "web.c2.p":
        "Pemilik dan pencari kos susah memantau kamar kosong dan riwayat sewa.",
      "web.c2.s":
        "Merancang sistem dengan beberapa peran, lengkap dengan filter pencarian dan dashboard pengelolaan.",
      "web.c2.r":
        "Dari mencari sampai mencatat kamar, semuanya ada di satu tempat.",

      "design.eyebrow": "Design · Poster & PPT",
      "design.title":
        "Visual yang rapi, enak dibaca, dan pesannya sampai dalam hitungan detik.",
      "design.lead":
        "Untuk mahasiswa, pengajar, UMKM, atau panitia acara yang butuh poster dan presentasi bersih: tidak berantakan, tidak pasaran.",
      "design.b1":
        "Teks tersusun jelas, poin utama langsung tertangkap",
      "design.b2": "Gaya visual mengikuti isi dan tujuan, misalnya tema ala web untuk materi data mining atau tampilan dashboard untuk sidang magang",
      "design.b3":
        "File siap pakai (PNG/PDF resolusi tinggi, plus PPTX untuk presentasi)",
      "design.b4": "Cepat jadi; paket template dengan revisi minor tanpa batas",
      "design.cta": "Pesan Desain Poster / PPT",
      "design.priceNote":
        "PPT template Canva (10 slide), revisi minor tanpa batas · PPT custom dari nol mulai Rp150.000 · Poster promosi mulai Rp50.000.",
      "design.showcaseTitle": "Karya & Studi Kasus Desain",
      "design.filterAll": "Semua",
      "design.filterPoster": "Poster",
      "design.filterPpt": "PPT",
      "design.c1.title": "Poster Promosi Produk & Event UMKM",
      "design.c1.p":
        "Informasi promo terlalu padat sehingga pembaca melewatkan harga dan CTA.",
      "design.c1.s":
        "Menyusun ulang layout dengan focal point produk, tipografi kontras, dan badge promo.",
      "design.c1.r":
        "Poster mudah dipindai mata dalam 3 detik di feed Instagram dan WhatsApp.",
      "design.c2.title": "Pitch Deck & Presentasi Sidang / Bisnis",
      "design.c2.p":
        "Slide penuh paragraf panjang yang membuat audiens sulit fokus saat presentasi.",
      "design.c2.s":
        "Memecah narasi menjadi poin visual, bagan sederhana, dan tata letak konsisten.",
      "design.c2.r":
        "Presentasi terasa lebih meyakinkan dan alurnya lebih jelas.",
      "design.c3.title": "Poster Seminar & Open Recruitment",
      "design.c3.p":
        "Detail jadwal, pembicara, dan tautan pendaftaran tercampur tanpa pemisah jelas.",
      "design.c3.s":
        "Mengelompokkan informasi ke dalam blok grid rapi dengan hierarki ukuran yang pas.",
      "design.c3.r":
        "Siap cetak A4 atau dibagikan digital, teks tetap tajam.",
      "design.coverOnlyBadge": "1 Slide (Cover)",
      "design.viewCover": "Lihat Cover",
      "design.viewSlides": "Lihat Contoh Slide",
      "design.orderSimilar": "Pesan Desain PPT Serupa",
      "design.pptDj.title":
        "Sosialisasi Pembangunan Zona Integritas di Lingkungan Desa",
      "design.pptDj.desc":
        "Desain cover presentasi resmi bertema pelayanan publik dan tata kelola desa yang bersih dan jelas.",
      "design.pptLa.title":
        "Laporan Akhir — Analisis Sentimen Ulasan E-Commerce",
      "design.pptLa.desc":
        "Menyusun alur latar belakang, diagram proses, hingga hasil evaluasi model ke dalam slide visual yang terstruktur.",
      "design.pptProp.title":
        "Proposal — Analisis Sentimen Ulasan Produk E-Commerce",
      "design.pptProp.desc":
        "Presentasi proposal penelitian dengan palet hijau bersih, bagan alur metode, dan ringkasan pustaka.",
      "design.pptP3.title":
        "KosConnect — Google OAuth & Payment Gateway Midtrans",
      "design.pptP3.desc":
        "Deck presentasi aplikasi web mulai dari pendahuluan, demo fitur, hingga penutup dengan ilustrasi konsisten.",
      "design.pptMp.title":
        "Optimizing Heart Disease Diagnosis Using Machine Learning",
      "design.pptMp.desc":
        "Menyajikan latar belakang, research gap, dan diagram metodologi penelitian secara ringkas dan mudah diikuti.",
      "design.pptI1.title":
        "Implementasi Sistem Informasi & Analisis Data Penjualan",
      "design.pptI1.desc":
        "Slide infografis lengkap dengan diagram alir, grafik batang, dan ringkasan temuan agar poin cepat terbaca.",

      "va.eyebrow": "Virtual Assistant · E-Commerce",
      "va.title":
        "Toko rapi, angka iklan jujur, dan untung tidak bocor diam-diam.",
      "va.lead":
        "Untuk pemilik toko online di Shopee dan TikTok Shop: katalog dirapikan, operasional harian dibantu, HPP dan potongan admin dihitung agar tidak merugi tanpa disadari.",
      "va.b1":
        "Judul, deskripsi, dan variasi SKU dioptimasi agar mudah dicari",
      "va.b2": "Cek data iklan vs pesanan yang benar-benar masuk",
      "va.b3":
        "Kalkulator HPP, biaya admin, dan target margin bersih di Excel",
      "va.b4": "Laporan berkala berisi angka yang mudah dibaca",
      "va.cta": "Konsultasi VA E-Commerce",
      "va.unit": "/ bulan",
      "va.priceNote":
        "Tersedia juga opsi audit katalog atau setup kalkulator margin per proyek.",
      "va.showcaseTitle": "Studi Kasus Operasional & Angka",
      "va.showcaseHint":
        "Area data sensitif toko disamarkan demi privasi klien",
      "va.masked": "Data Sensitif Disamarkan",
      "va.c1.title": "Ekspansi Katalog dari 5 Menjadi 16 SKU Aktif",
      "va.c1.p":
        "Toko hanya menampilkan 5 SKU utama sehingga pilihan pembeli terbatas.",
      "va.c1.s":
        "Menyusun struktur variasi, foto, atribut, dan deskripsi lengkap untuk 11 SKU tambahan.",
      "va.c1.r":
        "Katalog tumbuh menjadi 16 SKU aktif (+220%) dengan struktur kategori rapi.",
      "va.c2.title": "Koreksi Data Iklan Over-Reported",
      "va.c2.p":
        "Omzet iklan terlihat tinggi, tetapi saldo yang masuk tidak sebanding.",
      "va.c2.s":
        "Mencocokkan data klik/omzet iklan dengan pesanan selesai dan pembatalan aktual.",
      "va.c2.r":
        "Angka over-reported terkoreksi sehingga keputusan budget iklan lebih akurat.",
      "va.c3.title": "Kalkulator HPP & Margin Marketplace",
      "va.c3.p":
        "Penentuan harga jual masih kira-kira tanpa memperhitungkan potongan admin & voucher.",
      "va.c3.s":
        "Membuat template Excel otomatis menghitung HPP, biaya layanan, dan margin bersih per SKU.",
      "va.c3.r":
        "Pemilik toko bisa langsung cek batas aman diskon sebelum ikut campaign.",
      "va.c4.title": "Perbaikan Struktur & Kualitas Listing Produk",
      "va.c4.p":
        "Judul produk belum memuat kata kunci pencarian dan informasi ukuran kurang lengkap.",
      "va.c4.s":
        "Menata ulang judul berbasis kata kunci pembeli, foto informatif, dan deskripsi terstruktur.",
      "va.c4.r":
        "Listing lebih informatif, mengurangi tanya-jawab berulang, dan siap untuk trafik iklan.",

      "why.eyebrow": "Kenapa Kerja Sama",
      "why.title": "Website dibangun sesuai kebutuhan, tanpa fitur yang sia-sia",
      "why.w1.title": "Pas dengan kebutuhan",
      "why.w1.desc":
        "Dirancang dari masalah dan target usahamu, sehingga fiturnya tepat guna: tidak ada yang terbuang, tidak ada yang berlebihan.",
      "why.w2.title": "Mulai dari titik mana pun",
      "why.w2.desc":
        "Membangun dari nol, merombak tampilan lama, atau melanjutkan website yang sudah berjalan: semuanya bisa disesuaikan.",
      "why.w3.title": "Tetap khas brand, bukan template",
      "why.w3.desc":
        "Meski paketnya bersahabat di kantong, tampilan dan alurnya tetap disesuaikan dengan identitas dan kebutuhan usahamu.",
      "why.design.title": "Desain yang menyampaikan pesan, bukan sekadar mempercantik",
      "why.design.w1.title": "Pesan utama langsung terbaca",
      "why.design.w1.desc": "Informasi disusun berdasarkan prioritas, sehingga pembaca menangkap poin penting dalam hitungan detik, bukan tenggelam dalam teks.",
      "why.design.w2.title": "Selaras dengan brand atau acaramu",
      "why.design.w2.desc": "Warna, huruf, dan gaya visual mengikuti identitas usaha atau tema acara, sehingga hasilnya konsisten dan tidak pasaran.",
      "why.design.w3.title": "File siap dipakai",
      "why.design.w3.desc": "Diserahkan sebagai file PNG/PDF resolusi tinggi, plus PPTX untuk presentasi, jadi bisa langsung dicetak, diunggah, atau dipresentasikan.",
      "why.va.title": "Operasional toko yang rapi, keputusan berdasarkan angka",
      "why.va.w1.title": "Angka yang bisa dipercaya",
      "why.va.w1.desc": "Data iklan dicocokkan dengan pesanan yang benar-benar masuk, sehingga keputusan budget tidak bergantung pada laporan yang menyesatkan.",
      "why.va.w2.title": "Untung terhitung sebelum diskon",
      "why.va.w2.desc": "HPP, potongan admin, dan voucher dihitung lebih dulu, jadi batas aman harga dan diskon jelas sebelum ikut campaign.",
      "why.va.w3.title": "Laporan yang mudah dipahami",
      "why.va.w3.desc": "Ringkasan berkala berisi angka penting dengan bahasa sederhana, sehingga pemilik toko bisa memutuskan tanpa harus paham rumus.",

      "faq.eyebrow": "Pertanyaan Umum",
      "faq.title": "Yang biasanya ditanyakan sebelum mulai",
      "faq.q1": "Berapa lama pengerjaan website, desain, atau setup toko?",
      "faq.a1":
        "Poster biasanya 1–2 hari kerja, PPT 1–3 hari tergantung jumlah slide dan tingkat kustomisasi. Landing Page 3–5 hari kerja, Company Profile 5–7 hari, Website + CMS 7–14 hari. Sistem kustom 14–30 hari, sesuai kompleksitas dan disepakati di brief.",
      "faq.q2":
        "Benarkah Landing Page dan Company Profile tanpa biaya hosting?",
      "faq.a2":
        "Ya, untuk website statis tidak ada sewa hosting tahunan, kamu cukup menyiapkan domain. Untuk Website + CMS dan sistem kustom, hosting berbayar diperlukan agar data aman dan stabil. Hosting dan domain atas namamu, dan aku bantu setup sampai online.",
      "faq.q3":
        "Bagaimana kalau aku butuh sistem khusus, misalnya inventory atau POS?",
      "faq.a3":
        "Pilih \"Diskusi Sistem Kustom\" di form penawaran. Nanti kita bahas alur pengguna, fitur inti, dan estimasi biayanya lewat brief terpisah.",
      "faq.q4": "Bagaimana sistem pembayaran dan revisinya?",
      "faq.a4":
        "Setelah brief disepakati, pengerjaan mulai dengan DP 50%. Pelunasan setelah hasil final siap diserahkan. Revisi minor: Landing Page dan Company Profile 2x, Website + CMS 3x, PPT template tanpa batas. Revisi sistem kustom disepakati per tahap.",

      "cta.eyebrow": "Mulai Berdiskusi",
      "cta.title":
        "Ceritakan kebutuhanmu, aku bantu hitung opsi yang paling tepat.",
      "cta.desc":
        "Klik tombol di bawah dan isi brief singkat. Pesannya tersusun otomatis, tinggal kirim ke WhatsApp atau Email.",
      "cta.btn": "Mulai dari Brief Singkat",
      "footer.portfolio": "Kembali ke Portofolio",

      "modal.eyebrow": "Brief Singkat",
      "modal.title": "Minta Penawaran / Kerja Sama",
      "modal.sub":
        "Isi detail singkat di bawah. Pesannya tersusun otomatis, tinggal kirim lewat WhatsApp atau Email.",
      "modal.fService": "Layanan / Paket",
      "modal.fName": "Namamu",
      "modal.fNeed": "Kebutuhan singkat",
      "modal.fDeadline": "Target selesai",
      "modal.submitWa": "Kirim via WhatsApp",
      "modal.copyMsg": "Salin pesan",
      "modal.sendEmail": "Kirim Email",
      "modal.copyEmail": "Salin email",
    },

    en: {
      skip: "Skip to content",
      "nav.label": "Services",
      "nav.services": "Services",
      "nav.work": "Work",
      "nav.faq": "FAQ",
      "nav.portfolio": "Portfolio",
      "nav.cta": "Hire Me",
      "wa.float": "Chat on WhatsApp",
      "faq.a6": "No problem. Extra pages or modules beyond the original agreement, external API integrations, and special features are add-ons with a separate quote.",
      "faq.q6": "What if I need pages or features outside the package?",
      "faq.a5": "The main text, logo, and product photos come from you. Light copywriting adjustments are included. You're also welcome to bring reference examples of looks you like.",
      "faq.q5": "What do I need to prepare before starting?",
      "design.priceUnit": "/ 10 slides",
      "web.cm.r": "The system and interface design was completed and presented as an internship report. Report contents are not shown because they are internal.",
      "web.cm.s": "Designed a monitoring information system: damage report form, room, device, and vendor data, repair tickets, and an admin dashboard (CMS), along with a user satisfaction analysis based on Google reviews.",
      "web.cm.p": "The museum needed a structured way to report hardware damage and track repairs.",
      "web.cm.title": "Hardware Service Monitoring System — Museum Geologi",
      "web.cm.tag": "Information System · Design · UI & CMS",
      "web.footnote3": "<strong>Early Partner Rate:</strong> have a project that differs from the work shown here? Ask about a special rate for first clients in a new type of project, in exchange for a testimonial and permission to show the result.",
      "web.p4.cta": "Discuss a Custom System",
      "web.p4.f6": "14–30 working days · revisions agreed per stage",
      "web.p4.f5": "Payment options and integrations discussed in the brief",
      "web.p4.f4": "Hosting and third-party services are separate from the service fee",
      "web.p4.f3": "Built in stages, with each stage's outcome agreed",
      "web.p4.f2": "Admin dashboard tailored to your operations",
      "web.p4.f1": "User flow and core features designed together",
      "web.p4.desc": "For inventory, point of sale (POS), online stores, or multi-role applications. Final price is set after the brief.",
      "web.p4.name": "Custom System / Web App",
      "web.p4.badge": "Systems & Transactions",
      "web.p3.f6": "7–14 working days · 3 minor revisions",
      "web.p2.f6": "5–7 working days · 2 minor revisions",
      "web.p1.ctaOff": "Choose Landing Page",
      "web.p1.f6": "3–5 working days · 2 minor revisions",
      "web.p1.badgeOff": "Quick & Simple",
      "web.priceNoteOff": "Landing Page $99 · Company Profile $149 · Custom systems from $499.",
      "price.ppt": "$15",
      "price.custom": "$499",
      "price.cms.was": "$249",
      "price.cms.now": "$199",
      "price.compro": "$149",
      "price.landing.was": "$99",
      "price.landing.now": "$79",
      "web.promoTagOff": "",
      "web.promoUntil": "Promo ends 31 Dec 2026",
      "proof.s1": "Live websites",
      "proof.s2": "Active SKUs, up from 5",
      "proof.s3": "Client-requested fixes",

      "hero.badge": "Open for new projects",
      "hero.title1": "Your business is already running.",
      "hero.title2": "Let me tidy up",
      "hero.title3": "the rest.",
      "hero.lead":
        "Most people never start because they dread the hassle: vague revisions, costs that quietly balloon. Here the starting price is stated upfront, revisions have a clear limit from day one, and what you get is ready to use.",
      "hero.ctaPrimary": "Explore Services & Packages",
      "hero.ctaSecondary": "Ask About Pricing",
      "hero.s1Title": "Custom-built, not pre-made templates",
      "hero.s1Desc": "Built from scratch around your business.",
      "hero.s2Title": "Prices stated upfront",
      "hero.s2Desc": "Scope and revision limits agreed before we start.",
      "hero.s3Title": "Regular progress updates",
      "hero.s3Desc": "Progress updates in plain language, no tech jargon.",

      "selector.eyebrow": "Select a Service",
      "selector.title": "What do you need right now?",

      "tabs.web.title": "Web Development",
      "tabs.design.title": "Design (Poster & PPT)",
      "tabs.va.title": "VA E-Commerce",

      "common.startingPrice": "Starting From",
      "common.tools": "Tools & Stack",
      "common.from": "Promo",
      "common.fromStandard": "From",
      "common.problemSolutionResult": "Problem → Solution → Result",
      "common.problem": "Problem",
      "common.solution": "Solution",
      "common.result": "Result",
      "common.visit": "Visit website",

      "web.eyebrow": "Web Development",
      "web.title":
        "Custom-built websites that load fast, look sharp on every screen, and are ready for Google.",
      "web.lead":
        "Every website is designed and built custom to fit your business needs — never using cheap pre-made templates. Basic Google Search Console setup is included so your site is ready to be indexed.",
      "web.b1": "Custom responsive design across mobile, tablet, and desktop",
      "web.b2":
        "Includes basic Google Search Console setup for easier indexing",
      "web.b3":
        "Fast & secure deployment with zero annual hosting fees for static sites",
      "web.b4": "Clear revision flow and organized access handover",
      "web.promoTag": "(Promo)",
      "web.priceNote":
        "Landing Page promo $79 · Company Profile $149 · Custom systems from $499.",
      "web.packagesTitle": "Custom Website Packages",
      "web.packagesHint":
        "All packages are custom-built & include basic Google Search Console setup",

      "web.p1.badge": "December Promo",
      "web.p1.name": "Landing Page (1 Page)",
      "web.p1.desc":
        "One page with several sections, focused on selling or introducing your business.",
      "web.p1.f1": "1 page, several sections, built to get visitors to contact you",
      "web.p1.f2": "Designed around your brand, not a ready-made template",
      "web.p1.f3": "Direct WhatsApp or Email button",
      "web.p1.f4": "Fast, secure deployment with no yearly hosting rental",
      "web.p1.f5": "Basic Google Search Console setup",
      "web.p1.f5b": "Free .com domain for the first year (renewal covered by client)",
      "web.p1.f5c": "Bonus Google Maps listing assistance if eligible and not yet listed",
      "web.p1.cta": "Get the Landing Page Promo",

      "web.p2.badge": "Best Fit for Businesses & SMEs",
      "web.p2.name": "Company Profile (3–5 Pages)",
      "web.p2.desc":
        "For businesses or studios that need a complete profile so prospects trust you right away.",
      "web.p2.f1":
        "3–5 static pages (About, Services, Work, Contact)",
      "web.p2.f2":
        "Design that strengthens your identity and credibility",
      "web.p2.f3": "Fast, secure deployment with no yearly hosting rental",
      "web.p2.f4":
        "Basic Google Search Console setup, ready to be indexed",
      "web.p2.f5": "WhatsApp button and business location map",
      "web.p2.cta": "Choose Company Profile",

      "web.p3.badge": "Manage Content Yourself",
      "web.p3.name": "Website + CMS",
      "web.p3.desc":
        "Up to 5 public pages plus 1 content module (catalog, blog, or gallery) that you manage yourself through an admin panel.",
      "web.p3.f1": "Admin panel and database to manage your own content",
      "web.p3.f2":
        "Up to 5 public pages + 1 content module",
      "web.p3.f3": "Paid hosting in your name, set up until it's live",
      "web.p3.f4": "Basic Google Search Console setup and tidy SEO",
      "web.p3.f5": "Short guide on editing and adding content",
      "web.p3.cta": "Choose Website + CMS",

      "web.footnote1":
        "<strong>Renewal note:</strong> Subsequent annual domain or hosting renewals follow your chosen service provider's rates.",
      "web.footnote2":
        "<strong>Outside the package:</strong> extra pages or modules, external API integrations, and special features (such as wishlists, coupons, or complex multi-role access) are add-ons with a separate quote.",
      "web.customCta": "Discuss Custom System",
      "web.promoQueueNote":
        "Promo applies to deposits received by December 31, 2026. Turnaround starts once all materials are complete and follows the queue.",
      "web.showcaseTitle": "Web Case Studies & Work",

      "web.c0.tag": "Catalog & CMS · PHP & MySQL · Live",
      "web.c0.title": "BLA — Garment Contract Manufacturer Catalog & CMS",
      "web.c0.p":
        "A garment contract manufacturer in Cimahi needed its own online showcase for Ruang Garis products, without relying on a developer every time the catalog changed.",
      "web.c0.s":
        "Built a 4-page website with PHP, MySQL, HTML, CSS, and vanilla JavaScript: landing page, product catalog, admin login, and an admin dashboard (CMS) to manage the catalog.",
      "web.c0.r":
        "The site is live and the catalog can be updated in-house through the admin dashboard.",

      "web.cx.tag": "Maintenance & Development · Laravel",
      "web.cx.title": "Explora Nusantara — Trade Monitoring Platform",
      "web.cx.p":
        "An international trade monitoring platform prototype had broken Zoom meeting access, dummy dashboard data, and loosely enforced order status rules.",
      "web.cx.s":
        "Delivered 30 client-requested fixes (Laravel 11, Livewire, MySQL): reconnected the Zoom API, real-time dashboard data, buyer–seller chat, and a structured transaction ID format.",
      "web.cx.r":
        "Meeting access and order statuses are better controlled. The module documentation is registered as HKI (IP rights).",

      "web.c1.tag": "Fullstack · Go & MongoDB · Live",
      "web.c1.title": "Logic Coffee — Coffee Shop Website",
      "web.c1.p":
        "A coffee shop needed its own website to show its menu and manage customer accounts.",
      "web.c1.s":
        "Built a fullstack app with Golang (GoCroot), MongoDB, and vanilla JavaScript, including Google OAuth login.",
      "web.c1.r": "The site is live and can be tried through the demo.",

      "web.c2.tag": "Custom System · Multi-Role",
      "web.c2.title": "KosConnect — Boarding House Management & Search",
      "web.c2.p":
        "Owners and tenants lacked a unified way to track room availability and rental history.",
      "web.c2.s":
        "Designed a multi-role workflow with search filters and a management dashboard.",
      "web.c2.r":
        "Room discovery and record-keeping organized cleanly in one platform.",

      "design.eyebrow": "Design · Poster & PPT",
      "design.title":
        "Structured visuals that are easy to read and deliver your message in seconds.",
      "design.lead":
        "Helping students, educators, SMEs, and event teams prepare clean presentation decks and promotional posters without looking cluttered or generic.",
      "design.b1":
        "Clear text hierarchy so audiences grasp key points immediately",
      "design.b2": "Visual style follows the content and purpose, e.g. a web-style theme for a data mining deck or a dashboard look for an internship defense",
      "design.b3":
        "Ready-to-use files (high-res PNG/PDF, plus PPTX for presentations)",
      "design.b4": "Fast turnaround; the template package includes unlimited minor revisions",
      "design.cta": "Order Poster / PPT Design",
      "design.priceNote":
        "Canva-template decks (10 slides) with unlimited minor revisions $15 · custom decks from scratch from $39 · promotional posters from $9.",
      "design.showcaseTitle": "Design Work & Case Studies",
      "design.filterAll": "All",
      "design.filterPoster": "Poster",
      "design.filterPpt": "PPT",
      "design.c1.title": "SME Product Promo & Event Poster",
      "design.c1.p":
        "Overcrowded promo details caused viewers to miss the price and CTA.",
      "design.c1.s":
        "Rebuilt the layout around a clear product focal point, bold typography, and promo badge.",
      "design.c1.r":
        "Scannable within 3 seconds on Instagram feeds and WhatsApp broadcasts.",
      "design.c2.title": "Pitch Deck & Thesis / Business Presentation",
      "design.c2.p":
        "Text-heavy slides made it hard for the audience to stay engaged.",
      "design.c2.s":
        "Distilled paragraphs into visual bullet points, clean charts, and consistent grids.",
      "design.c2.r":
        "Stronger visual flow and more confident presentation delivery.",
      "design.c3.title": "Seminar & Open Recruitment Poster",
      "design.c3.p":
        "Schedule, speaker info, and registration links were mixed together without clear grouping.",
      "design.c3.s":
        "Organized content into balanced grid blocks with clear typographic hierarchy.",
      "design.c3.r": "Print-ready in A4 and sharp for digital sharing.",
      "design.coverOnlyBadge": "1 Slide (Cover)",
      "design.viewCover": "View Cover",
      "design.viewSlides": "View Sample Slides",
      "design.orderSimilar": "Order Similar PPT Design",
      "design.pptDj.title":
        "Integrity Zone Development Socialization in Village Environment",
      "design.pptDj.desc":
        "Official presentation cover design highlighting public service and clean village governance.",
      "design.pptLa.title":
        "Final Report — E-Commerce Product Review Sentiment Analysis",
      "design.pptLa.desc":
        "Structured background, process diagrams, and model evaluation results into clear visual slides.",
      "design.pptProp.title":
        "Proposal — E-Commerce Product Review Sentiment Analysis",
      "design.pptProp.desc":
        "Research proposal deck featuring a clean green palette, methodology flowcharts, and literature summary.",
      "design.pptP3.title":
        "KosConnect — Google OAuth & Midtrans Payment Gateway",
      "design.pptP3.desc":
        "Web application presentation deck from introduction and feature demo to closing slide with consistent illustrations.",
      "design.pptMp.title":
        "Optimizing Heart Disease Diagnosis Using Machine Learning",
      "design.pptMp.desc":
        "Concise presentation of research background, research gap, and methodology diagram.",
      "design.pptI1.title":
        "Information System Implementation & Sales Data Analysis",
      "design.pptI1.desc":
        "Infographic-style slides with flowcharts, bar charts, and key findings for quick readability.",

      "va.eyebrow": "Virtual Assistant · E-Commerce",
      "va.title":
        "Organized store operations, reconciled ad data, and protected profit margins.",
      "va.lead":
        "Helping Shopee & TikTok Shop sellers tidy up product catalogs, manage daily operations, and calculate COGS and platform fees so profits stay healthy.",
      "va.b1":
        "Keyword-rich titles, descriptions, and SKU variations for better discoverability",
      "va.b2": "Audit & reconciliation of ad reports vs actual completed orders",
      "va.b3":
        "Excel calculator for COGS, platform admin fees, and net margin targets",
      "va.b4": "Clear, numbers-driven reports for store owners",
      "va.cta": "Consult on VA E-Commerce",
      "va.unit": "/ month",
      "va.priceNote":
        "Per-project catalog audit or margin calculator setup also available.",
      "va.showcaseTitle": "Operations & Numbers Case Studies",
      "va.showcaseHint":
        "Sensitive store figures are masked to protect client privacy",
      "va.masked": "Sensitive Data Masked",
      "va.c1.title": "Catalog Expansion from 5 to 16 Active SKUs",
      "va.c1.p": "Store only listed 5 core SKUs, limiting buyer options.",
      "va.c1.s":
        "Structured variations, product photos, attributes, and copy for 11 additional SKUs.",
      "va.c1.r":
        "Catalog grew to 16 active SKUs (+220%) with clean category organization.",
      "va.c2.title": "Over-Reported Ad Data Reconciliation",
      "va.c2.p":
        "Ad dashboard showed high revenue, but actual net payouts did not match.",
      "va.c2.s":
        "Cross-checked ad attribution reports against completed orders and cancellations.",
      "va.c2.r":
        "Corrected over-reported figures for smarter ad budget decisions.",
      "va.c3.title": "Excel COGS & Marketplace Margin Calculator",
      "va.c3.p":
        "Selling prices were estimated roughly without factoring in admin & promo fees.",
      "va.c3.s":
        "Built an automated Excel sheet calculating COGS, platform fees, and net margin per SKU.",
      "va.c3.r":
        "Owner can verify safe discount limits before joining marketplace campaigns.",
      "va.c4.title": "Product Listing Structure & Quality Overhaul",
      "va.c4.p":
        "Product titles lacked search keywords and sizing details were incomplete.",
      "va.c4.s":
        "Rewrote titles with buyer search terms, informative visuals, and clear specs.",
      "va.c4.r":
        "Reduced repetitive buyer questions and prepared listings for paid traffic.",

      "why.eyebrow": "Why Work Together",
      "why.title": "Built to fit your needs, with no wasted features",
      "why.w1.title": "Fits what you need",
      "why.w1.desc":
        "Designed around your problem and your goals, so every feature earns its place: nothing wasted, nothing excessive.",
      "why.w2.title": "Start from wherever you are",
      "why.w2.desc":
        "Building from scratch, redesigning an old look, or continuing a site that's already running: all of it can be tailored.",
      "why.w3.title": "Still your brand, not a template",
      "why.w3.desc":
        "Even with budget-friendly packages, the look and flow are still tailored to your identity and what your business needs.",
      "why.design.title": "Design that delivers the message, not just decoration",
      "why.design.w1.title": "The key message reads instantly",
      "why.design.w1.desc": "Information is arranged by priority, so readers catch the main point in seconds instead of drowning in text.",
      "why.design.w2.title": "In step with your brand or event",
      "why.design.w2.desc": "Colors, type, and visual style follow your business identity or event theme, so the result is consistent and never generic.",
      "why.design.w3.title": "Files ready to use",
      "why.design.w3.desc": "Delivered as high-resolution PNG/PDF files, plus PPTX for presentations, so you can print, upload, or present right away.",
      "why.va.title": "A tidy store, decisions driven by numbers",
      "why.va.w1.title": "Numbers you can trust",
      "why.va.w1.desc": "Ad data is reconciled with orders that actually came in, so budget decisions don't rest on misleading reports.",
      "why.va.w2.title": "Profit counted before the discount",
      "why.va.w2.desc": "COGS, platform fees, and vouchers are calculated first, so safe price and discount limits are clear before you join a campaign.",
      "why.va.w3.title": "Reports that are easy to follow",
      "why.va.w3.desc": "Regular summaries with the key numbers in plain language, so shop owners can decide without needing to understand formulas.",

      "faq.eyebrow": "FAQ",
      "faq.title": "Common questions from prospective clients",
      "faq.q1": "How long does a website, design, or store setup take?",
      "faq.a1":
        "Posters usually take 1–2 working days and presentations 1–3 days, depending on slide count and customization. Landing Page 3–5 working days, Company Profile 5–7 days, Website + CMS 7–14 days. Custom systems take 14–30 days depending on complexity, agreed in the brief.",
      "faq.q2":
        "Are Landing Page and Company Profile packages really free of hosting fees?",
      "faq.a2":
        "Yes, static websites have no yearly hosting rental; you only need a domain. Website + CMS and custom systems need paid hosting to keep data safe and stable. Hosting and domain are in your name, and I help set everything up until it's live.",
      "faq.q3": "What if I need a custom system like inventory or POS?",
      "faq.a3":
        'Select "Custom / Sistem Khusus" in the quote form. We will discuss user flows, core features, and pricing through a separate brief so the scope fits your operations.',
      "faq.q4": "How do payments and revisions work?",
      "faq.a4":
        "Once the brief is agreed, work starts with a 50% deposit. The balance is paid when the final result is ready for handover. Minor revisions: Landing Page and Company Profile 2x, Website + CMS 3x, template presentations unlimited. Custom system revisions are agreed per stage.",

      "cta.eyebrow": "Get in Touch",
      "cta.title":
        "Tell me what you need, and I'll help work out the best option.",
      "cta.desc":
        "Click below and fill in a short brief. The message writes itself, ready to send via WhatsApp or Email.",
      "cta.btn": "Start with a Short Brief",
      "footer.portfolio": "Back to Portfolio",

      "modal.eyebrow": "Quick Brief",
      "modal.title": "Request a Quote / Work Together",
      "modal.sub":
        "Fill in the short details below. Your message will be formatted neatly for WhatsApp or Email.",
      "modal.fService": "Service / Package",
      "modal.fName": "Your Name",
      "modal.fNeed": "Brief description of your needs",
      "modal.fDeadline": "Target completion",
      "modal.submitWa": "Send via WhatsApp",
      "modal.copyMsg": "Copy message",
      "modal.sendEmail": "Send Email",
      "modal.copyEmail": "Copy email",
    },
  };

  /* Tombol WhatsApp mengambang */
  const waFloat = $("#wa-float");
  function updateWaFloat() {
    if (!waFloat) return;
    const text =
      currentLang === "en"
        ? "Hello Fathya, I'd like to ask about your services."
        : "Halo Fathya, aku ingin bertanya soal jasamu.";
    waFloat.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    $$("[data-i18n]").forEach((el) => {
      const value = I18N[lang][el.dataset.i18n];
      if (value === undefined) return;
      // Teks yang memuat <strong>/<em> ditulis sendiri di kamus ini, jadi aman.
      if (value.includes("<")) el.innerHTML = value;
      else el.textContent = value;
    });

    $$(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    const nameInput = $("#q-name");
    const needInput = $("#q-need");
    const deadlineInput = $("#q-deadline");
    if (nameInput && needInput && deadlineInput) {
      if (lang === "en") {
        nameInput.placeholder = "e.g., Alex / Nusantara Coffee";
        needInput.placeholder =
          "Briefly describe your goal, pages/slides needed, or current challenge...";
        deadlineInput.placeholder = "e.g., This week / 14 days / Flexible";
      } else {
        nameInput.placeholder = "Contoh: Budi / Toko Kopi Nusantara";
        needInput.placeholder =
          "Ceritakan singkat tujuan, jumlah halaman/slide, atau kendala yang ingin diselesaikan...";
        deadlineInput.placeholder = "Contoh: Minggu ini / 14 hari / Fleksibel";
      }
    }
    updateWaFloat();
  }

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
  updateWaFloat();

  /* Promo otomatis berakhir: harga kembali normal tanpa perlu edit HTML */
  const promoExpired = Date.now() > new Date(CONFIG.promoUntil).getTime();
  function applyPromo() {
    if (!promoExpired) return;
    document.documentElement.classList.add("promo-off");
    $$(".is-promo").forEach((el) => el.classList.remove("is-promo"));
    $$("[data-i18n-off]").forEach((el) => {
      el.dataset.i18n = el.dataset.i18nOff;
    });
  }
  applyPromo();
  if (promoExpired) setLanguage(currentLang);


  /* ---------------------------------------------------------
     3. Navbar Scroll & Mobile Menu
     --------------------------------------------------------- */
  const navbar = $(".navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const navToggle = $(".nav-toggle");
  const navLinks = $("#nav-links");
  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    $("i", navToggle).className = open ? "ph ph-x" : "ph ph-list";
  };

  navToggle.addEventListener("click", () =>
    setMenu(!navLinks.classList.contains("open"))
  );
  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) setMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-right")) setMenu(false);
  });

  /* ---------------------------------------------------------
     4. Tab (#web, #design, #va)
     --------------------------------------------------------- */
  const tabButtons = $$('[role="tab"]');
  const tabPanels = $$('[role="tabpanel"]');
  const VALID_TABS = new Set(["web", "design", "va"]);

  /* Bagian "Kenapa Kerja Sama" mengikuti tab yang aktif */
  const whyEls = $$("[data-i18n^='why.']").filter(
    (el) => el.dataset.i18n !== "why.eyebrow"
  );
  whyEls.forEach((el) => (el.dataset.whySfx = el.dataset.i18n.slice(4)));
  function updateWhy(tabName) {
    whyEls.forEach((el) => {
      const key =
        tabName === "web" ? `why.${el.dataset.whySfx}` : `why.${tabName}.${el.dataset.whySfx}`;
      el.dataset.i18n = key;
      const value = I18N[currentLang][key];
      if (value !== undefined) el.textContent = value;
    });
  }

  function activateTab(tabName, { scroll = false, updateHash = true } = {}) {
    if (!VALID_TABS.has(tabName)) tabName = "web";

    tabButtons.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    tabPanels.forEach((panel) => {
      const active = panel.id === `panel-${tabName}`;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });

    updateWhy(tabName);

    if (updateHash) history.replaceState(null, "", `#${tabName}`);

    if (scroll) {
      const target = $("#karya");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activateTab(btn.dataset.tab, { scroll: false, updateHash: true });
    });

    btn.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const nextIdx =
        e.key === "ArrowRight"
          ? (idx + 1) % tabButtons.length
          : (idx - 1 + tabButtons.length) % tabButtons.length;
      tabButtons[nextIdx].focus();
      activateTab(tabButtons[nextIdx].dataset.tab, {
        scroll: false,
        updateHash: true,
      });
    });
  });

  function handleInitialHash() {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (VALID_TABS.has(hash)) {
      activateTab(hash, { scroll: true, updateHash: false });
    }
  }
  handleInitialHash();

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (VALID_TABS.has(hash)) {
      activateTab(hash, { scroll: true, updateHash: false });
    }
  });

  document.querySelectorAll('a[href="#karya"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const block = document.querySelector(".tab-panels .is-active .showcase-block");
      if (!block) return; // kalau tidak ketemu, pakai perilaku bawaan
      e.preventDefault();
      block.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  /* ---------------------------------------------------------
     5. Filter Showcase Design
     --------------------------------------------------------- */
  const filterBtns = $$(".filter-btn");
  const designCards = $$("#design-case-grid .case-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      designCards.forEach((card) => {
        card.hidden = !(filter === "all" || card.dataset.category === filter);
      });
    });
  });

  /* ---------------------------------------------------------
     6. Pop-Up Form Penawaran + Custom Dropdown
     --------------------------------------------------------- */
  const modal = $("#quote-modal");
  const modalCloseBtn = $("#modal-close");
  const quoteForm = $("#quote-form");
  const serviceInput = $("#q-service");
  const dropdown = $("#service-dropdown");
  const dropdownTrigger = $("#service-trigger");
  const dropdownText = $("#service-trigger-text");
  const dropdownMenu = $("#service-menu");
  const dropdownOptions = $$(".custom-select-option", dropdownMenu);
  const feedbackEl = $("#form-feedback");
  const emailFallbackLink = $("#btn-email-fallback");
  let lastFocused = null;

  function setDropdownOpen(open) {
    dropdown.classList.toggle("is-open", open);
    dropdownTrigger.setAttribute("aria-expanded", String(open));
    dropdownMenu.hidden = !open;
  }

  function selectServiceOption(value) {
    const match = dropdownOptions.find((opt) => opt.dataset.value === value);
    if (!match) return;
    serviceInput.value = value;
    dropdownText.textContent = match.querySelector("span").textContent;
    dropdownOptions.forEach((opt) => {
      const selected = opt === match;
      opt.classList.toggle("is-selected", selected);
      opt.setAttribute("aria-selected", String(selected));
    });
    updateEmailHref();
  }

  dropdownTrigger.addEventListener("click", () => {
    setDropdownOpen(dropdownMenu.hidden);
  });

  dropdownOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      selectServiceOption(opt.dataset.value);
      setDropdownOpen(false);
      dropdownTrigger.focus();
    });
  });

  dropdownTrigger.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (dropdownMenu.hidden) setDropdownOpen(true);
      const currentIdx = dropdownOptions.findIndex(
        (o) => o.dataset.value === serviceInput.value
      );
      const nextIdx =
        e.key === "ArrowDown"
          ? (currentIdx + 1) % dropdownOptions.length
          : (currentIdx - 1 + dropdownOptions.length) % dropdownOptions.length;
      selectServiceOption(dropdownOptions[nextIdx].dataset.value);
    } else if (e.key === "Escape" && !dropdownMenu.hidden) {
      e.stopPropagation();
      setDropdownOpen(false);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#service-dropdown")) setDropdownOpen(false);
  });

  function buildMessage() {
    const service = serviceInput.value;
    const name = $("#q-name").value.trim() || "-";
    const need = $("#q-need").value.trim() || "-";
    const deadline =
      $("#q-deadline").value.trim() ||
      (currentLang === "en" ? "Flexible" : "Fleksibel");

    if (currentLang === "en") {
      return [
        "Hello Fathya, I would like to request a quote:",
        "",
        `• Service / Package: ${service}`,
        `• Name: ${name}`,
        `• Brief Need: ${need}`,
        `• Target Timeline: ${deadline}`,
        "",
        "Thank you!",
      ].join("\n");
    }

    return [
      "Halo Fathya, aku ingin meminta penawaran:",
      "",
      `• Layanan / Paket: ${service}`,
      `• Nama: ${name}`,
      `• Kebutuhan Singkat: ${need}`,
      `• Target Selesai: ${deadline}`,
      "",
      "Terima kasih!",
    ].join("\n");
  }

  function updateEmailHref() {
    const email = getEmail();
    const subject = encodeURIComponent(
      currentLang === "en"
        ? `Service Inquiry: ${serviceInput.value}`
        : `Penawaran Jasa: ${serviceInput.value}`
    );
    const body = encodeURIComponent(buildMessage());
    emailFallbackLink.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  function openModal(preselectedService = "") {
    lastFocused = document.activeElement;
    if (preselectedService) selectServiceOption(preselectedService);
    setDropdownOpen(false);
    feedbackEl.textContent = "";
    updateEmailHref();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $("#q-name").focus();
  }

  function closeModal() {
    setDropdownOpen(false);
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  $$("[data-open-quote]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openQuote));
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      if (!dropdownMenu.hidden) {
        setDropdownOpen(false);
        dropdownTrigger.focus();
      } else {
        closeModal();
      }
    }
  });

  quoteForm.addEventListener("input", updateEmailHref);

  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = encodeURIComponent(buildMessage());
    window.open(
      `https://wa.me/${CONFIG.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  $("#btn-copy-msg").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      feedbackEl.textContent =
        currentLang === "en"
          ? "Message copied to clipboard!"
          : "Pesan berhasil disalin!";
    } catch {
      feedbackEl.textContent =
        currentLang === "en"
          ? "Could not copy automatically. Please copy manually."
          : "Gagal menyalin otomatis. Silakan salin manual.";
    }
  });

  $("#btn-copy-email").addEventListener("click", async () => {
    const email = getEmail();
    try {
      await navigator.clipboard.writeText(email);
      feedbackEl.textContent =
        currentLang === "en"
          ? `Email copied: ${email}`
          : `Email disalin: ${email}`;
    } catch {
      feedbackEl.textContent = email;
    }
  });

  /* ---------------------------------------------------------
     7. PPT Slide Viewer Modal
     --------------------------------------------------------- */
  const PPT_DECKS = {
    "ppt-dj": {
      titleKey: "design.pptDj.title",
      slides: ["../img/design/ppt_dj_1.jpg"],
    },
    "ppt-la": {
      titleKey: "design.pptLa.title",
      slides: [
        "../img/design/ppt_la_dm1.jpg",
        "../img/design/ppt_la_dm2.jpg",
        "../img/design/ppt_la_dm3.jpg",
        "../img/design/ppt_la_dm4.jpg",
        "../img/design/ppt_la_dm5.jpg",
        "../img/design/ppt_la_dm6.jpg",
        "../img/design/ppt_la_dm7.jpg",
      ],
    },
    "ppt-proposal": {
      titleKey: "design.pptProp.title",
      slides: [
        "../img/design/ppt_proposal_dm1.jpg",
        "../img/design/ppt_proposal_dm3.jpg",
        "../img/design/ppt_proposal_dm4.jpg",
      ],
    },
    "ppt-p3": {
      titleKey: "design.pptP3.title",
      slides: [
        "../img/design/ppt_p3_1.jpg",
        "../img/design/ppt_p3_2.jpg",
        "../img/design/ppt_p3_3.jpg",
        "../img/design/ppt_p3_4.jpg",
      ],
    },
    "ppt-mp": {
      titleKey: "design.pptMp.title",
      slides: [
        "../img/design/ppt_mp_1.jpg",
        "../img/design/ppt_mp_2.jpg",
        "../img/design/ppt_mp_3.jpg",
        "../img/design/ppt_mp_4.jpg",
      ],
    },
    "ppt-i1": {
      titleKey: "design.pptI1.title",
      slides: [
        "../img/design/ppt_i1_1.jpg",
        "../img/design/ppt_i1_2.jpg",
        "../img/design/ppt_i1_3.jpg",
        "../img/design/ppt_i1_4.jpg",
        "../img/design/ppt_i1_5.jpg",
      ],
    },
  };

  const pptModal = $("#ppt-modal");
  const pptCloseBtn = $("#ppt-modal-close");
  const pptTitleEl = $("#ppt-modal-title");
  const pptCountEl = $("#ppt-modal-count");
  const pptMainImg = $("#ppt-main-img");
  const pptPrevBtn = $("#ppt-prev");
  const pptNextBtn = $("#ppt-next");
  const pptThumbsEl = $("#ppt-thumbs");
  const pptOrderBtn = $("#ppt-order-btn");

  let activeDeck = null;
  let activeSlideIdx = 0;
  let pptLastFocused = null;

  function renderPptSlide() {
    if (!activeDeck) return;
    const total = activeDeck.slides.length;
    const src = activeDeck.slides[activeSlideIdx];
    const title = I18N[currentLang][activeDeck.titleKey] || "";

    pptTitleEl.textContent = title;
    pptCountEl.textContent = `${activeSlideIdx + 1} / ${total}`;
    pptMainImg.src = src;
    pptMainImg.alt = `${title} — Slide ${activeSlideIdx + 1}`;

    const single = total <= 1;
    pptPrevBtn.hidden = single;
    pptNextBtn.hidden = single;
    pptThumbsEl.hidden = single;

    $$(".ppt-thumb", pptThumbsEl).forEach((thumb, idx) => {
      thumb.classList.toggle("is-active", idx === activeSlideIdx);
    });
  }

  function openPptModal(pptId) {
    const deck = PPT_DECKS[pptId];
    if (!deck || !pptModal) return;

    pptLastFocused = document.activeElement;
    activeDeck = deck;
    activeSlideIdx = 0;

    pptThumbsEl.innerHTML = "";
    if (deck.slides.length > 1) {
      deck.slides.forEach((src, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ppt-thumb";
        btn.setAttribute("aria-label", `Slide ${idx + 1}`);
        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        btn.appendChild(img);
        btn.addEventListener("click", () => {
          activeSlideIdx = idx;
          renderPptSlide();
        });
        pptThumbsEl.appendChild(btn);
      });
    }

    renderPptSlide();
    pptModal.hidden = false;
    document.body.classList.add("modal-open");
    pptCloseBtn.focus();
  }

  function closePptModal() {
    if (!pptModal || pptModal.hidden) return;
    pptModal.hidden = true;
    document.body.classList.remove("modal-open");
    activeDeck = null;
    if (pptLastFocused && typeof pptLastFocused.focus === "function") {
      pptLastFocused.focus();
    }
  }

  $$("[data-ppt-id]").forEach((el) => {
    el.addEventListener("click", () => openPptModal(el.dataset.pptId));
  });

  if (pptPrevBtn && pptNextBtn && pptCloseBtn && pptModal) {
    pptPrevBtn.addEventListener("click", () => {
      if (!activeDeck) return;
      activeSlideIdx =
        (activeSlideIdx - 1 + activeDeck.slides.length) %
        activeDeck.slides.length;
      renderPptSlide();
    });

    pptNextBtn.addEventListener("click", () => {
      if (!activeDeck) return;
      activeSlideIdx = (activeSlideIdx + 1) % activeDeck.slides.length;
      renderPptSlide();
    });

    pptCloseBtn.addEventListener("click", closePptModal);
    pptModal.addEventListener("click", (e) => {
      if (e.target === pptModal) closePptModal();
    });

    document.addEventListener("keydown", (e) => {
      if (pptModal.hidden) return;
      if (e.key === "Escape") closePptModal();
      else if (e.key === "ArrowLeft" && activeDeck && activeDeck.slides.length > 1) {
        activeSlideIdx =
          (activeSlideIdx - 1 + activeDeck.slides.length) %
          activeDeck.slides.length;
        renderPptSlide();
      } else if (e.key === "ArrowRight" && activeDeck && activeDeck.slides.length > 1) {
        activeSlideIdx = (activeSlideIdx + 1) % activeDeck.slides.length;
        renderPptSlide();
      }
    });
  }

  if (pptOrderBtn) {
    pptOrderBtn.addEventListener("click", () => {
      closePptModal();
      openModal("Design — Poster / PPT");
    });
  }

  /* ---------------------------------------------------------
     8. Footer Year
     --------------------------------------------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
