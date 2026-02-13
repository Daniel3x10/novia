"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay" //
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { RUTA_IMG } from "@/constants";

export function MainCarousel({ className }: { className?: string }) {
  const PATH_IMG = ['P1.jpeg', 'P2.jpeg', 'P3.jpeg', 'P4.jpeg', 'P5.jpeg', 'P6.jpeg', 'P7.jpeg']

  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false })
  )

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {/* Duplicamos el array o simplemente lo mapeamos */}
          {PATH_IMG.map((img, index) => (
            <CarouselItem key={index} className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="bg-transparent border-none shadow-none group">
                  <CardContent className="p-0">
                    <figure className="relative overflow-hidden rounded-3xl border border-white/10">
                      <img 
                        src={`${RUTA_IMG}${img}`} 
                        alt={`Foto ${index + 1}`} 
                        className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-110 shadow-2xl" 
                      />
                      {/* Overlay elegante que aparece al hacer hover */}
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                         <figcaption className="font-mono text-[#8df0cc] tracking-tighter text-xs uppercase">
                            Momento #{index + 1}
                         </figcaption>
                      </div>
                    </figure>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}