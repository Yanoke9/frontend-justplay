import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Input from "../component/ui/Input";

type FormData = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = z
  .object({
    username: z.string().min(2, "Nama squad/username minimal 2 karakter").max(100),
    email: z.string().email("Format email kamu salah, nih!"),
    password: z.string().min(8, "Biar aman, minimal harus 8 karakter ya"),
    confirmPassword: z.string().min(8, "Konfirmasi password minimal 8 karakter"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Wah, password yang kamu masukkan nggak cocok!",
    path: ["confirmPassword"],
  });

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Data Register:", data);
    alert("Squad Berhasil Terdaftar! Selamat bergabung di JustPlay!");
  };

  return (
    <div 
      className="flex flex-col gap-7 bg-[#0D0E12] text-[#F3F4F6] p-8 md:p-12 rounded-3xl border border-zinc-800 shadow-[0_10px_50px_rgba(0,0,0,0.6)] max-w-lg w-full mx-auto selection:bg-[#FF007F] selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* ── HEADER REGISTRASI ── */}
      <div className="flex flex-col gap-1">
        <span 
          className="flex items-center gap-1.5 text-[11px] font-black uppercase text-[#CCFF00] tracking-widest"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="inline-block w-5 h-1 bg-[#CCFF00] rounded-full animate-bounce" />
          Join The Arena
        </span>
        <h1 
          className="text-3xl font-black text-[#F3F4F6] tracking-tight leading-none uppercase mt-1"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          AMBIL SQUAD <span className="text-[#FF007F]">ID-MU!</span>
        </h1>
        <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
          Bikin akun JustPlay! punyamu dan bersiaplah masuk ke arena party, liga game masa kecil, dan konser megah paling anti-jaim!
        </p>
      </div>

      {/* ── FORM REGISTRASI ── */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        
        <Input
          label="Squad Username"
          name="username"
          register={register}
          error={errors.username?.message}
        />

        <Input
          label="Email Aktif"
          name="email"
          type="email"
          register={register}
          error={errors.email?.message}
        />

        {/* Password Layout responsif berjejer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Password"
            name="password"
            type="password"
            register={register}
            error={errors.password?.message}
          />
          <Input
            label="Ulangi Password"
            name="confirmPassword"
            type="password"
            register={register}
            error={errors.confirmPassword?.message}
          />
        </div>

        <p className="text-xs text-zinc-500 -mt-2 italic">
          * Amankan password-mu biar akun mainmu nggak dibajak temen! (Min. 8 karakter)
        </p>

        {/* Tombol CTA Neon Magenta */}
        <button
          type="submit"
          className="w-full bg-[#FF007F] text-white font-black text-base py-4 rounded-xl transition-all duration-300 tracking-wider uppercase shadow-[0_4px_20px_rgba(255,0,127,0.2)] hover:bg-[#CCFF00] hover:text-[#0D0E12] hover:shadow-[0_4px_25px_rgba(204,255,0,0.35)] active:scale-[0.98] mt-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          GABUNG SQUAD! →
        </button>
      </form>

      {/* ── FOOTER LINK SWITCH FORM ── */}
      <p className="text-sm text-center text-zinc-500 border-t border-zinc-800/80 pt-4">
        Sudah masuk jajaran squad?{" "}
        <Link 
          to="/login" 
          className="text-[#00F0FF] font-bold hover:text-[#FF007F] hover:underline transition-colors duration-200 ml-1"
        >
          Login di sini
        </Link>
      </p>
    </div>
  );
}