"use client"

import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { useEffect } from "react"

interface ContadorProps {
  objetivo: number
}

export default function ContadorDias({ objetivo }: ContadorProps) {
  const count = useMotionValue(0)
  // Redondeamos el valor para que no muestre decimales durante la animación
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    const controls = animate(count, objetivo, {
      duration: 3, // Un poco más rápido para que sea dinámico
      ease: [0.16, 1, 0.3, 1], // Un "out-expo" suave
    })

    return () => controls.stop()
  }, [objetivo, count])

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-2xl">
      {/* El número con un ligero degradado y sombra de neón */}
      <motion.span className="font-black text-6xl md:text-7xl tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
        {rounded}
      </motion.span>
      
      {/* Texto descriptivo más elegante */}
      <div className="flex flex-col items-center gap-1 mt-2">
        <span className="uppercase tracking-[0.6em] text-rose-500 font-bold text-xs md:text-sm">
          Días
        </span>
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        <span className="uppercase tracking-[0.3em] text-white/40 font-light text-[10px] md:text-xs">
          Junto a ti
        </span>
      </div>
    </div>
  )
}