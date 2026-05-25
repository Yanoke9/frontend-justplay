import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

// ===== SERVICE (Dari Kode Fungsi) =====
const BASE_URL = "https://backend-invofest-six.vercel.app/events";

type Event = {
  id: number;
  title: string;
  location: string;
  dateEvent: string;
  description: string;
  category?: {
    id: number;
    nama: string;
  };
};

const getAllEvents = async (): Promise<Event[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Gagal mengambil data event");
  return res.json();
};

const deleteEvent = async (id: number) => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Gagal menghapus event");
  return res.json();
};

// ===== SUB-COMPONENTS (Struktur Baris Dari Kode CSS) =====
function EventRow({ 
  item, 
  index, 
  onDelete 
}: { 
  item: Event; 
  index: number; 
  onDelete: (id: number) => void; 
}) {
  return (
    <tr className="border-b border-gray-50 hover:bg-rose-50/40 transition-colors">
      {/* Kolom No */}
      <td className="px-4 py-3.5 text-sm text-gray-300 w-10">{index + 1}</td>

      {/* Kolom Nama Event (Menampilkan 'title' sesuai skema database) */}
      <td className="px-4 py-3.5 text-sm font-semibold text-[#1a0a10]">
        {item.title}
      </td>

      {/* Kolom Kategori */}
      <td className="px-4 py-3.5">
        <span className="text-xs font-medium bg-rose-50 text-[#7B1D3F] px-2.5 py-1 rounded-full">
          {item.category?.nama || "Tanpa Kategori"}
        </span>
      </td>

      {/* Kolom Tanggal (Menampilkan 'dateEvent' dengan format Indonesia) */}
      <td className="px-4 py-3.5 text-sm text-gray-500">
        {new Date(item.dateEvent).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </td>

      {/* Kolom Aksi */}
      <td className="px-4 py-3.5">
        <div className="flex gap-2">
          <Link
            to={`/dashboard/event/edit/${item.id}`}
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
export default function EventIndex() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const TABLE_HEADERS = ["No", "Nama Event", "Kategori", "Tanggal", "Aksi"];

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllEvents();
      setEvents(data);
    } catch (err) {
      setError("Gagal memuat data event.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus event ini?")) return;
    try {
      await deleteEvent(id);
      setEvents((prev) => prev.filter((e) => e.id !== id));
    } catch {
      alert("Gagal menghapus event.");
    }
  };

  return (
    /* Menggunakan penataan penuh w-full p-8 milik Kode CSS */
    <div className="p-8 w-full">

      {/* HEADER (Gaya Visual Kode CSS dengan Skema Warna #ECE5DB) */}
      <div className="flex justify-between items-start mb-7">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-0.5 bg-[#ECE5DB] rounded-full inline-block" />
            <span className="text-[10px] font-semibold text-[#ECE5DB] tracking-widest uppercase">
              Manajemen
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#ECE5DB] tracking-tight">Event</h1>
          <p className="text-sm text-gray-400 mt-1">Kelola semua event Invofest</p>
        </div>

        <Link
          to="/dashboard/event/create"
          className="flex items-center gap-1.5 bg-[#7B1D3F] hover:bg-[#9e2550] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <span className="text-base leading-none">+</span>
          Tambah Event
        </Link>
      </div>

      {/* TABLE CARD (Gaya Desain Kode CSS) */}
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
            {/* State Loading */}
            {loading && (
              <tr>
                <td colSpan={TABLE_HEADERS.length} className="text-center py-14 text-gray-400 text-sm">
                  Memuat data...
                </td>
              </tr>
            )}

            {/* State Error */}
            {!loading && error && (
              <tr>
                <td colSpan={TABLE_HEADERS.length} className="text-center py-14 text-red-400 text-sm">
                  {error}
                </td>
              </tr>
            )}

            {/* State Kosong (Empty State Modifikasi Minimalis) */}
            {!loading && !error && events.length === 0 && (
              <tr>
                <td colSpan={TABLE_HEADERS.length}>
                  <div className="flex flex-col items-center justify-center py-14 gap-2">
                    <span className="text-3xl">📅</span>
                    <p className="text-sm text-gray-400 font-medium">Belum ada data event</p>
                  </div>
                </td>
              </tr>
            )}

            {/* State Render List Data */}
            {!loading && !error && events.map((item, index) => (
              <EventRow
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
          <span className="text-xs text-gray-300">Menampilkan {events.length} event</span>
        </div>
      </div>
    </div>
  );
}