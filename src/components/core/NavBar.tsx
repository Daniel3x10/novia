import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import NavBarItem from "@/components/shared/NavBarItem";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Inicio", url: "/" },
    { name: "Cupones", url: "/cupones" },
    { name: "Lo que conozco de ti", url: "/conozco" },
    { name: "Escríbeme", url: "https://wa.me/51964814209" }, // Ejemplo externo
  ];

  return (
    <nav className="fixed top-0 z-100 w-full border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo o Icono Principal */}
        <div className="flex items-center gap-2">
          <Heart className="text-rose-500 fill-rose-500 w-5 h-5 animate-pulse" />
          <span className="text-white font-bold tracking-tighter">Para mi niña hermosa</span>
        </div>

        {/* Desktop Menu: Se oculta en móviles (hidden) */}
        <div className="hidden md:flex items-center gap-2">
          {menuItems.map((item) => (
            <NavBarItem key={item.name} {...item} />
          ))}
        </div>

        {/* Mobile Button: Solo visible en móviles (md:hidden) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`
        absolute top-16 left-0 w-full bg-black/90 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 ease-in-out md:hidden
        ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"}
      `}>
        <div className="flex flex-col p-4 gap-2">
          {menuItems.map((item) => (
            <NavBarItem 
              key={item.name} 
              {...item} 
              onClick={() => setIsOpen(false)} // Cierra el menú al hacer click
            />
          ))}
        </div>
      </div>
    </nav>
  );
}