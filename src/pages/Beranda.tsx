// import React from "react";

export default function Beranda() {
  const cardItems = [
    {
      title: "Retro Arcade Arena",
      image: "frontend/public/Frame 4@4x.png",
      description: "Kompetisi game konsol jadul dan mesin arcade yang siap memicu adrenalin masa kecilmu. Siapa bilang kamu sudah terlalu tua untuk mencetak high score?",
    },
    {
      title: "Casual Sports & Fun Games",
      image: "frontend/public/Frame 4@4x.png",
      description: "Liga permainan fisik berkelompok mulai dari bentengan modern, dodgeball neon, hingga mini-soccer kasual yang seru tanpa perlu jadi atlet.",
    },
    {
      title: "E-Sport Party League",
      image: "frontend/public/Frame 4@4x.png",
      description: "Ajang tanding game party terpopuler bersama tim barumu. Menang dapat hadiah, kalah tetap ketawa sampai puas!",
    },
  ];

  const faqItems = [
    { 
      title: "Siapa saja yang boleh ikut event JustPlay!?", 
      description: "Semua orang! Terutama buat kamu para orang dewasa, pekerja kantoran, atau mahasiswa stres yang butuh liburan instan dari realita dan pengen ngerasain serunya jadi anak kecil lagi." 
    },
    { 
      title: "Apakah saya harus jago main game untuk ikut Liga Permainan?", 
      description: "Sama sekali enggak! Di JustPlay! kita tidak mencari pro-player. Yang kami cari adalah mereka yang mau ketawa bareng, seru-seruan, dan anti-jaim (jaga image)." 
    },
    { 
      title: "Baju apa yang harus saya pakai saat datang ke event?", 
      description: "Pakai baju kasual terbaikmu yang paling nyaman dipakai buat lompat-lompat, lari-larian, berdansa, dan bergerak bebas di bawah lampu neon!" 
    },
    { 
      title: "Gimana cara daftarnya? Apakah slotnya terbatas?", 
      description: "Tentu terbatas banget! Kamu tinggal pilih kategori event yang kamu mau di halaman ini, klik tombol 'AMBIL SLOTMU!', lalu isi formulir registrasi sebelum kehabisan kuota tiket." 
    },
  ];

  const eventSections = [
    {
      title: "Neon Night Party",
      desc: `Pesta kebebasan malam hari yang penuh warna, dentuman musik dari DJ terbaik, dan instalasi lampu neon interaktif. Ini adalah tempat paling aman di mana tidak ada ruang untuk orang yang jaim (jaga image). Pakai atribut neonmu, ajak teman-temanmu, mari berdansa lepas, berteriak, dan buang semua beban pikiran serta stres kerjamu ke lantai dansa!`,
      btnLabel: "IKUT NIGHT PARTY",
      mascot: "./public/herologin2.png",
      mascotAlt: "Party Icon",
      mascotLeft: false,
      bg: "dark", 
      accentColor: "#EAA7C7" // Pink Quartz
    },
    {
      title: "Play League",
      desc: `Liga permainan kelompok berskala besar yang dirancang murni untuk bersenang-senang! Mulai dari turnamen arcade klasik, e-sports kasual, hingga permainan fisik masa kecil yang dimodifikasi jadi super seru. Di sini kita memecah suasana kaku, melupakan status pekerjaan, mencari lingkar pertemanan baru, dan fokus berburu tawa bersama tim.`,
      btnLabel: "DAFTAR PLAY LEAGUE",
      mascot: "./public/herologin.png",
      mascotAlt: "Gaming Icon",
      mascotLeft: true,
      bg: "tea", // Menggunakan warna Tea sebagai pembeda kontras
      accentColor: "#EAC119" // Mustard Yellow
    },
    {
      title: "JustPlay! Live Concert",
      desc: `Konser musik bertenaga tinggi yang megah, menampilkan deretan musisi dan band favorit yang siap membakar panggung. Bukan sekadar menonton konser biasa, ini adalah perayaan kebebasan di mana semua penonton bersatu untuk melompat bersama, bernyanyi sekencang-kencangnya, melepas penat, dan membiarkan energi masa muda kita meledak tanpa batas!`,
      btnLabel: "PESAN TIKET KONSER",
      mascot: "./public/herologin2.png",
      mascotAlt: "Concert Icon",
      mascotLeft: false,
      bg: "dark",
      accentColor: "#9ED6DF" // Sky
    }
  ];

  return (
    <div className="min-h-screen w-full bg-[#1D1D1B] text-[#EAE4DA] font-sans overflow-x-hidden antialiased selection:bg-[#EAC119] selection:text-[#1D1D1B]">

      {/* ── 1. HERO SECTION ── */}
      <section className="w-full px-8 md:px-16 py-28 relative border-b border-[#245E55]/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#eaa7c708,#00000000)]" />
        <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto w-full relative z-10">
          <div className="max-w-xl text-left">
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-[#EAE4DA] mb-6 leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              JUST<span className="text-[#EAC119]">PLAY!</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-bold text-[#9ED6DF] mb-4 uppercase tracking-wide">
              INGAT RASANYA LARI SORE TANPA BEBAN? SAATNYA KELUAR & BERMAIN LAGI!
            </h2>
            <p className="text-[#EAE4DA] opacity-80 leading-relaxed mb-8 text-base">
              Selamat goodbye stres kerjaan, tumpukan tugas, dan rutinitas yang bikin jenuh. 
              Ingat gak serunya waktu kecil dulu, ketika satu-satunya beban hidup cuma dicariin emak pas magrib? 
              <strong className="text-[#EAA7C7]"> JustPlay!</strong> hadir buat mengembalikan kebebasan itu. 
              Berhentilah scrolling HP-mu, keluar rumah, dan bebaskan jiwa anak kecilmu di festival bermain terbesar tahun ini!
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#EAC119] text-[#1D1D1B] text-sm font-extrabold px-8 py-4 rounded-xl hover:bg-[#EAA7C7] hover:text-[#1D1D1B] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_4px_20px_rgba(234,193,25,0.2)]">
                SAATNYA MAIN!
              </button>
              <button className="border-2 border-[#C63F3E] text-[#C63F3E] text-sm font-bold px-8 py-4 rounded-xl hover:bg-[#C63F3E] hover:text-[#EAE4DA] transition-all duration-300">
                HUBUNGI KAMI
              </button>
            </div>
          </div>
          <div className="mt-12 md:mt-0 flex-shrink-0 relative">
            <div className="absolute inset-0 bg-[#9ED6DF] opacity-10 blur-3xl rounded-full" />
            <img
              src="./public/herologin2.png"
              alt="JustPlay! Mascot"
              className="w-80 h-80 object-contain drop-shadow-[0_10px_20px_rgba(234,193,25,0.15)] animate-pulse"
            />
          </div>
        </div>
      </section>

      {/* ── 2. TENTANG BRAND ── */}
      <section className="w-full relative bg-[#1A1A18] text-[#EAE4DA] overflow-hidden border-b border-[#245E55]/20">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" fill="#1D1D1B" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-8 md:px-16 py-28">
          <div className="text-center md:text-left mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-[#EAC119] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              APA ITU JUSTPLAY!?
            </h2>
            <p className="text-base text-[#EAE4DA] opacity-80 max-w-3xl leading-relaxed">
              Kami adalah wadah eskapisme mutlak. <span className="text-[#9ED6DF] font-semibold">JustPlay!</span> bukan sekadar event organizer biasa, melainkan sebuah gerakan sosial pasca-pandemi yang mengajak orang-orang kembali berkumpul di dunia nyata. Lewat gabungan energi pesta malam, kompetisi game penuh tawa, dan konser musik masif, kami merancang ruang di mana kedewasaanmu bisa rehat sejenak dan keceriaan masa kecilmu bisa berkuasa kembali.
            </p>
          </div>

          {/* 3 Pillar Mini Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "NIGHT PARTY", desc: "Pesta kebebasan malam hari yang penuh warna, dentuman musik, dan lampu neon. Tempat paling aman buat joget lepas tanpa gengsi.", accent: "#EAA7C7" },
              { title: "PLAY LEAGUE", desc: "Kompetisi game kelompok, arcade, dan olahraga kasual super seru tempat kamu bisa tertawa lepas sekaligus mencari circle baru.", accent: "#EAC119" },
              { title: "LIVE CONCERT", desc: "Konser musik megah bertenaga tinggi untuk melepas penat, tempat terbaik untuk melompat dan berteriak sekencang mungkin.", accent: "#9ED6DF" },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#232321] rounded-2xl p-6 flex flex-col justify-between border border-zinc-800 hover:border-zinc-700 transition-all duration-300 group hover:-translate-y-1"
              >
                <div>
                  <h3 className="font-black text-lg mb-3 tracking-wider" style={{ color: item.accent, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#EAE4DA] opacity-75 leading-relaxed">{item.desc}</p>
                </div>
                <button 
                  className="mt-6 text-xs font-black tracking-widest px-4 py-3 rounded-lg text-[#1D1D1B] transition-colors duration-300 hover:opacity-90"
                  style={{ backgroundColor: item.accent }}
                >
                  BACA SELENGKAPNYA
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. DETIL EVENT SECTIONS ── */}
      {eventSections.map((ev, _idx) => (
        <section
          key={ev.title}
          className={`w-full relative overflow-hidden border-b border-zinc-800/40 ${ev.bg === "tea" ? "bg-[#245E55]/20" : "bg-[#1D1D1B]"}`}
        >
          <div
            className={`relative z-10 max-w-6xl mx-auto px-8 md:px-16 py-28 flex flex-col md:flex-row items-center justify-between gap-12 w-full ${
              ev.mascotLeft ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Mascot Container */}
            <div className="flex-shrink-0 w-full md:w-auto flex justify-center relative">
              <div className="absolute inset-0 blur-3xl opacity-10 rounded-full" style={{ backgroundColor: ev.accentColor }} />
              <img
                src={ev.mascot}
                alt={ev.mascotAlt}
                className="w-64 h-64 object-contain drop-shadow-2xl relative z-10"
              />
            </div>
            {/* Text Content */}
            <div className="max-w-xl w-full">
              <h2 className="text-3xl md:text-4xl font-black mb-5 tracking-tight" style={{ color: ev.accentColor, fontFamily: "'Space Grotesk', sans-serif" }}>
                {ev.title}
              </h2>
              <p className="leading-relaxed mb-8 text-sm text-[#EAE4DA] opacity-85">{ev.desc}</p>
              
              <button 
                className="text-xs font-black tracking-widest px-8 py-4 rounded-xl text-[#1D1D1B] hover:bg-[#EAE4DA] hover:text-[#1D1D1B] transition-all duration-300 transform hover:scale-105 shadow-md"
                style={{ backgroundColor: ev.accentColor }}
              >
                {ev.btnLabel}
              </button>
            </div>
          </div>
        </section>
      ))}

      {/* ── 4. DAFTAR KOMPETISI ── */}
      <section className="w-full px-8 md:px-16 py-24 bg-[#1A1A18]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-[#EAC119] mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            LIGA PERMAINAN POPULER
          </h2>
          <p className="text-[#EAE4DA] opacity-70 text-sm max-w-xl mx-auto mb-14">
            Pilih arena bermainmu! Daftarkan dirimu secara solo atau bersama tim kesayanganmu dan rebut kembali takhta keseruan.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cardItems.map((item) => (
              <div key={item.title} className="bg-[#232321] rounded-2xl overflow-hidden shadow-xl border border-zinc-800/60 hover:border-zinc-700 transition-all duration-300">
                <div className="h-52 overflow-hidden relative bg-zinc-900 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#232321] to-transparent opacity-90 z-10" />
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-40" />
                  <span className="absolute text-3xl font-black text-zinc-800 z-0 select-none">JUSTPLAY!</span>
                </div>
                <div className="p-6 text-left relative z-20">
                  <h3 className="text-lg font-bold text-[#9ED6DF] mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {item.title}
                  </h3>
                  <p className="text-[#EAE4DA] opacity-75 text-sm leading-relaxed mb-6 min-h-[60px]">{item.description}</p>
                  <button className="w-full bg-[#1D1D1B] border border-[#EAC119] text-[#EAC119] hover:bg-[#EAC119] hover:text-[#1D1D1B] text-xs font-black py-3 rounded-xl transition-all duration-300 tracking-wider">
                    AMBIL SLOTMU!
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FAQ SECTION ── */}
      <section className="w-full px-8 md:px-16 py-24 bg-[#1D1D1B]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C63F3E] text-xs mb-2 tracking-widest uppercase font-black">PERTANYAAN UMUM</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#EAE4DA] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            MASIH BINGUNG? LIHAT <span className="text-[#9ED6DF]">DISINI</span>
          </h2>
          <p className="text-[#EAE4DA] opacity-70 mb-14 text-sm">
            Semua hal yang perlu kamu ketahui sebelum melepas topeng kedewasaanmu di arena JustPlay!.
          </p>

          <div className="space-y-4 text-left">
            {faqItems.map((item, i) => (
              <details
                key={i}
                className="border border-zinc-800 bg-[#232321] rounded-2xl px-6 py-5 cursor-pointer transition-all duration-300 group open:border-[#EAC119]"
              >
                <summary className="flex items-center justify-between text-[#EAE4DA] font-bold text-sm list-none select-none">
                  <span className="group-open:text-[#EAC119] transition-colors duration-200">{item.title}</span>
                  <span className="text-[#EAC119] text-base font-bold transition-transform duration-300 group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-[#EAE4DA] opacity-75 text-sm leading-relaxed border-t border-zinc-800 pt-4">
                  {item.description}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}