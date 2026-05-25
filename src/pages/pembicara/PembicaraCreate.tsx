import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

// ===== PERBAIKAN 1: Gunakan domain "-six" dan rute yang aktif di Vercel yaitu "/speakers"
const BASE_URL = "https://backend-justplay.vercel.app/pembicara";

type PembicaraPayload = {
  name: string;
  role: string;
  email: string;
  image?: string; // ← PERBAIKAN 2: Gunakan 'image' agar sesuai dengan struktur database Vercel kamu
  bio: string;
  status: string;
};

const createPembicara = async (data: PembicaraPayload) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal menyimpan pembicara");
  return res.json();
};

const schema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  role: z.string().min(3, "Role minimal 3 karakter"),
  email: z.string().email("Email tidak valid"),
  image: z.string().optional(), // ← Sesuaikan validasi Zod menggunakan 'image'
  bio: z.string().min(5, "Bio minimal 5 karakter"),
  status: z.string().min(1, "Status wajib dipilih"),
});

type FormData = z.infer<typeof schema>;

export default function PembicaraCreate() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      // Mapping data agar properti image terkirim dengan benar ke backend
      await createPembicara({
        name: data.name,
        role: data.role,
        email: data.email,
        image: data.image || "", 
        bio: data.bio,
        status: data.status,
      });

      alert("Pembicara berhasil ditambahkan!");
      reset();
      navigate("/dashboard/pembicara"); // Otomatis kembali ke halaman tabel setelah sukses
    } catch (error) {
      alert("Gagal menyimpan pembicara. Cek koneksi ke server.");
      console.error(error);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border rounded-xl shadow bg-[#ECE5DB]">
      <h1 className="text-2xl font-bold mb-4 text-[#262626]">Tambah Pembicara</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <input {...register("name")} placeholder="Nama" className="w-full border p-3 rounded-lg text-sm text-[#265F56]" />
          {errors.name && <p className="text-[#C73F3F] text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <input {...register("role")} placeholder="Role / Pekerjaan (Contoh: Web Developer)" className="w-full border p-3 rounded-lg text-sm text-[#265F56]" />
          {errors.role && <p className="text-[#C73F3F] text-xs mt-1">{errors.role.message}</p>}
        </div>

        <div>
          <input {...register("email")} placeholder="Email" className="w-full border p-3 rounded-lg text-sm text-[#265F56]" />
          {errors.email && <p className="text-[#C73F3F] text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <input {...register("image")} placeholder="URL Foto (opsional)" className="w-full border p-3 rounded-lg text-sm text-[#265F56]" />
        </div>

        <div>
          <textarea {...register("bio")} placeholder="Bio singkat pembicara" className="w-full border p-3 rounded-lg text-sm h-24 text-[#265F56]" />
          {errors.bio && <p className="text-[#C73F3F] text-xs mt-1">{errors.bio.message}</p>}
        </div>

        <div>
          <select {...register("status")} className="w-full border p-3 rounded-lg text-sm bg-[#ECE5DB] text-[#265F56]">
            <option value="">Pilih Status</option>
            <option value="active">Aktif</option>
            <option value="inactive">Nonaktif</option>
          </select>
          {errors.status && <p className="text-[#C73F3F] text-xs mt-1">{errors.status.message}</p>}
        </div>

        <button
          disabled={isSubmitting}
          className="bg-[#C73F3F] hover:bg-[#A4243D] text-white py-3 rounded-lg font-semibold transition disabled:opacity-50 mt-2"
        >
          {isSubmitting ? "Menyimpan..." : "Simpan Pembicara"}
        </button>
      </form>
    </div>
  );
}