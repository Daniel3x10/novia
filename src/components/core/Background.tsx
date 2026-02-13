export const Background = () => {
    return (
      <div className="fixed inset-0 z-0 bg-[#030303] overflow-hidden">
        {/* 1. Orbe Principal (Violeta/Rosa) */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] 
                        bg-purple-600/30 blur-[130px] rounded-full 
                        animate-blob filter mix-blend-screen opacity-70"></div>
  
        {/* 2. Orbe Secundario (Cian/Azul) */}
        <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] 
                        bg-cyan-500/20 blur-[120px] rounded-full 
                        animate-blob animation-delay-2000 filter mix-blend-multiply opacity-50"></div>
  
        {/* 3. Orbe Inferior (Rosa/Fucsia) */}
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] 
                        bg-pink-500/20 blur-[140px] rounded-full 
                        animate-blob animation-delay-4000 filter mix-blend-screen opacity-60"></div>
  
        {/* 4. Orbe de Acento (Ámbar/Naranja) */}
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] 
                        bg-amber-500/10 blur-[100px] rounded-full 
                        animate-pulse opacity-40"></div>
  
        {/* Capa de Ruido/Textura (Efecto Grano) */}
        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
             style={{ backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")` }}>
        </div>
  
        {/* Patrón de puntos radial (Sutil) */}
        <div className="absolute inset-0 opacity-[0.1]" 
             style={{ 
               backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`, 
               backgroundSize: '40px 40px' 
             }}>
        </div>
  
        {/* Viñeta para centrar la atención */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
      </div>
    );
  };