import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export default function DashboardLayout() {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    alert("Logout berhasil!");
    navigate("/");
  };

  return (
    <div className="flex w-full h-screen bg-gradient-to-br from-[#265F56] to-[#1a3d3d] text-white">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#ECE5DB] text-[#265F56] font-bold flex flex-col shadow-lg">
        
        {/* LOGO */}
        <div className="h-16 flex items-center justify-center border-b border-white/20">
          <h2 className="text-2xl font-black tracking-wide text-[#C73F3F]">
            JustPlay!
          </h2>
        </div>

        {/* MENU */}
        <nav className="flex flex-col gap-2 p-4 text-lg">
          <Link
            to="/dashboard"
            className="text-lg px-4 py-2 rounded-lg hover:bg-[#C73F3F] hover:text-[#ECE5DB] transition"
          >
            Dashboard
          </Link>

          <Link
            to="/dashboard/kategori"
            className="text-lg px-4 py-2 rounded-lg hover:bg-[#C73F3F] hover:text-[#ECE5DB] transition"
          >
            Event Category
          </Link>

          <Link
            to="/dashboard/event"
            className="text-lg px-4 py-2 rounded-lg hover:bg-[#C73F3F] hover:text-[#ECE5DB] transition"
          >
            Event
          </Link>

          <Link
            to="/dashboard/pembicara"
            className="text-lg px-4 py-2 rounded-lg hover:bg-[#C73F3F] hover:text-[#ECE5DB] transition"
          >
            Pembicara
          </Link>

          <Link
            to="/dashboard/biodata"
            className="text-lg px-4 py-2 rounded-lg hover:bg-[#C73F3F] hover:text-[#ECE5DB] transition"
          >
            Biodata
          </Link>
        </nav>

        {/* AREA MASKOT / GAMBAR (Mengisi ruang kosong ke bawah) */}
        <div className="flex-1 flex items-end justify-center p-4 group">
          <img
            src="/broror.png" 
            alt="This Bro"
            className="w-auto h-auto max-h-[140px] object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* LOGOUT */}
        <div className="p-4 text-[#ECE5DB]">
          <button
            onClick={handleLogout}
            className="w-full bg-[#A52A2A] hover:bg-[#8B1E1E] hover:text-[#ECE5DB] py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>

      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
}