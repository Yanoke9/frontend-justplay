import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

// Menggunakan URL cadangan jika env tidak terbaca
const API_URL = import.meta.env.VITE_API_URL || "https://backend-justplay.vercel.app";

const schema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  role: z.string().min(3, "Pekerjaan minimal 3 karakter"), // disesuaikan ke 'role' sesuai schema backend
  email: z.string().email("Email tidak valid"),
  photo: z.string().nullable().optional(),
  bio: z.string().min(5, "Bio minimal 5 karakter"),
  status: z.string().min(1, "Status wajib dipilih"),
});

type FormData = z.infer<typeof schema>;

export default function PembicaraEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [localError, setLocalError] = useState<string | null>(null);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    // Validasi awal: Jika ID di URL tidak ada, langsung tendang balik ke halaman utama
    if (!id) {
      setLocalError("ID Pembicara tidak valid atau tidak ditemukan di URL.");
      setLoading(false);
      return;
    }

    const loadSpeaker = async () => {
      try {
        setLoading(true);
        setLocalError(null);
        
        // Menyesuaikan endpoint ke /speakers seperti komponen index sebelumnya
        const response = await axios.get(`${API_URL}/speakers/${id}`);
        
        // Pengaman ekstra: periksa apakah response.data dibungkus oleh objek .data lagi
        const serverData = response.data;
        const finalData = serverData?.data ? serverData.data : serverData;

        if (!finalData) {
          throw new Error("Data pembicara kosong atau tidak dikenali oleh sistem.");
        }

        // Set value dengan fallback string kosong agar tidak crash jika field bernilai null di DB
        setValue("name", finalData.name || "", { shouldValidate: true });
        setValue("role", finalData.role || finalData.job || "", { shouldValidate: true });
        setValue("email", finalData.email || "", { shouldValidate: true });
        setValue("photo", finalData.photo || "", { shouldValidate: true });
        setValue("bio", finalData.bio || "", { shouldValidate: true });
        setValue("status", finalData.status || "", { shouldValidate: true });

      } catch (error: any) {
        console.error("Detail Error saat memuat pembicara:", error);
        setLocalError(error.response?.data?.message || error.message || "Gagal memuat data dari server.");
      } finally {
        setLoading(false);
      }
    };

    loadSpeaker();
  }, [id, setValue]);

  const onSubmit = async (data: FormData) => {
    try {
      await axios.put(`${API_URL}/speakers/${id}`, data);
      alert("Data pembicara berhasil diperbarui!");
      navigate("/dashboard/pembicara");
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.message || "Gagal memperbarui pembicara.");
    }
  };

  // 1. TAMPILAN JIKA TERJADI ERROR (Mencegah Layar Blank)
  if (localError) {
    return (
      <div className="max-w-xl mx-auto mt-10 p-6 border border-red-200 rounded-xl bg-red-50 text-center">
        <h2 className="text-red-700 font-bold text-lg mb-2">Terjadi Kesalahan Sistem</h2>
        <p className="text-red-600 text-sm mb-4">{localError}</p>
        <Link to="/dashboard/pembicara" className="text-xs font-semibold bg-gray-800 text-white px-4 py-2 rounded shadow hover:bg-gray-700 transition">
          Kembali ke Manajemen Pembicara
        </Link>
      </div>
    );
  }

  // 2. TAMPILAN LOADING
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[400px] gap-2">
        <div className="w-8 h-8 border-4 border-[#7B1D3F] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-sm">Menghubungi server backend...</p>
      </div>
    );
  }

  // 3. TAMPILAN UTAMA FORM
  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border border-gray-100 rounded-xl shadow-sm bg-white">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-4 h-0.5 bg-[#7B1D3F] rounded-full inline-block" />
        <span className="text-[10px] font-semibold text-[#7B1D3F] tracking-widest uppercase">
          Manajemen
        </span>
      </div>
      <h1 className="text-2xl font-bold mb-6 text-[#1a0a10]">Edit Pembicara</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <label className="text-xs font-bold text-gray-500 block mb-1">Nama</label>
          <input {...register("name")} className="border border-gray-200 p-2 text-sm text-[#265F56] rounded w-full focus:outline-[#7B1D3F]" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 block mb-1">Pekerjaan</label>
          <input {...register("role")} className="border border-gray-200 p-2 text-sm text-[#265F56] rounded w-full focus:outline-[#7B1D3F]" />
          {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>}
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 block mb-1">Email</label>
          <input {...register("email")} type="email" className="border border-gray-200 p-2 text-sm text-[#265F56] rounded w-full focus:outline-[#7B1D3F]" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 block mb-1">URL Foto (Opsional)</label>
          <input {...register("photo")} className="border border-gray-200 p-2 text-sm text-[#265F56] rounded w-full focus:outline-[#7B1D3F]" />
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 block mb-1">Bio / Biodata</label>
          <textarea {...register("bio")} className="border border-gray-200 p-2 text-sm text-[#265F56] rounded w-full h-24 focus:outline-[#7B1D3F]" />
          {errors.bio && <p className="text-red-500 text-xs mt-1">{errors.bio.message}</p>}
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 block mb-1">Status</label>
          <select {...register("status")} className="border border-gray-200 p-2 text-sm text-[#265F56] rounded w-full bg-white focus:outline-[#7B1D3F]">
            <option value="">Pilih Status</option>
            <option value="active">Aktif</option>
            <option value="inactive">Nonaktif</option>
          </select>
          {errors.status && <p className="text-red-500 text-xs mt-1">{errors.status.message}</p>}
        </div>

        <div className="flex gap-2 justify-end mt-4">
          <Link to="/dashboard/pembicara" className="text-xs font-semibold px-4 py-2 rounded-md border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
            Batal
          </Link>
          <button type="submit" className="text-xs font-semibold bg-[#7B1D3F] hover:bg-[#9e2550] text-white px-4 py-2 rounded-md transition-colors cursor-pointer">
            Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  );
}