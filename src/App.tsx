import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "@/components/core/NavBar";
import { Background } from "@/components/core/Background";
import { Home } from "@/components/core/Home";
import { Cupones } from "@/components/core/Cupones";
import { Conozco } from "@/components/core/Conozco";
import MusicaSection from "@/components/core/Musica"; // Asumiendo que así se llama tu sección de música

// Componente temporal para Momentos (puedes moverlo a su propio archivo después)
const Momentos = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in duration-700">
    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
      Nuestros <span className="text-rose-500">Momentos</span>
    </h1>
    <p className="text-white/60 text-lg max-w-md">
      📽️ Aquí irán nuestros hitos más importantes. Estamos construyendo recuerdos...
    </p>
  </div>
);

function App() {
  return (
    // overflow-x-hidden es vital para evitar scroll horizontal por animaciones
    <div className="relative min-h-screen w-full flex flex-col bg-[#050505] overflow-x-hidden font-sans selection:bg-rose-500/30">
      
      {/* 1. Capas de Fondo (Fijas) */}
      <Background />
      
      {/* 2. Navegación (Siempre arriba) */}
      <NavBar />

      {/* 3. Contenido Principal */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col items-center pt-28 pb-20">
        <Routes>
          {/* Ruta Principal */}
          <Route path="/" element={<Home />} />

          {/* Rutas de Secciones */}
          <Route path="/momentos" element={<Momentos />} />
          <Route path="/conozco" element={<Conozco />} />
          <Route path="/cupones" element={<Cupones />} />
          
          {/* Si tienes la sección de música en una ruta específica */}
          <Route path="/musica" element={<MusicaSection />} />

          {/* Redirección automática si la URL no existe */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* 4. Footer Decorativo */}
      <footer className="relative z-10 mt-auto py-12 flex flex-col items-center gap-4">
        <div className="h-px w-20 bg-linear-to-r from-transparent via-rose-500 to-transparent opacity-50" />
        <p className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-white/40 font-light text-center px-4">
          Hecho con ❤️ para la mujer más especial del mundo
        </p>
      </footer>
    </div>
  );
}

export default App;