// import React from "react";

export default function JustPlay() {
  const eventTypes = [
    {
      name: "Night Party",
      tagline: "Pesta Kebebasan",
      description: "Lepaskan penat di lantai dansa tanpa aturan kaku. Paduan musik retro anthems dan pendar lampu hangat siap membebaskan ekspresimu tanpa perlu jaga image.",
      img: "https://www.invofest-harkatnegeri.com/assets/competition-card/software_dev.png",
      color: "#EAA7C7", // Pink Quartz
    },
    {
      name: "Play League",
      tagline: "Liga Game Pemecah Suasana",
      description: "Kompetisi super kacau yang menyandingkan mesin dingdong klasik dengan tantangan fisik kocak. Di sini, strategi licik dan hoki lebih penting daripada skill pro-player!",
      img: "https://www.invofest-harkatnegeri.com/assets/competition-card/ui_ux.png",
      color: "#EAC119", // Mustard Yellow
    },
    {
      name: "Live Concert",
      tagline: "Konser Lepas Penat",
      description: "Teriak lepas dan melompat bersama ribuan suara dalam harmoni musik megah. Panggung musik yang dirancang khusus untuk merestorasi energi bermainmu sampai puncak malam.",
      img: "https://www.invofest-harkatnegeri.com/assets/competition-card/web_design.png",
      color: "#9ED6DF", // Sky Blue
    },
  ];

  const details = [
    { icon: "📅", text: "SABTU & MINGGU (SETIAP AKHIR BULAN)" },
    { icon: "🕐", text: "16.00 WIB - SELESAI (PUNCAK MALAM)" },
    { icon: "📍", text: "ZONA ARENA JUSTPLAY! RETRO CITY" },
    { icon: "🎪", text: "OPEN GATE: 15.00 WIB (START EARLY, PLAY HARDER)" },
  ];

  const faqItems = [
    {
      title: "Apakah saya harus membawa tim sendiri untuk ikutan?",
      description:
        "Bisa bawa squad tongkronganmu atau datang sendirian! Di lokasi, kami punya 'Misi Skuad Independen' yang siap mempertemukanmu dengan teman-teman baru penyuka seru-seruan.",
    },
    {
      title: "Apakah ada dresscode khusus untuk datang ke event?",
      description:
        "Gunakan pakaian kasual atau streetwear paling nyaman yang bikin kamu bebas bergerak. Sangat direkomendasikan memakai sentuhan warna retro atau vintage biar makin menyatu dengan vibe arena!",
    },
    {
      title: "Bagaimana cara mengamankan slot tiket event?",
      description:
        "Cukup klik tombol 'AMBIL SLOTMAINMU!', pilih kategori event yang ingin kamu ikuti, dan selesaikan registrasi sebelum slot harian dipenuhi pendaftar lain.",
    },
    {
      title: "Apakah event ini ramah untuk yang jarang berolahraga?",
      description:
        "Sangat ramah! Permainan kami didesain 90% memicu tawa dan nostalgia, dan hanya 10% menggunakan fisik ringan. Tidak ada atlet profesional di sini, semua murni bersenang-senang.",
    },
  ];

  return (
    <div 
      className="min-h-screen bg-[#1D1D1B] text-[#EAE4DA] font-sans antialiased selection:bg-[#EAC119] selection:text-[#1D1D1B]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >

      {/* ── 1. HERO SECTION ── */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-24 max-w-6xl mx-auto w-full border-b border-zinc-800/80">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#EAC11905,#00000000)] pointer-events-none" />
        
        <div className="max-w-xl relative z-10 text-left">
          <h1 
            className="text-5xl md:text-6xl font-black text-[#EAC119] mb-4 tracking-tight leading-none uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            TUTUP LAPTOPMU, SAATNYA MAIN LAGI!
          </h1>
          <p 
            className="text-lg md:text-xl text-[#9ED6DF] font-bold uppercase tracking-wider mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            "Rutinitas Bikin Jenuh? Kembalikan Serunya Jiwa Anak Kecilmu Bersama JustPlay!"
          </p>
          <p className="text-[#EAE4DA] opacity-80 leading-relaxed mb-8 text-base">
            Ingat rasanya lari-larian sore tanpa beban pikiran? Sebelum tumpukan email, target kuartal, 
            dan kuis kampus menjajah kepalamu. JustPlay! hadir sebagai mesin waktu instan yang menarikmu 
            keluar dari lingkaran stres harian. Ini adalah zona bebas jaim, tempat terbaik untuk tertawa lepas, 
            bergerak, dan merebut kembali kebahagiaan murni yang sempat terlupakan.
          </p>
          <button 
            className="bg-[#EAC119] text-[#1D1D1B] text-sm font-extrabold px-8 py-4 rounded-xl hover:bg-[#ED773C] hover:text-[#EAE4DA] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_4px_20px_rgba(234,193,25,0.15)] uppercase tracking-wider"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            AMBIL SLOTMAINMU!
          </button>
        </div>
        <div className="mt-12 md:mt-0 flex-shrink-0 relative">
          <div className="absolute inset-0 bg-[#EAA7C7] opacity-10 blur-3xl rounded-full" />
          <img
            src="./public/brolly.png"
            alt="JustPlay! Mascot"
            className="w-80 h-80 object-contain drop-shadow-[0_10px_25px_rgba(234,193,25,0.15)] animate-bounce"
            style={{ animationDuration: '4s' }}
          />
        </div>
      </section>

      {/* ── 2. BRAND MANIFESTO SECTION ── */}
      <section className="bg-[#EAA7C7] py-20 px-8 text-center text-[#1D1D1B] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 
            className="text-4xl font-black mb-6 tracking-wide uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            ZONA BEBAS JAIM & ANTI PENAT
          </h2>
          <p className="opacity-95 leading-relaxed text-lg font-bold">
            JustPlay! didirikan bukan untuk para profesional atau mereka yang mencari validasi nilai. 
            Kami merancang setiap event sebagai wadah pelepasan stres total. Di sini, status jabatanmu dilepas di pintu masuk arena. Tidak ada bos, tidak ada target deadline—yang ada hanya ruang luas penuh tawa, hentakan bass, permainan seru, dan kebebasan mutlak!
          </p>
        </div>
      </section>

      {/* ── 3. EVENT PILARS SECTION ── */}
      <section className="py-24 px-8 max-w-6xl mx-auto text-center">
        <h2 
          className="text-4xl font-black text-[#EAC119] mb-3 tracking-tight uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          PILIH ZONA KEBAHAGIAANMU
        </h2>
        <p className="text-[#EAE4DA] opacity-70 mb-16 text-sm max-w-md mx-auto">
          Tiga pilar pengalaman seru yang siap mengembalikan energi positif dan membebaskan inner-child dalam dirimu.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {eventTypes.map((event) => (
            <div
              key={event.name}
              className="bg-[#242422] rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 hover:border-zinc-700 transition-all duration-300 group hover:-translate-y-2 text-left"
            >
              <div className="h-52 overflow-hidden relative bg-zinc-900">
                <div className="absolute inset-0 bg-gradient-to-t from-[#242422] to-transparent opacity-90 z-10" />
                <img
                  src={event.img}
                  alt={event.name}
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 relative z-20 flex flex-col justify-between min-h-[280px]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: event.color }}>
                    {event.tagline}
                  </span>
                  <h3 
                    className="text-2xl font-extrabold mt-1 mb-3"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {event.name}
                  </h3>
                  <p className="text-[#EAE4DA] opacity-75 text-sm leading-relaxed mb-6">
                    {event.description}
                  </p>
                </div>
                <button 
                  className="w-full bg-[#1D1D1B] border text-xs font-black py-3 rounded-xl transition-all duration-300 tracking-widest uppercase hover:text-[#1D1D1B]"
                  style={{ 
                    borderColor: event.color, 
                    color: event.color,
                    fontFamily: "'Space Grotesk', sans-serif" 
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = event.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#1D1D1B";
                  }}
                >
                  CEK JADWAL EVENT
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. LOGISTICS & SCHEDULE SECTION ── */}
      <section className="bg-[#9ED6DF] py-24 px-8 text-center overflow-hidden text-[#1D1D1B] relative">
        <div className="max-w-4xl mx-auto">
          <h2 
            className="text-4xl font-black mb-12 tracking-tight uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            TIMELINE & LOKASI ARENA
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {details.map((d, i) => (
              <div
                key={i}
                className="bg-[#1D1D1B] rounded-2xl p-5 flex items-center gap-5 border border-zinc-800 shadow-2xl"
              >
                <div className="bg-[#EAC119] text-[#1D1D1B] rounded-xl w-14 h-14 flex items-center justify-center text-2xl flex-shrink-0 font-bold">
                  {d.icon}
                </div>
                <p className="text-[#EAE4DA] font-extrabold text-sm text-left tracking-wide uppercase">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FAQ SECTION ── */}
      <section className="py-24 px-8 max-w-4xl mx-auto text-center border-t border-zinc-800/60 mt-12">
        <p className="text-[#EAA7C7] text-xs mb-2 tracking-widest uppercase font-black">FAQ</p>
        <h2 
          className="text-3xl font-black text-[#EAE4DA] mb-3 uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          INFO PENTING SEBELUM <span className="text-[#9ED6DF]">JOIN ARENA</span>
        </h2>
        <p className="text-[#EAE4DA] opacity-70 mb-14 text-sm">
          Pahami aturan main sebelum kamu mengamankan tiket kebebasanmu.
        </p>

        <div className="space-y-4 text-left">
          {faqItems.map((item, i) => (
            <details
              key={i}
              className="border border-zinc-800 bg-[#242422] rounded-2xl px-6 py-5 cursor-pointer transition-all duration-300 group open:border-[#EAC119]"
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
      </section>
    </div>
  );
}