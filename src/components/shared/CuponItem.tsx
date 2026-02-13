import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";
import { RUTA_CUPONES } from "@/constants";
import { AspectRatio } from "../ui/aspect-ratio";

interface CuponItemProps {
  title: string;
  description?: string;
  nameButtonAction: string;
  whatsappMessage: string;
  body: string;
  iconButton: React.ReactNode; // Cambiado de string a ReactNode para admitir Lucide
  iconCupon: string;
  footer?: string;
}

export function CuponItem({
  title,
  description,
  nameButtonAction,
  whatsappMessage,
  body,
  iconButton,
  iconCupon,
  footer
}: CuponItemProps) {

    const sendWhatsappMessage = () => {

        const TELEFONO = "51983075910"; 
        whatsappMessage = "QUIERO RECLAMAR UN CUPON MI AMOR: \n"+whatsappMessage
        const url = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(url, "_blank");
      };

  return (
    <Card className="relative overflow-visible border-none shadow-lg transition-all hover:shadow-xl w-full dark:bg-zinc-900 mx-4">
      {/* Efecto de Troquelado (Círculos laterales de cupón) */}
      <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 bg-dark-bg rounded-full z-20 border-r border-white/5 shadow-inner hidden md:block"></div>
      <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 bg-dark-bg rounded-full z-20 border-l border-white/5 shadow-inner hidden md:block"></div>
      
      {/* Línea punteada de corte (Solo visible en desktop entre info e imagen) */}
      <div className="absolute left-[60%] top-0 bottom-0 border-l border-dashed border-zinc-700/50 z-10 hidden md:block"></div>

      <div className="flex flex-col md:flex-row overflow-hidden rounded-xl">
        {/* Lado Izquierdo: Información */}
        <div className="flex flex-1 flex-col p-6 z-0">
          <CardHeader className="p-0 mb-4">
            <CardTitle className="text-2xl font-bold text-primary">{title}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground mt-1">
              {description}
            </CardDescription>
          </CardHeader>

          <CardContent className="p-0 mb-6 grow">
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {body}
            </p>
          </CardContent>

          <div className="mt-auto">
            <Button 
              onClick={sendWhatsappMessage} 
              className="w-full md:w-auto gap-2 font-semibold shadow-sm transition-transform active:scale-95 bg-pink-600 hover:bg-pink-500 text-white"
            >
              {/* Renderizado del Icono de Lucide */}
              <span className="w-5 h-5 flex items-center justify-center">
                {iconButton}
              </span>
              {nameButtonAction}
            </Button>
          </div>
        </div>

        {/* Lado Derecho: Imagen del Cupón */}
        <div className="w-full md:w-2/5 p-4 bg-zinc-50 dark:bg-zinc-800/50 flex items-center justify-center relative">
          <div className="w-full max-w-[200px] md:max-w-full">
            <AspectRatio ratio={1 / 1} className="overflow-hidden rounded-xl shadow-inner bg-white">
              <img
                src={`${RUTA_CUPONES}${iconCupon}`}
                alt={title}
                className="h-full w-full object-cover transition-transform hover:scale-110 duration-500"
              />
            </AspectRatio>
          </div>
          
          {/* Badge decorativo de "VÁLIDO" */}
          <div className="absolute top-2 right-2 bg-pink-500 text-[10px] text-white font-bold px-2 py-1 rounded-full uppercase tracking-widest shadow-lg">
            Love Pass
          </div>
        </div>
      </div>

      {footer && (
        <CardFooter className="bg-muted/50 py-3 px-6 text-xs text-muted-foreground italic border-t rounded-b-xl">
          {footer}
        </CardFooter>
      )}
    </Card>
  );
}