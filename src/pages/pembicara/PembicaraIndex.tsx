import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

// ===== SERVICE (Dari Kode Fungsi) =====
const BASE_URL = "https://backend-justplay.vercel.app/pembicara";

type Pembicara = {
  id: number;
  name: string;
  role: string; // Pengganti properti 'job' di Kode CSS agar sesuai database
  email: string;
  photo?: string;
  bio: string;
  status: string;
};

const getAllPembicara = async (): Promise<Pembicara[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Gagal mengambil data speakers");
  
  const result = await res.json();
  // Mengambil array dari properti .data jika response berupa dibungkus objek
  return Array.isArray(result) ? result : result.data || [];
};

const deletePembicara = async (id: number) => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Gagal menghapus pembicara");
  return res.json();
};

// ===== AVATAR SUB-COMPONENT (Desain Gradasi Sesuai Kode CSS) =====
function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7B1D3F] to-[#c9395e] text-white text-xs font-bold flex items-center justify-center shadow-sm">
      {initials}
    </div>
  );
}

// ===== ROW SUB-COMPONENT (Struktur Komponen Baris Tabel) =====
function SpeakerRow({
  item,
  index,
  onDelete,
}: {
  item: Pembicara;
  index: number;
  onDelete: (id: number) => void;
}) {
  const isAktif = item.status === "active" || item.status === "Aktif";

  return (
    <tr className="border-b border-gray-50 hover:bg-rose-50/40 transition-colors">
      {/* No */}
      <td className="px-4 py-3.5 text-sm text-gray-300 w-10">{index + 1}</td>

      {/* Pembicara */}
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <Avatar name={item.name} />
          <span className="text-sm font-semibold text-[#1a0a10]">{item.name}</span>
        </div>
      </td>

      {/* Pekerjaan / Role */}
      <td className="px-4 py-3.5">
        <span className="text-xs font-medium bg-rose-50 text-[#7B1D3F] px-2.5 py-1 rounded-full">
          {item.role}
        </span>
      </td>

      {/* Email */}
      <td className="px-4 py-3.5 text-xs text-gray-500">{item.email}</td>

      {/* Status Badges */}
      <td className="px-4 py-3.5">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${
            isAktif ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
          }`}
        >
          {isAktif ? "● Aktif" : "● Nonaktif"}
        </span>
      </td>

      {/* Aksi */}
      <td className="px-4 py-3.5">
        <div className="flex gap-2">
          <Link
            to={`/dashboard/pembicara/edit/${item.id}`}
            className="text-xs font-semibold px-3 py-1.5 rounded-md border border-yellow-300 bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors"
          >
            Edit
          </Link>
          <button
            onClick={() => onDelete(item.id)}
            className="text-xs font-semibold px-3 py-1.5 rounded-md border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
          >
            Hapus
          </button>
        </div>
      </td>
    </tr>
  );
}

// ===== MAIN COMPONENT =====
export default function PembicaraIndex() {
  const [pembicara, setPembicara] = useState<Pembicara[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const TABLE_HEADERS = ["No", "Pembicara", "Pekerjaan", "Email", "Status", "Aksi"];

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllPembicara();
      setPembicara(data);
    } catch {
      setError("Gagal memuat data pembicara.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus pembicara ini?")) return;
    try {
      await deletePembicara(id);
      setPembicara((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Gagal menghapus pembicara.");
    }
  };

  return (
    /* Mengikuti layout pembungkus p-8 w-full Kode CSS */
    <div className="w-full p-8">

      {/* HEADER (Gaya Desain Kode CSS - Warna Teks Khas #ECE5DB) */}
      <div className="flex justify-between items-start mb-7">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-0.5 bg-[#ECE5DB] rounded-full inline-block" />
            <span className="text-[10px] font-semibold text-[#ECE5DB] tracking-widest uppercase">
              Manajemen
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#ECE5DB] tracking-tight">Pembicara</h1>
          <p className="text-sm text-gray-400 mt-1">Kelola pembicara event Invofest</p>
        </div>

        <Link
          to="/dashboard/pembicara/create"
          className="flex items-center gap-1.5 bg-[#7B1D3F] hover:bg-[#9e2550] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <span className="text-base leading-none">+</span>
          Tambah Pembicara
        </Link>
      </div>

      {/* TABLE CARD (Gaya Desain Bundar & Lembut Kode CSS) */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {TABLE_HEADERS.map((h) => (
                <th
                  key={h}
                  className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 px-4 py-2.5 text-left whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {/* Keadaan Memuat (Loading State) */}
            {loading && (
              <tr>
                <td colSpan={TABLE_HEADERS.length} className="text-center py-14 text-gray-400 text-sm">
                  Memuat data...
                </td>
              </tr>
            )}

            {/* Keadaan Gagal Terhubung (Error State) */}
            {!loading && error && (
              <tr>
                <td colSpan={TABLE_HEADERS.length} className="text-center py-14 text-red-400 text-sm">
                  {error}
                </td>
              </tr>
            )}

            {/* Keadaan Data Kosong (Empty State Gaya CSS) */}
            {!loading && !error && pembicara.length === 0 && (
              <tr>
                <td colSpan={TABLE_HEADERS.length}>
                  <div className="flex flex-col items-center justify-center py-14 gap-2">
                    <span className="text-3xl">🗂️</span>
                    <p className="text-sm text-gray-400 font-medium">Belum ada pembicara</p>
                  </div>
                </td>
              </tr>
            )}

            {/* Render List Data */}
            {!loading && !error && pembicara.map((item, index) => (
              <SpeakerRow
                key={item.id}
                item={item}
                index={index}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>

        {/* FOOTER TABEL */}
        <div className="px-4 py-3 border-t border-gray-50">
          <span className="text-xs text-gray-300">
            Menampilkan {pembicara.length} pembicara
          </span>
        </div>
      </div>
    </div>
  );
}