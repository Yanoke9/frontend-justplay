import React from "react";
import { Home, Info, Users, HelpCircle } from "lucide-react";
import { NavLink } from "react-router-dom";

export const Header: React.FC = () => {
  // Menggunakan Tea (#245E55) untuk menu aktif
  const activeStyle = "text-[#245E55] font-bold"; 
  
  // Menggunakan Muted Black (#1D1D1B) dengan opacity untuk default, dan Tea untuk hover
  const defaultStyle = "text-[#ECE5DB] opacity-80 hover:opacity-100 hover:text-[#245E55]";

  const menuItems = [
    { label: "Beranda",     href: "/",             icon: <Home size={18} /> },
    { label: "League", href: "/League", icon: <Info size={18} /> },
    { label: "Concert",     href: "/Concert",     icon: <Users size={18} /> },
    { label: "Party",    href: "/JustPlay",    icon: <HelpCircle size={18} /> },
    { label: "Login",       href: "/Login",       icon: <HelpCircle size={18} /> },
  ];

  return (
    // Mengubah background header menjadi Seashell (#EAE4DA) dan text default ke Muted Black (#1D1D1B)
    <header className="sticky top-0 z-50 bg-[#262626] border-b border-black shadow-sm px-6 py-2">
      <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
        <div className="logo">
          <img 
            src=".\public\jplogo.png" 
            alt="logo" 
            className="h-16" 
          />
        </div>
        <nav className="flex gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => 
                `flex items-center gap-2 px-4 py-2 font-medium transition-all duration-200 ${
                  isActive ? activeStyle : defaultStyle
                }`
              }
            >
              {item.icon && <span className="w-5 h-5 flex items-center justify-center">{item.icon}</span>}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;