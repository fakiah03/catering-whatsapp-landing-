/**
 * Konfigurasi Utama Laman Katering (Satu Fail Sahaja)
 * ---------------------------------------------------
 * Tukar maklumat di bawah untuk guna templat ini bagi klien baharu.
 * Semua teks, nombor WhatsApp, kawasan servis dan senarai pakej
 * pada laman web akan dikemas kini secara automatik daripada fail ini.
 */

export const SITE_CONFIG = {
  // Tandakan sebagai laman demo
  isDemo: true,
  demoBannerText:
    "LAMAN DEMO — Semua harga, gambar dan nombor WhatsApp di laman ini adalah contoh sahaja.",

  // Maklumat asas bisnes
  businessName: "Dapur Seri",
  tagline: "Katering Masakan Melayu untuk Majlis Kecil, Kenduri & Acara Pejabat",
  heroHeadline: "Hidangan Melayu Menyelerakan untuk Majlis Anda",
  heroSubheadline:
    "Bandingkan pakej contoh kami dengan cepat dan semak kekosongan tarikh majlis anda terus melalui WhatsApp.",

  // Nombor WhatsApp (FORMAT ANTARABANGSA TANPA '+' ATAU RUANG — GANTI DENGAN NOMBOR KLIEN)
  whatsappNumber: "60123456789", // Placeholder sahaja
  whatsappDisplay: "+60 12-345 6789 (Nombor Contoh)",

  // Kawasan penghantaran & servis
  serviceAreaShort: "Lembah Klang & Sekitarnya",
  serviceAreaDetail:
    "Lembah Klang — merangkumi Kuala Lumpur, Petaling Jaya, Shah Alam, Subang Jaya, Puchong, Kajang, Bangi dan kawasan berhampiran (tertakluk kepada caj penghantaran mengikut jarak).",

  // Lokasi dapur & peta Google Maps (Tukar pautan/alamat untuk setiap klien)
  location: {
    label: "Dapur Pusat (Lokasi Contoh)",
    address: "Seksyen 13, 40100 Shah Alam, Selangor (Alamat Contoh Demo)",
    hours: "Isnin – Ahad, 8:00 pagi – 8:00 malam (Pertanyaan melalui WhatsApp)",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Shah+Alam,+Selangor,+Malaysia&output=embed",
    googleMapsLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Shah+Alam,+Selangor,+Malaysia",
    mapTitle: "Peta lokasi contoh Dapur Seri di Shah Alam, Selangor",
  },

  // Templat mesej WhatsApp
  // {packageName}, {date}, {location}, dan {pax} akan diganti secara automatik
  whatsappPackageTemplate:
    "Hai, saya berminat dengan pakej {packageName}. Tarikh majlis saya {date} dan anggaran tetamu {pax}. Masih ada slot?",
  whatsappPackageWithLocationTemplate:
    "Hai, saya berminat dengan pakej {packageName}. Tarikh majlis saya {date}, lokasi di {location} dan anggaran tetamu {pax}. Masih ada slot?",
  whatsappGeneralMessage:
    "Hai Dapur Seri, saya ingin semak kekosongan tarikh untuk tempahan katering. Tarikh majlis saya [tarikh] dan anggaran tetamu [jumlah pax]. Masih ada slot?",
  whatsappGeneralWithLocationMessage:
    "Hai Dapur Seri, saya ingin semak kekosongan tarikh untuk tempahan katering. Tarikh majlis saya [tarikh], lokasi di {location} dan anggaran tetamu [jumlah pax]. Masih ada slot?",

  // Gambar Hero
  heroImage: {
    src: "./assets/hero-feast.jpg",
    alt: "Contoh hidangan bufet katering Melayu Dapur Seri dengan Nasi Minyak, Ayam Masak Merah, Daging Rendang dan Acar Jelatah",
    caption: "Gambar contoh hidangan katering Dapur Seri",
    width: 1200,
    height: 900,
  },

  // Senarai 3 Pakej Contoh (Semua harga dilabel sebagai contoh)
  packages: [
    {
      id: "majlis-kecil",
      name: "Majlis Kecil",
      category: "Keluarga & Doa Selamat",
      priceRm: 22,
      priceUnit: "/ pax",
      priceNote: "Harga Contoh",
      minPax: 30,
      idealFor: "Sesuai untuk majlis doa selamat, hari jadi atau jamuan rumah.",
      featured: false,
      menu: [
        "Nasi Minyak atau Nasi Putih",
        "Ayam Masak Merah",
        "Dalca Sayur Berempah",
        "Acar Jelatah Timun & Nanas",
        "2 jenis Kuih Tradisional Melayu",
        "Air Sirap Limau & Air Kosong",
      ],
    },
    {
      id: "kenduri",
      name: "Kenduri",
      category: "Paling Popular",
      priceRm: 18,
      priceUnit: "/ pax",
      priceNote: "Harga Contoh",
      minPax: 150,
      idealFor: "Sesuai untuk kenduri kahwin, aqiqah atau jamuan skala besar.",
      featured: true,
      menu: [
        "Nasi Briyani atau Nasi Minyak",
        "Ayam Masak Merah",
        "Daging Masak Hitam atau Rendang",
        "Dalca Sayur & Acar Buah",
        "Buah-buahan Potong Segar",
        "Air Kordial & Air Kosong",
      ],
    },
    {
      id: "acara-pejabat",
      name: "Acara Pejabat",
      category: "Korporat & Mesyuarat",
      priceRm: 25,
      priceUnit: "/ pax",
      priceNote: "Harga Contoh",
      minPax: 40,
      idealFor: "Sesuai untuk mesyuarat, bengkel, pelancaran atau jamuan staf.",
      featured: false,
      menu: [
        "Nasi Tomato Wangi",
        "Ayam Goreng Berempah",
        "Sayur Campur Tumis",
        "Buah-buahan Segar Potong",
        "2 jenis Kuih-Muih Melayu",
        "Teh Tarik & Air Mineral",
      ],
    },
  ],

  // Galeri Hidangan (Gambar Contoh)
  gallery: [
    {
      src: "./assets/gallery-kenduri.jpg",
      alt: "Contoh hidangan kenduri: Ayam Masak Merah, Daging Masak Hitam dan Acar Jelatah atas daun pisang",
      title: "Sajian Utama Kenduri",
      description: "Ayam Masak Merah, Daging Masak Hitam dan Acar Jelatah.",
      width: 1200,
      height: 900,
    },
    {
      src: "./assets/gallery-pejabat.jpg",
      alt: "Contoh susunan katering acara pejabat dengan Nasi Tomato, Ayam Goreng Berempah dan buah segar",
      title: "Susunan Bufet Pejabat",
      description: "Hidangan kemas untuk mesyuarat, bengkel dan jamuan korporat.",
      width: 1200,
      height: 900,
    },
    {
      src: "./assets/gallery-kuih.jpg",
      alt: "Contoh aneka kuih Melayu tradisional termasuk Seri Muka, Kuih Lapis dan Karipap Pusing",
      title: "Aneka Kuih Tradisional",
      description: "Seri Muka, Kuih Lapis dan Karipap Pusing untuk jamuan ringan.",
      width: 1200,
      height: 900,
    },
  ],

  // Soalan Lazim (FAQ)
  faqs: [
    {
      question: "Di manakah kawasan penghantaran Dapur Seri?",
      answer:
        "Untuk demo ini, kawasan penghantaran meliputi {serviceAreaDetail} Jika lokasi majlis anda di luar kawasan ini, sila mesej kami di WhatsApp untuk semakan.",
    },
    {
      question: "Berapakah minimum tempahan untuk setiap pakej?",
      answer:
        "Minimum tempahan bermula daripada 30 pax untuk Pakej Majlis Kecil, 40 pax untuk Pakej Acara Pejabat, dan 150 pax untuk Pakej Kenduri. Angka ini adalah contoh dan boleh disesuaikan mengikut keperluan majlis.",
    },
    {
      question: "Berapa awal saya perlu membuat tempahan?",
      answer:
        "Kami menggalakkan tempahan dibuat sekurang-kurangnya 7 hingga 14 hari lebih awal untuk majlis kecil atau acara pejabat, dan 3 hingga 4 minggu lebih awal untuk kenduri besar bagi memastikan slot tarikh masih tersedia.",
    },
    {
      question: "Adakah harga di laman ini harga muktamad?",
      answer:
        "Tidak. Semua harga yang dipaparkan di laman demo ini adalah harga contoh sahaja. Sebut harga sebenar bergantung pada pilihan menu, jumlah tetamu, lokasi penghantaran dan keperluan peralatan majlis.",
    },
  ],
};
