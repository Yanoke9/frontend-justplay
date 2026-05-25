// import React from "react";

// ===== COMPONENTS (Menggunakan Style Tema Dashboard) =====

function StatCard({ title, value, icon }: { title: string; value: string; icon: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</span>
        <span className="text-xl">{icon}</span>
      </div>
      <p className="text-xl font-bold text-[#1a0a10] tracking-tight">{value}</p>
      <div className="h-1 w-8 bg-[#262626] rounded-full" />
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="w-3 h-0.5 bg-[#262626] rounded-full inline-block" />
      <h2 className="text-sm font-bold text-[#262626] tracking-tight">{title}</h2>
    </div>
  );
}

// ===== MAIN BIODATA =====
export default function Biodata() {
  const mahasiswa = {
    nama: "Lazuardi Augian Pratama",
    nim: "24090029",
    prodi: "Teknik Informatika",
    status: "Aktif",
    email: "24090029@mhs.ac.id",
    angkatan: "2024"
  };

  return (
    <div className="w-full p-8 space-y-8 min-h-screen">
      
      {/* PAGE TITLE */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-4 h-0.5 bg-[#ECE5DB] rounded-full inline-block" />
          <span className="text-[10px] font-semibold text-[#ECE5DB] tracking-widest uppercase">
            Profile
          </span>
        </div>
        <h1 className="text-2xl font-bold text-[#ECE5DB] tracking-tight">Biodata Mahasiswa</h1>
        <p className="text-sm text-gray-400 mt-1">Informasi detail profil akademik</p>
      </div>

      {/* STATS SECTION - Menampilkan Info Utama */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard title="Nama" value={mahasiswa.nama} icon="👤" />
        <StatCard title="NIM" value={mahasiswa.nim} icon="🆔" />
        <StatCard title="Prodi" value={mahasiswa.prodi} icon="📚" />
        <StatCard title="Angkatan" value={mahasiswa.angkatan} icon="📅" />
      </div>

      {/* DETAIL SECTION */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Informasi Akademik */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <SectionHeader title="Informasi Akademik" />
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-gray-50">
              <span className="text-xs text-gray-400">Status</span>
              <span className="text-sm font-semibold text-[#1a0a10]">{mahasiswa.status}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-50">
              <span className="text-xs text-gray-400">Email</span>
              <span className="text-sm font-semibold text-[#1a0a10]">{mahasiswa.email}</span>
            </div>
          </div>
        </div>

        {/* Status Keaktifan */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-[#262626] flex items-center justify-center text-white text-2xl font-bold mb-4">
            {mahasiswa.nama.split(" ").map(n => n[0]).join("")}
          </div>
          <h3 className="text-lg font-bold text-[#1a0a10]">{mahasiswa.nama}</h3>
          <span className="text-xs bg-rose-50 text-[#262626] px-3 py-1 rounded-full mt-2 font-medium">
            Mahasiswa Aktif
          </span>
        </div>

      </div>
    </div>
  );
}