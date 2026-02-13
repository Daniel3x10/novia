import { Music, Dot } from "lucide-react";

const TripleDot = () => (
  // "hidden sm:flex" oculta los puntos en pantallas muy pequeñas para dar prioridad al texto
  <div className="hidden xs:flex items-center -space-x-1.5 shrink-0"> 
    <Dot size={18} className="opacity-60" />
    <Dot size={18} className="opacity-80" />
    <Dot size={18} className="opacity-100" />
  </div>
);

interface FooterMusicSectionProps {
  text?: string;
}

const FooterMusicSection = ({ text = "Porque te amo demasiado" }: FooterMusicSectionProps) => {
  return (
    <div className="flex items-center justify-center gap-2 w-full max-w-full px-2 py-1 overflow-hidden">
      {/* shrink-0 evita que el icono se aplaste si el texto es largo */}
      <Music className="w-4 h-4 shrink-0 animate-pulse text-white" />
      
      <TripleDot />
      
      {/* truncate: corta el texto con "..." si es demasiado largo
          text-xs md:text-sm: tamaños más contenidos para evitar desbordes
      */}
      <span className="font-medium text-xs md:text-sm text-white truncate px-1 max-w-[150px] sm:max-w-none">
        {text}
      </span>
      
      <TripleDot />
      
      <Music className="w-4 h-4 shrink-0 animate-pulse text-white" />
    </div>
  );
};

export default FooterMusicSection;