import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Heart, Sparkles } from 'lucide-react';

export default function ReasonsCarousel() {
  const reasons = [
    "Tu sonrisa ilumina mis días",
    "Haces que todo sea mejor",
    "Me entiendes como nadie más",
    "Tu risa es mi sonido favorito",
    "Eres mi persona favorita",
    "Me haces querer ser mejor",
    "Contigo el tiempo vuela",
    "Eres mi hogar"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % reasons.length);
        setIsAnimating(false);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, [reasons.length]);

  return (
    <div className="flex items-center justify-center  w-full p-4 overflow-hidden mb-4 mt-4">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .fade-enter { animation: fadeIn 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        .fade-exit { animation: fadeOut 0.5s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px) scale(0.95); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        @keyframes fadeOut {
          from { opacity: 1; transform: translateY(0); filter: blur(0); }
          to { opacity: 0; transform: translateY(-10px); filter: blur(10px); }
        }
      `}</style>

      <div className="relative w-full max-w-lg">
        {/* Luces de fondo (Glow Effects) */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-rose-600/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px] animate-pulse" />

        {/* Círculos Orbitantes Decorativos */}
        <div className="absolute inset-0 flex items-center justify-center -z-0">
          <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full border border-white/10 animate-[spin_20s_linear_infinite]" />
          <div className="absolute w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full border border-rose-500/20 animate-[spin_15s_linear_infinite_reverse]" />
        </div>

        {/* Card Principal */}
        <Card className="relative z-10 bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl p-8 md:p-12 overflow-hidden">
          {/* Adorno superior */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Heart 
                className="text-rose-500 fill-rose-500 animate-pulse" 
                size={40} 
              />
              <Sparkles className="absolute -top-2 -right-6 text-amber-400 animate-bounce" size={20} />
            </div>
          </div>

          <div className="text-center space-y-8">
            <h2 className="text-white/50 uppercase tracking-[0.3em] text-xs font-semibold">
              Razón Especial
            </h2>

            <div className="min-h-[100px] flex items-center justify-center">
              <p className={`text-2xl md:text-3xl text-white font-medium leading-tight tracking-tight ${
                isAnimating ? 'fade-exit' : 'fade-enter'
              }`}>
                {reasons[currentIndex]}
              </p>
            </div>

            {/* Indicadores de progreso */}
            <div className="flex gap-2 justify-center items-center pt-4">
              {reasons.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`transition-all duration-500 rounded-full ${
                    index === currentIndex 
                    ? 'w-10 h-1.5 bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.6)]' 
                    : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <p className="text-white/30 text-[10px] uppercase tracking-widest pt-4">
              {currentIndex + 1} de {reasons.length} momentos
            </p>
          </div>
        </Card>

        {/* Corazones flotantes aleatorios alrededor */}
        <Heart className="absolute -top-10 right-10 text-rose-500/20 animate-float" size={24} />
        <Heart className="absolute bottom-20 -left-10 text-purple-500/20 animate-float [animation-delay:2s]" size={32} />
      </div>
    </div>
  );
}