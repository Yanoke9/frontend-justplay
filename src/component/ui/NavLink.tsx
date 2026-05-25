import React from "react";

interface NavLinkProps {
  label: string;
  href: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
}

export const NavLink: React.FC<NavLinkProps> = ({
  label,
  href,
  icon,
  isActive = false,
  onClick,
}) => {
  // Palet Warna:
  // Active: Tea (#245E55)
  // Default: Seashell (#EAE4DA)
  // Background/Hover: Muted Black (#1D1D1B)
  
  const activeStyle = "text-[#245E55] border-b-2 border-[#245E55]";
  const defaultStyle = "text-[#EAE4DA] hover:text-[#245E55] transition-colors duration-300";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector(href === "#" ? "body" : href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    if (onClick) onClick();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`flex items-center gap-2 px-4 py-2 font-bold uppercase tracking-widest text-sm transition-all duration-300 ${
        isActive ? activeStyle : defaultStyle
      }`}
    >
      {icon && <span className="w-5 h-5">{icon}</span>}
      <span>{label}</span>
    </a>
  );
};