// import React from "react";

export default function Concert() {
  const stageHighlights = [
    {
      name: "Neon Anthems Stage",
      role: "Panggung utama dengan sistem suara menggelegar dan laser show masif. Menampilkan headliner nasional yang siap bikin kamu melompat tanpa henti.",
      imageUrl: "https://www.invofest-harkatnegeri.com/assets/competition-card/software_dev.png",
      color: "#EAA7C7" // Pink Quartz
    },
    {
      name: "Retro Vibes Corner",
      role: "Area bernyanyi bersama (sing-along) dengan lagu-lagu nostalgia masa kecil dan remaja. Suasana santai namun penuh energi emosional.",
      imageUrl: "https://www.invofest-harkatnegeri.com/assets/competition-card/ui_ux.png",
      color: "#EAC119" // Mustard Yellow
    },
    {
      name: "Electric Sky Dome",
      role: "Area DJ dan musik elektronik dengan visual 360 derajat. Tempat paling pas untuk berdansa lepas dan membuang segala rasa gengsi.",
      imageUrl: "https://www.invofest-harkatnegeri.com/assets/competition-card/web_design.png",
      color: "#9ED6DF" // Sky
    },
  ];

  const infoPelaksanaan = [
    { icon: "📅", label: "Sabtu & Minggu (Akhir Bulan Ini)" },
    { icon: "⏰", label: "16.00 WIB - Puncak Malam" },
    { icon: "📍", label: "Stadion Utama Neon City" },
    { icon: "🎸", label: "Line-up: 10+ Artis & Band Pilihan" },
  ];

  const faqItems = [
    {
      title: "Barang apa saja yang dilarang dibawa ke area konser?",
      description:
        "Demi keamanan dan kenyamanan bergerak bebas, dilarang membawa senjata tajam, minuman keras, obat-obatan terlarang, kamera profesional, dan tas berukuran sangat besar. Gunakan tas kecil atau waistbag agar kamu bisa melompat dengan nyaman!",
    },
    {
      title: "Apakah ada batasan umur untuk penonton?",
      description:
        "Konser ini terbuka untuk semua umur, namun disarankan untuk dewasa (18+) karena volume suara yang tinggi dan pendar lampu neon yang intens. Anak-anak wajib didampingi wali.",
    },
    {
      title: "Bagaimana sistem masuk dan penukaran tiket?",
      description:
        "E-tiket yang sudah kamu beli akan di-scan di pintu masuk untuk mendapatkan gelang (wristband) akses. Wristband ini adalah kunci kebebasanmu, jangan sampai rusak atau hilang!",
    },
    {
      title: "Apakah disediakan area makanan dan minuman?",
      description:
        "Tentu saja! Ada 'Play-Fuel Station' di sekitar area panggung yang menyediakan berbagai camilan dan minuman segar untuk mengisi tenaga sebelum kamu kembali ke depan panggung.",
    },
    {
      title: "Gimana kalau saya datang sendirian?",
      description:
        "Justru seru! Di konser JustPlay!, semua orang adalah teman. Kita semua di sini untuk bernyanyi dan melompat bersama. Kamu pasti bakal dapet kenalan baru di tengah kerumunan!",
    },
    {
      title: "Apa yang harus saya lakukan kalau tiket habis?",
      description:
        "Pastikan kamu sudah mengklik tombol 'PESAN TIKET' sesegera mungkin. Jika kuota online habis, pantau terus media sosial kami untuk info slot tambahan atau tiket on-the-spot.",
    },
  ];

  return (
    <div 
      className="min-h-screen bg-[#1D1D1B] text-[#EAE4DA] antialiased selection:bg-[#EAC119] selection:text-[#1D1D1B]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >

      {/* ── 1. HERO SECTION ── */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-24 max-w-6xl mx-auto w-full border-b border-[#245E55]/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#eaa7c705,#00000000)] pointer-events-none" />
        
        <div className="max-w-xl relative z-10 text-left">
          <h1 
            className="text-5xl md:text-6xl font-black text-[#EAA7C7] mb-4 tracking-tight leading-none uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            TERIAK LEPAS, NYANYI BEBAS!
          </h1>
          <p className="text-xl text-[#9ED6DF] font-bold uppercase tracking-wider mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            "SAATNYA KONSER TANPA PENAT!"
          </p>
          <p className="text-[#EAE4DA] opacity-80 leading-relaxed mb-8 text-base">
            Bawa tenaga ekstra, tinggalkan jaim di rumah. Panggung <strong className="text-[#EAC119]">JustPlay!</strong> siap membara dengan 
            deretan lagu yang bakal bikin kamu nostalgia dan melompat serentak. Ini bukan sekadar konser, 
            ini adalah perayaan untuk melepas semua beban pikiranmu lewat nada dan suara!
          </p>
          <button 
            className="bg-[#EAC119] text-[#1D1D1B] text-sm font-black px-10 py-5 rounded-xl hover:bg-[#EAA7C7] hover:text-[#1D1D1B] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_4px_25px_rgba(234,193,25,0.2)] uppercase tracking-widest"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            PESAN TIKET SEKARANG!
          </button>
        </div>
        <div className="mt-12 md:mt-0 flex-shrink-0 relative">
          <div className="absolute inset-0 bg-[#9ED6DF] opacity-10 blur-3xl rounded-full" />
          <img
            src="./public/brofis.png"
            alt="JustPlay! Concert Mascot"
            className="w-80 h-80 object-contain drop-shadow-[0_10px_30px_rgba(234,167,199,0.15)] animate-pulse"
            style={{ animationDuration: '3s' }}
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "./public/brofis.png";
            }}
          />
        </div>
      </section>

      {/* ── 2. ATMOSPHERE SECTION ── */}
      <section className="relative bg-[#EAC119] py-24 px-8 text-center text-[#1D1D1B] overflow-hidden -skew-y-2">
        <div className="relative z-10 max-w-4xl mx-auto py-4 skew-y-2">
          <h2 
            className="text-4xl font-black mb-6 tracking-tight uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            TANGGALKAN STATUSMU, JADILAH DIRIMU!
          </h2>
          <p className="opacity-95 leading-relaxed text-lg font-bold">
            Lupakan sejenak rapat pagi, kuis mendadak, atau tumpukan email. Di panggung JustPlay!, 
            tidak ada bos, tidak ada mahasiswa teladan—yang ada hanya ribuan suara yang bersatu 
            dalam harmoni. Siapkan fisikmu untuk melompat mengikuti tempo bass, siapkan suaramu 
            untuk menyanyikan anthem nostalgia, dan biarkan energi konser ini merestorasi jiwa bermainmu!
          </p>
        </div>
      </section>

      {/* ── 3. STAGE HIGHLIGHTS SECTION ── */}
      <section className="py-24 px-8 max-w-6xl mx-auto text-center mt-10">
        <h2 
          className="text-4xl font-black text-[#9ED6DF] mb-4 tracking-tight uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          ARENA PANGGUNG KAMI
        </h2>
        <p className="text-[#EAE4DA] opacity-70 mb-16 text-sm max-w-md mx-auto">
          Tiga panggung berbeda, satu tujuan: kebahagiaan tanpa batas. Pilih arenamu!
        </p>

        <div className="flex flex-wrap justify-center gap-10">
          {stageHighlights.map((stage) => (
            <div
              key={stage.name}
              className="border border-zinc-800/80 bg-[#232321] rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 group hover:-translate-y-3 hover:border-zinc-700 w-full md:w-80 text-left"
            >
              <div className="h-56 overflow-hidden relative bg-[#1D1D1B]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#232321] to-transparent opacity-90 z-10" />
                <img
                  src={stage.imageUrl}
                  alt={stage.name}
                  className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8 relative z-20">
                <h3 
                  className="text-2xl font-black mb-4 tracking-wide"
                  style={{ color: stage.color, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {stage.name}
                </h3>
                <p className="text-[#EAE4DA] opacity-80 text-sm leading-relaxed mb-8 min-h-[90px]">
                  {stage.role}
                </p>
                <button 
                  className="w-full bg-[#1D1D1B] border-2 text-xs font-black py-4 rounded-xl transition-all duration-300 tracking-widest uppercase hover:text-[#1D1D1B]"
                  style={{ 
                    borderColor: stage.color, 
                    color: stage.color,
                    fontFamily: "'Space Grotesk', sans-serif" 
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = stage.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#1D1D1B";
                  }}
                >
                  CEK LINE-UP
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. LOGISTICS & VENUE SECTION ── */}
      <section className="relative bg-[#C63F3E] py-24 px-8 text-center overflow-hidden text-[#EAE4DA] skew-y-2">
        <div className="relative z-10 max-w-4xl mx-auto py-4 -skew-y-2">
          <h2 
            className="text-4xl font-black mb-12 tracking-tight uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            NAVIGASI MENUJU KEBEBASAN
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {infoPelaksanaan.map((item, i) => (
              <div
                key={i}
                className="bg-[#1D1D1B] rounded-3xl p-6 flex items-center gap-6 border border-zinc-800/50 shadow-2xl"
              >
                <div className="bg-[#9ED6DF] text-[#1D1D1B] rounded-2xl w-16 h-16 flex items-center justify-center text-3xl flex-shrink-0 font-bold">
                  {item.icon}
                </div>
                <p className="text-[#EAE4DA] font-extrabold text-base text-left tracking-wide uppercase">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FAQ SECTION ── */}
      <section className="py-24 px-8 max-w-4xl mx-auto text-center border-t border-zinc-800/40 mt-16">
        <p className="text-[#EAC119] text-xs mb-2 tracking-widest uppercase font-black">CONCERT PROTOCOL</p>
        <h2 
          className="text-3xl md:text-5xl font-black text-[#EAE4DA] mb-4 uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          MAU JOIN? BACA <span className="text-[#EAA7C7]">INFO INI</span>
        </h2>
        <p className="text-[#EAE4DA] opacity-70 mb-16 text-sm max-w-md mx-auto">
          Pastikan kamu siap lahir batin sebelum terjun ke panggung JustPlay!.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {faqItems.map((item, i) => (
            <details
              key={i}
              className="border-2 border-zinc-800/80 bg-[#232321] rounded-3xl px-8 py-6 cursor-pointer transition-all duration-300 group open:border-[#9ED6DF] h-fit"
            >
              <summary className="flex items-center justify-between text-[#EAE4DA] font-bold text-base list-none select-none">
                <span className="group-open:text-[#9ED6DF] transition-colors duration-200 pr-4 uppercase tracking-tight">{item.title}</span>
                <span className="text-[#9ED6DF] text-xl font-bold transition-transform duration-300 group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <p className="mt-5 text-[#EAE4DA] opacity-75 text-sm leading-relaxed border-t border-zinc-800/50 pt-5">
                {item.description}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}