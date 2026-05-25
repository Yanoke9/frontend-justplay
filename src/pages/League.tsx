// import React from "react";

export default function Competition() {
  const leagueCategories = [
    {
      name: "Retro Arcade & Console Clash",
      description: "Nostalgia kompetisi game konsol legendaris dan mesin dingdong klasik. Dari tanding sega, playstation purba, hingga game berantem seru yang bikin jempol kapalan. Main bersih atau adu taktik licik? Bebas!",
      imageUrl: "https://www.invofest-harkatnegeri.com/assets/competition-card/software_dev.png",
      color: "#EAA7C7" // Pink Quartz
    },
    {
      name: "Nostalgia Street Games",
      description: "Modifikasi total permainan fisik luar ruangan masa kecil yang ramah orang dewasa encok. Skuadmu bakal diuji dalam game bentengan moderen, tarik tambang taktis, hingga lari estafet rintangan pemecah tawa.",
      imageUrl: "https://www.invofest-harkatnegeri.com/assets/competition-card/ui_ux.png",
      color: "#EAC119" // Mustard Yellow
    },
    {
      name: "Casual Esports Battle",
      description: "Turnamen game mobile kasual yang super kacau dan seru. Lupakan makro-mikro rumit ala pro-player, di sini rules turnamennya sengaja diacak biar semua orang—bahkan yang baru install game—bisa menang lewat hoki!",
      imageUrl: "https://www.invofest-harkatnegeri.com/assets/competition-card/web_design.png",
      color: "#9ED6DF" // Sky
    },
  ];

  const faqs = [
    {
      title: "Bagaimana sistem pembentukan tim/squad di Play League?",
      description:
        "Satu Skuad terdiri dari 3 hingga 5 orang. Kamu bisa daftar langsung bareng temen-temen tongkrongan atau rekan kerjamu. Datang sendirian? Santai! Skuad independen akan kami bentuk di lokasi biar kamu dapet temen baru buat seru-seruan.",
    },
    {
      title: "Apakah saya harus jago main game untuk bisa ikutan?",
      description:
        "Sama sekali enggak! Ini liga anti-pro-player. Semua permainan dirancang untuk memicu tawa, nostalgia, dan kehebohan kelompok. Sifat kompetisinya 90% seru-seruan, 10% adu keberuntungan.",
    },
    {
      title: "Kapan jadwal pertandingan liga ini dimulai?",
      description:
        "Play League berjalan setiap akhir pekan (Sabtu & Minggu) mulai jam 15.00 WIB sampai selesai. Detail bagan tanding, jadwal main squad, dan zona arena akan dibagikan via email setelah registrasi terkunci.",
    },
    {
      title: "Apa hadiah yang didapatkan oleh penguasa takhta liga?",
      description:
        "Juara utama bakal bawa pulang Trophy Utama JustPlay! yang chunky dan mencolok, uang pembinaan untuk pesta makan-makan squad, Medali Nostalgia, serta merchandise limited edition.",
    },
    {
      title: "Apakah ada ketentuan kostum atau baju tim?",
      description:
        "Tidak ada jersey resmi yang kaku! Sangat direkomendasikan pakai baju kasual/streetwear paling nyaman, atau sekalian pakai kostum squad yang unik dan mencolok biar dapet sorotan lampu neon di arena.",
    },
    {
      title: "Bagaimana cara mengamankan slot pendaftaran liga?",
      description:
        "Langsung pilih kategori liga yang paling menarik minat squad-mu di bawah, klik tombol 'AMBIL SLOT SQUAD!', dan isi data timmu sebelum slot harian dipenuhi oleh ribuan pendaftar lainnya.",
    },
  ];

  return (
    <div 
      className="min-h-screen bg-[#1D1D1B] text-[#EAE4DA] font-sans antialiased selection:bg-[#EAC119] selection:text-[#1D1D1B]" 
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      
      {/* ── 1. HERO SECTION ── */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-24 max-w-6xl mx-auto w-full border-b border-[#245E55]/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#eac11905,#00000000)] pointer-events-none" />
        
        {/* Left Content */}
        <div className="max-w-xl relative z-10 text-left">
          <h1 
            className="text-5xl md:text-6xl font-black text-[#EAC119] mb-4 tracking-tight leading-none uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            JUSTPLAY! LEAGUE
          </h1>
          <p className="text-xl text-[#9ED6DF] font-bold uppercase tracking-wider mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            "KUMPULKAN SQUAD-MU, REBUT KEMBALI TAKHTA KESERUAN!"
          </p>
          <p className="text-[#EAE4DA] opacity-80 leading-relaxed mb-8 text-base">
            Lupakan sejenak tekanan target kerjaan, kuis kampus, dan rapat formal yang membosankan. 
            Saatnya bentuk tim paling kompak, paling seru, dan paling siap lepas kendali. Ini bukan arena kompetisi atlet e-sports profesional yang menegangkan—ini adalah tempat pembuktian siapa squad paling ahli bersenang-senang tanpa jaga image!
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              className="bg-[#EAC119] text-[#1D1D1B] text-sm font-extrabold px-8 py-4 rounded-xl hover:bg-[#EAA7C7] hover:text-[#1D1D1B] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_4px_20px_rgba(234,193,25,0.2)] uppercase tracking-wider"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              DAFTARKAN SQUAD-MU
            </button>
            <button 
              className="border-2 border-[#C63F3E] text-[#C63F3E] text-sm font-bold px-8 py-4 rounded-xl hover:bg-[#C63F3E] hover:text-[#EAE4DA] hover:shadow-[0_4px_15px_rgba(198,63,62,0.2)] transition-all duration-300 uppercase tracking-wider"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              LIHAT ATURAN MAIN
            </button>
          </div>
        </div>

        {/* Right Mascot */}
        <div className="mt-12 md:mt-0 flex-shrink-0 relative">
          <div className="absolute inset-0 bg-[#EAA7C7] opacity-10 blur-3xl rounded-full" />
          <img
            src="./public/brok.png" 
            alt="JustPlay! League Mascot"
            className="w-80 h-80 object-contain drop-shadow-[0_10px_25px_rgba(234,193,25,0.15)] animate-bounce"
            style={{ animationDuration: '4s' }}
          />
        </div>
      </section>

      {/* ── 2. LEAGUE MANIFESTO SECTION ── */}
      <section className="bg-[#C63F3E] py-20 px-8 text-center text-[#EAE4DA] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 
            className="text-4xl font-black mb-6 tracking-wide text-[#EAE4DA] uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            ARENA BERTANDING TANPA BEBAN GENGSI
          </h2>
          <p className="opacity-95 leading-relaxed text-lg font-bold text-[#EAE4DA]">
            Play League dari JustPlay! sengaja diciptakan untuk memicu adrenalin murni dan tawa lepas yang sudah lama terpendam dalam dirimu. Kami membuang semua regulasi turnamen kaku yang bikin stres. Di sini, game arcade jadul disandingkan dengan tantangan fisik kocak ala masa kecil kompleks rumah. Skenario terburuknya? Kamu kalah tapi pulang bawa memori seru dan teman baru. Skenario terbaik? Squad-mu dinobatkan jadi Legends!
          </p>
        </div>
      </section>

      {/* ── 3. PLAY LEAGUE LIST SECTION ── */}
      <section className="py-24 px-8 max-w-6xl mx-auto text-center">
        <h2 
          className="text-4xl font-black text-[#EAC119] mb-3 tracking-tight uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          CABANG DIVISI PERMAINAN
        </h2>
        <p className="text-[#EAE4DA] opacity-70 mb-14 text-sm max-w-md mx-auto">
          Pilih kategori turnamen kasual favoritmu, kumpulkan squad anti-jaim pilihanmu, dan rebut kembali takhta keseruan!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leagueCategories.map((category, index) => (
            <div 
              key={index} 
              className="bg-[#232321] rounded-2xl overflow-hidden shadow-2xl border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 group hover:-translate-y-2 text-left"
            >
              <div className="h-52 overflow-hidden relative bg-[#1D1D1B]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#232321] to-transparent opacity-90 z-10" />
                <img
                  src={category.imageUrl}
                  alt={category.name}
                  className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 relative z-20 flex flex-col justify-between min-h-[300px]">
                <div>
                  <h3 
                    className="text-xl font-bold mb-3" 
                    style={{ color: category.color, fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {category.name}
                  </h3>
                  <p className="text-[#EAE4DA] opacity-75 text-sm leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>
                <button 
                  className="w-full bg-[#1D1D1B] border text-xs font-black py-3 rounded-xl transition-all duration-300 tracking-widest uppercase hover:text-[#1D1D1B]"
                  style={{ 
                    borderColor: category.color, 
                    color: category.color,
                    fontFamily: "'Space Grotesk', sans-serif" 
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = category.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#1D1D1B";
                  }}
                >
                  AMBIL SLOT SQUAD!
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. FAQ SECTION ── */}
      <section className="py-24 px-8 max-w-4xl mx-auto text-center border-t border-zinc-800/40">
        <p className="text-[#C63F3E] text-xs mb-2 tracking-widest uppercase font-black">LEAGUE RULES & INFO</p>
        <h2 
          className="text-3xl md:text-4xl font-black text-[#EAE4DA] mb-3 uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          REGULASI LIGA & <span className="text-[#9ED6DF]">PERTANYAAN BANYAK DIKIRIM</span>
        </h2>
        <p className="text-[#EAE4DA] opacity-70 mb-14 text-sm">
          Pahami format liga sebelum mendaftarkan timmu ke loket pendaftaran JustPlay! Play League.
        </p>

        <div className="space-y-4 text-left">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="border border-zinc-800 bg-[#232321] rounded-2xl px-6 py-5 cursor-pointer transition-all duration-300 group open:border-[#EAC119]"
            >
              <summary className="flex items-center justify-between text-[#EAE4DA] font-bold text-sm list-none select-none">
                <span className="group-open:text-[#EAC119] transition-colors duration-200">{faq.title}</span>
                <span className="text-[#EAC119] text-base font-bold transition-transform duration-300 group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-[#EAE4DA] opacity-75 text-sm leading-relaxed border-t border-zinc-800 pt-4">
                {faq.description}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}