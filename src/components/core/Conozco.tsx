import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, Music, Coffee, Moon } from "lucide-react";

export function Conozco() {
  const [esBlanco, setEsBlanco] = useState(false);

  // Efecto para el parpadeo del título (Cada 2s cambia a blanco, regresa en 0.5s)
  useEffect(() => {
    const intervalo = setInterval(() => {
      setEsBlanco(true);
      setTimeout(() => setEsBlanco(false), 500);
    }, 2000);

    return () => clearInterval(intervalo);
  }, []);

  const datos = [
    {
      titulo: "Su café favorito",
      detalle: "Capuchino con mucha espuma y poca azúcar.",
      icon: <Coffee className="text-amber-700 dark:text-amber-400" />,
      prioridad: 1, // Color Rosado/Rojizo sutil
    },
    {
      titulo: "Canción favorita",
      detalle: "Esa que pone siempre cuando está feliz.",
      icon: <Music className="text-purple-700 dark:text-purple-400" />,
      prioridad: 2, // Color Azulado sutil
    },
    {
      titulo: "Dato Curioso",
      detalle: "Arruga la nariz cuando se ríe de verdad.",
      icon: <Star className="text-yellow-600 dark:text-yellow-400" />,
      prioridad: 3, // Color Verdoso sutil
    },
    {
      titulo: "Su mayor sueño",
      detalle: "Viajar por todo el mundo y conocer el mar de noche.",
      icon: <Moon className="text-blue-700 dark:text-blue-400" />,
      prioridad: 1, // Color Rosado/Rojizo sutil
    },
  ];

  // Función para obtener el color de fondo según la prioridad
  const getBgColor = (prioridad: number) => {
    switch (prioridad) {
      case 1:
        return "bg-rose-100 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/50";
      case 2:
        return "bg-blue-100 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900/50";
      case 3:
        return "bg-emerald-100 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50";
      default:
        return "bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800";
    }
  };

  return (
    <section className="mt-12 w-full mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <Badge variant="outline" className="mb-4 border-pink-400 text-pink-500 uppercase tracking-widest px-4 py-1">
          Lo que sé de ti
        </Badge>
        
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          <span className={`transition-colors duration-500 ${esBlanco ? "text-white" : "text-gray-900 dark:text-gray-100"}`}>
            Cosas que hacen que seas
          </span>
          <span className="text-pink-500 ml-3 font-extrabold">Tú</span>
        </h2>
        
        <p className="text-muted-foreground mt-4 text-lg">
          Porque cada detalle cuenta y yo los guardo todos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {datos.map((dato, index) => (
          <Card 
            key={index} 
            className={`group overflow-hidden border transition-all duration-300 hover:shadow-xl hover:-translate-y-1
              ${index === 0 || index === 3 ? "md:col-span-2" : "md:col-span-1"}
              ${getBgColor(dato.prioridad)}`}
          >
            <CardContent className="p-8 flex flex-col h-full justify-between min-h-[220px]">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-white/60 dark:bg-black/20 shadow-sm group-hover:scale-110 transition-transform">
                  {dato.icon}
                </div>
                <Heart 
                  className={`w-5 h-5 transition-all duration-500 ${
                    dato.prioridad === 1 
                      ? "fill-rose-500 text-rose-500 opacity-100" 
                      : "text-zinc-400 opacity-40 group-hover:opacity-100 group-hover:fill-pink-400"
                  }`} 
                />
              </div>
              
              <div className="mt-6">
                <h3 className="font-bold text-xl mb-2 text-zinc-900 dark:text-zinc-100">
                  {dato.titulo}
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                  {dato.detalle}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}