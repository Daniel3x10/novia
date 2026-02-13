import { Card, CardTitle, CardDescription, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import FooterMusicSection from "../shared/FooterContent";

export default function MusicaSection() {

    const canciones = [
        {
            id: "49-zy-63biM",
            titulo: "Fuera del mercado",
            desc: "La primera canción que pensé en cantarte cuando supe que te amaba.",
            color: "bg-amber-600",
            footer: "Porque te amo demasiado"
        },
        {
            id: "JxxUmYLWnig",
            titulo: "La correcta",
            desc: "Te la dediqué para estar contigo, nuestro primer día como enamorados.",
            color: "bg-rose-500",
            footer: "Te cuento que me encuentro enamorado, y siento que esta vez es la correcta."
        },
        {
            id: "eopPKANmKyg",
            titulo: "Enséñame a bailar",
            desc: "Es de las pocas canciones de bad bunny que te gusta, y entiendo porqué, te amo.",
            color: "bg-emerald-600",
            footer: "Enseñame a bailar mami yo no sé."
        },
        {
            id: "Iq-YwZI6Mb4",
            titulo: "Niña bonita",
            desc: "Esta canción es tierna y bonita, y no te la he cantado pero lo haré.",
            color: "bg-blue-600",
            footer: "Niña bonita, sonrisa princesa."
        }
    ];

    return (
        <>
        <div className="text-center space-y-2 my-8">
          <h2 className="text-3xl font-light tracking-tight text-white">Música que me recuerda a ti</h2>
          <div className="h-1 w-20 bg-pink-500 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-8 p-4">
            {canciones.map((cancion) => (
                <Card 
                    key={cancion.id} 
                    className={`${cancion.color} border-4 border-white/20 shadow-xl hover:scale-[1.02] transition-transform duration-300 flex flex-col`}
                >
                    <CardHeader className="text-white">
                        <CardTitle className="text-center text-2xl font-bold">{cancion.titulo}</CardTitle>
                        <CardDescription className="text-white/80 text-center italic">
                            "{cancion.desc}"
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grow">
                        <div className="relative aspect-video w-full overflow-hidden rounded-xl shadow-inner bg-black">
                            <iframe 
                                src={`https://www.youtube.com/embed/${cancion.id}?modestbranding=1&rel=0`} 
                                title={cancion.titulo}
                                className="absolute top-0 left-0 w-full h-full border-0"
                                allowFullScreen
                            />
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-center pb-6 text-white">
                        <FooterMusicSection text={cancion.footer} />
                    </CardFooter>
                </Card>
            ))}
        </div>
        </>
        
    );
}