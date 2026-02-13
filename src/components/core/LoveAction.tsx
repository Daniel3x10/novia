import { Heart, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { dispararConfeti } from "../shared/confetti";
import ContadorDias from "../shared/DaysTogether";

interface LoveActionProps { 
  dias: number 
}

export const LoveAction = ({ dias }: LoveActionProps) => {
  return (
    <div className="lg:col-span-4 flex flex-col items-center justify-center relative py-10">
      
      {/* Resplandor de fondo para dar profundidad */}
      <div className="absolute w-64 h-64 bg-rose-500/20 blur-[100px] -z-10 animate-pulse" />

      <div className="relative group">
        {/* Borde Animado con Gradiente Cónico (Efecto RGB elegante) */}
        <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 rounded-full opacity-40 group-hover:opacity-100 blur-md transition duration-1000 group-hover:duration-200 animate-gradient-x"></div>
        
        <Button 
          variant="ghost" 
          className="relative bg-zinc-950/90 hover:bg-zinc-900/50 text-white rounded-full px-12 py-10 h-auto transition-all duration-500 border border-white/10 backdrop-blur-xl flex flex-col items-center gap-3 shadow-2xl"
          onClick={dispararConfeti}
        >
          {/* Decoración de estrellitas que solo aparecen en hover */}
          <Sparkles className="absolute top-4 right-8 w-4 h-4 text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-[0.4em] text-rose-200/60 font-medium mb-1">Presiona aquí</span>
            <span className="text-3xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
              TE AMO
            </span>
          </div>

          <div className="relative">
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.8)] group-hover:scale-125 transition-transform duration-500 ease-out" />
            {/* Pequeño anillo alrededor del corazón */}
            <div className="absolute inset-0 border border-rose-500/50 rounded-full animate-ping opacity-20"></div>
          </div>
        </Button>
      </div>

      {/* Sección del Contador: Más integrada y limpia */}
      <div className="mt-12 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-md shadow-inner">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </div>
          
          <div className="text-sm font-light text-white/80 tracking-widest uppercase flex items-center gap-2">
            <span>Llevamos</span>
            <span className="text-rose-400 font-bold scale-110">
              <ContadorDias objetivo={dias} />
            </span>
            <span>juntos</span>
          </div>
        </div>
        
        {/* Una línea sutil que baja */}
        <div className="w-px h-10 bg-linear-to-b from-rose-500/50 to-transparent opacity-30 mt-2"></div>
      </div>
    </div>
  );
};