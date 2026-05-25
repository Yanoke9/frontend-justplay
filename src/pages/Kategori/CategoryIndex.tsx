import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

// ===== ENDPOINTS =====
const BASE_URL = "https://backend-justplay.vercel.app/kategori";

// ===== TYPES =====
type Category = {
  id: number;
  name: string;
  status?: "Aktif" | "Nonaktif"; // Opsional untuk mencocokkan skema API
};

const TABLE_HEADERS = ["No", "Nama Kategori", "Status", "Aksi"];

// ===== SUB-COMPONENTS (Dari Gaya Kode CSS) =====
function StatusBadge({ status }: { status: Category["status"] }) {
  const isAktif = status === "Aktif";
  return (
    <span
      className={`text-xs font-semibold px-3 py-1 rounded-full ${
        isAktif ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
      }`}
    >
      {isAktif ? "● Aktif" : "● Nonaktif"}
    </span>
  );
}

function CategoryRow({ 
  item, 
  index, 
  onDelete 
}: { 
  item: Category; 
  index: number; 
  onDelete: (id: number) => void; 
}) {
  // Jika database belum mendukung kolom status, default diatur ke "Aktif"
  const currentStatus = item.status || "Aktif"; 

  return (
    <tr className="border-b border-gray-50 hover:bg-rose-50/40 transition-colors">
      <td className="px-4 py-3.5 text-sm text-gray-300 w-10">{index + 1}</td>

      <td className="px-4 py-3.5 text-sm font-semibold text-[#1a0a10]">
        {item.name}
      </td>

      <td className="px-4 py-3.5">
        <StatusBadge status={currentStatus} />
      </td>

      <td className="px-4 py-3.5">
        <div className="flex gap-2">
          {/* Menggunakan Link untuk navigasi edit sesuai rute Kode Fungsi */}
          <Link
            to={`/dashboard/kategori/edit/${item.id}`}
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
export default function CategoryIndex() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState<string | null>(null);

  // Fungsi Fetch Data (Kode Fungsi)
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await fetch(BASE_URL);
      if (!res.ok) throw new Error("Gagal mengambil data");
      const data = await res.json();
      setCategories(data);
    } catch {
      console.error("Gagal memuat kategori");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Fungsi Hapus Data (Kode Fungsi)
  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus kategori ini? Semua event terkait mungkin akan terdampak.")) return;
    try {
      const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus");
      
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
      alert("Kategori berhasil dihapus!");
    } catch {
      alert("Gagal menghapus kategori.");
    }
  };

  return (
    /* Layout utama w-full p-8 milik Kode CSS */
    <div className="w-full p-8">

      {/* HEADER (Gaya Kode CSS - Warna Teks #ECE5DB) */}
      <div className="flex justify-between items-start mb-7">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-0.5 bg-[#ECE5DB] rounded-full inline-block" />
            <span className="text-[10px] font-semibold text-[#ECE5DB] tracking-widest uppercase">
              Manajemen
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#ECE5DB] tracking-tight">Kategori</h1>
          <p className="text-sm text-gray-400 mt-1">Kelola kategori event Invofest</p>
        </div>

        <Link
          to="/dashboard/kategori/create"
          className="flex items-center gap-1.5 bg-[#7B1D3F] hover:bg-[#9e2550] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <span className="text-base leading-none">+</span>
          Tambah Kategori
        </Link>
      </div>

      {/* TABLE CARD (Gaya Kode CSS) */}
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
            {/* Keadaan Memuat (Loading) */}
            {loading && (
              <tr>
                <td colSpan={TABLE_HEADERS.length} className="text-center py-14 text-gray-400 text-sm">
                  Memuat data...
                </td>
              </tr>
            )}

            {/* Keadaan Gagal Muat (Error) */}
            {!loading && error && (
              <tr>
                <td colSpan={TABLE_HEADERS.length} className="text-center py-14 text-red-400 text-sm">
                  {error}
                </td>
              </tr>
            )}

            {/* Keadaan Data Kosong (Empty State dengan Gaya Kode CSS) */}
            {!loading && !error && categories.length === 0 && (
              <tr>
                <td colSpan={TABLE_HEADERS.length}>
                  <div className="flex flex-col items-center justify-center py-14 gap-2">
                    <span className="text-3xl">🗂️</span>
                    <p className="text-sm text-gray-400 font-medium">Belum ada kategori</p>
                    <p className="text-xs text-gray-300">Tambah kategori pertama kamu</p>
                  </div>
                </td>
              </tr>
            )}

            {/* Keadaan Berhasil Menampilkan Data */}
            {!loading && !error && categories.map((item, index) => (
              <CategoryRow 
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
            Menampilkan {categories.length} kategori
          </span>
        </div>
      </div>
    </div>
  );
}