import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen w-full overflow-hidden bg-gradient-to-br from-[#265F56] to-[#1a3d3d]">

      {/* Sisi Kiri */}
      <div className="hidden md:flex relative w-full h-full flex-col items-center justify-center overflow-hidden">

        {/* Radial gradient bg */}
        <div className="bg-[#265F56]" />

        {/* Dot grid */}
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:28px_28px]" />

        {/* Glow blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(200,50,90,0.25)_0%,transparent_70%)] blur-[40px]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-6 px-10 text-center">


          {/* Maskot */}
          <Link
            to="/"
            title="Kembali ke Beranda"
            className="group relative flex items-center justify-center"
          >
            <img
              src="./public/herologin.png"
              alt="Maskot JustPlay!"
              className="w-auto h-auto max-h-[100%] max-w-[85%] object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
            />
          </Link>

          {/* Heading */}
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight leading-tight">
              JustPLay! Dashboard
            </h1>
            <p className="text-[13px] text-white/40 mt-1.5">
              For Your Event Management Needs
            </p>
          </div>
        </div>
      </div>

      {/* Sisi Kanan */}
      <div className="flex items-center justify-center p-8 h-full overflow-y-auto bg-[#ECE5DB] relative">

        {/* Top accent bar — desktop only */}
        <div className="hidden md:block absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#265F56] to-[#c9395e]" />

        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="md:hidden flex flex-col items-center mb-8 gap-3">
            <Link to="/" className="flex flex-col items-center gap-2">
              <img
                src="https://www.invofest-harkatnegeri.com/assets/Maskot-Hero.png"
                alt="Maskot Invofest"
                className="h-20 object-contain"
              />
            </Link>
          </div>

          <Outlet />
        </div>
      </div>

    </div>
  );
}