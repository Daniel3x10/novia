import * as motion from "motion/react-client"

type MainTitleProps  = {
    title: string
}

export default function MainTitle({title}: MainTitleProps) {
return (
    <motion.h1 
  initial={{ opacity: 0, y: -20 }}
  animate={{ 
    opacity: 1, 
    y: 0,
    textShadow: [
      "0px 0px 4px #8df0cc",
      "0px 0px 20px #8df0cc",
      "0px 0px 4px #8df0cc"
    ]
  }}
  transition={{ 
    duration: 2, 
    textShadow: { duration: 1, repeat: Infinity, ease: "easeInOut" } 
  }}
  className="text-6xl uppercase font-extrabold text-[#d0d8ce] drop-shadow-lg py-8 font-vibes"
>
 {title}
</motion.h1>
)
}