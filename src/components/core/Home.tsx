import { useNavigate } from "react-router-dom";
import { inicio_relacion } from "@/constants"; // Verifica que la ruta sea correcta
import { Hero } from "@/components/core/Hero";
import { MainCarousel } from "@/components/shared/MainCarousel";
import { LoveAction } from "@/components/core/LoveAction";
import { CardSegmented } from "@/components/shared/CardSegmented";
import { useEffect } from "react";
import { dispararConfeti } from "@/components/shared/confetti";
import MusicaSection from "@/components/core/Musica";
import ReasonsCarousel from "@/components/core/Razones"

export function Home() {
  const navigate = useNavigate();
  
  const diasTranscurridos = Math.floor(
    (new Date().getTime() - inicio_relacion.getTime()) / (1000 * 60 * 60 * 24)
  );

  // El confeti se dispara al montar el componente
  useEffect(() => {
    dispararConfeti();
  }, []);

  return (
    <>
      <Hero />

      {/* Sección central: Carrusel y Acción */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center">
        <div className="lg:col-span-8 p-2 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden">
          <MainCarousel />
        </div>
        <LoveAction dias={diasTranscurridos} />
      </section>

      {/* Sección de Exploración */}
      <section className="w-full space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-light tracking-tight text-white">Explora nuestro viaje</h2>
          <div className="h-1 w-20 bg-pink-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <CardSegmented 
            actionButton={() => navigate("/momentos")} 
            titleCard="Momentos" 
            description="Nuestros hitos más importantes."
            titleButton="Ver recuerdos"
          />
          <CardSegmented 
            actionButton={() => navigate("/conozco")} 
            titleCard="¿Te conozco?" 
            description="Lo que he guardado en mi corazón."
            titleButton="Descubrir"
          />
          <CardSegmented 
            actionButton={() => navigate("/cupones")} 
            titleCard="Vales de amor" 
            description="Cupones mágicos para ti."
            titleButton="Canjear vales"
          />
        </div>
      </section>

      {/* Sección de Música */}
      <section className="w-full">
        <MusicaSection />
      </section>

      <section className="w-full">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-light tracking-tight text-white">Razones por las que te amo</h2>
          <div className="h-1 w-20 bg-pink-500 mx-auto rounded-full"></div>
        </div>
        <ReasonsCarousel/>
      </section>
    </>
  );
}