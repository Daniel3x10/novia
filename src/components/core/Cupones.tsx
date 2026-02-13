import { 
    Sun, Tv, Activity, HelpCircle, Utensils, Map, 
    Image as ImageIcon, Music, Heart, Flower, Camera, 
    ShoppingBag, MapPin, Star, Flame, Edit, Mic, 
    Coffee, User, Navigation 
  } from "lucide-react";
  import { CuponItem } from "../shared/CuponItem";
  
  export function Cupones() {
      return (
          <div className="mt-8 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center gap-y-4 md:gap-y-6 gap-x-4 md:gap-x-10">
                  
                  <CuponItem 
                      title="Cupón para ir a la playa"
                      nameButtonAction="Canjear día de playita"
                      iconButton={<Sun size={18} />}
                      whatsappMessage="¡Hola amor! Quiero canjear mi cupón para ir a la playa juntos <3"
                      iconCupon="CITA_PLAYA.png"    
                      body="Vamos a la playa, podríamos visitar nuevas playas, la cosa es ir juntos."
                  />
  
                  <CuponItem 
                      title="Cupón para maratón de series"
                      nameButtonAction="Canjear maratón"
                      iconButton={<Tv size={18} />}
                      whatsappMessage="Amorcito, hoy toca maratón de series, prepárate <3"
                      iconCupon="cine_pareja.jpg"    
                      body="Veamos una maratón, tú elige la serie."
                  />
  
                  <CuponItem 
                      title="Cupón para salir a hacer deporte"
                      nameButtonAction="Canjear día deportivo"
                      iconButton={<Activity size={18} />}
                      whatsappMessage="¡A mover el cuerpo! Quiero canjear mi día deportivo contigo <3"
                      iconCupon="CITA_DEPORTE.jfif"    
                      body="Vamos a jugar lo que quieras: fútbol, voley, basquet, tenis..."
                  />
  
                  <CuponItem 
                      title="Ronda incómoda de preguntas"
                      nameButtonAction="Canjear mi ronda"
                      iconButton={<HelpCircle size={18} />}
                      whatsappMessage="Prepárate... ¡Quiero canjear mi ronda de preguntas! <3"
                      iconCupon="cita_de_preguntas.webp"    
                      body="Hazme las preguntas que quieras, yo no tengo problema en responderte."
                  />
  
                  <CuponItem 
                      title="Cupón para cocinar juntos"
                      nameButtonAction="Canjear momento ratatouille"
                      iconButton={<Utensils size={18} />}
                      whatsappMessage="Chef, ¡hoy cocinamos juntos! <3"
                      iconCupon="cita_cocinar_juntos.jpg"    
                      body="Cocinemos, tu elige que y lo hacemos."
                  />
  
                  <CuponItem 
                      title="Cupón para irse de viaje"
                      nameButtonAction="Canjear viaje"
                      iconButton={<Map size={18} />}
                      whatsappMessage="¡Vámonos de viaje! Quiero ir a un lugar bonito contigo <3"
                      iconCupon="cita_viaje_en_pareja.jpg"    
                      body="Podemos ir un paseo al de Conache, tu elige el lugar, y gooo."
                  />
  
                  <CuponItem 
                      title="Cupón para ir a museos"
                      nameButtonAction="Canjear día de museos"
                      iconButton={<ImageIcon size={18} />}
                      whatsappMessage="Quiero un poco de arte y cultura contigo en el museo <3"
                      iconCupon="cita_museo.avif"    
                      body="Sé que te gustan los museos, yo encantado de ir contigo."
                  />
  
                  <CuponItem 
                      title="Cupón para bailar"
                      nameButtonAction="Canjear momento de baile"
                      iconButton={<Music size={18} />}
                      whatsappMessage="¡Saca los prohibidos! Quiero bailar contigo hoy <3"
                      iconCupon="cita-baile.webp"    
                      body="Sabes que no me gusta bailar mucho, pero lo hago por ti."
                  />
  
                  <CuponItem 
                      title="Cupón para hacerte masajes"
                      nameButtonAction="Canjear masajes"
                      iconButton={<Heart size={18} />}
                      whatsappMessage="He tenido un día largo... ¿puedo canjear mis masajes? <3"
                      iconCupon="cita-masaje.jpg"    
                      body="Deja en mis manos tu cuerpo para relajarlo."
                  />
  
                  <CuponItem 
                      title="Cupón para recibir flores"
                      nameButtonAction="Canjear flores"
                      iconButton={<Flower size={18} />}
                      whatsappMessage="Me encantaría recibir flores hoy, ¿se puede? <3"
                      iconCupon="flores.jpg"    
                      body="Te encantan, y las tendrás siempre que las pidas (y cuando no, también)."
                  />
  
                  <CuponItem 
                      title="Cupón para sesión de fotos"
                      nameButtonAction="Canjear sesión"
                      iconButton={<Camera size={18} />}
                      whatsappMessage="¡Ponte guapo que hoy tenemos sesión de fotos! <3"
                      iconCupon="fotito.png"    
                      body="Hagamos una sesión como en la plaza de armas, tú eliges lugar."
                  />
  
                  <CuponItem 
                      title="Cupón para picnic"
                      nameButtonAction="Canjear picnic"
                      iconButton={<ShoppingBag size={18} />}
                      whatsappMessage="Quiero un picnic romántico al aire libre <3"
                      iconCupon="cita_pincnic.jpg"    
                      body="Vamos por un picnic, a la playa o a un parque, tu decides."
                  />
  
                  <CuponItem 
                      title="Cupón para que vaya por ti"
                      nameButtonAction="Canjear ir a verte"
                      iconButton={<MapPin size={18} />}
                      whatsappMessage="Amor, te necesito aquí conmigo, ¿vienes por mí? <3"
                      iconCupon="ir_verte.avif"    
                      body="Sea donde sea que estés y me necesites, ahí estaré."
                  />
  
                  <CuponItem 
                      title="Cupón para dedicar canción"
                      nameButtonAction="Pedir canción"
                      iconButton={<Music size={18} />}
                      whatsappMessage="Quiero que me dediques una canción especial hoy <3"
                      iconCupon="dedicar_cancion.jpg"    
                      body="Si quieres otra aparte de las que ya te dediqué, dímelo."
                  />
  
                  <CuponItem 
                      title="Cupón para una joya"
                      nameButtonAction="Canjear detallito"
                      iconButton={<Star size={18} />}
                      whatsappMessage="Me gustaría un detallito brillante hoy <3"
                      iconCupon="joya.jpg"    
                      body="Sea barata o muy cara, yo te regalaré una."
                  />
  
                  <CuponItem 
                      title="Cupón para momento hot"
                      nameButtonAction="Canjear momento hot"
                      iconButton={<Flame size={18} />}
                      whatsappMessage="Amorcito... quiero canjear este cupón especial <3"
                      iconCupon="hot.avif"    
                      body="Ya las conoces, pero puedes pedirla de una forma bonita con esto."
                  />
  
                  <CuponItem 
                      title="Cupón para pintar"
                      nameButtonAction="Canjear día de arte"
                      iconButton={<Edit size={18} />}
                      whatsappMessage="¡Vamos a pintar! Quiero crear algo contigo <3"
                      iconCupon="pintar.avif"    
                      body="Compro lienzos y los pintamos :3."
                  />
  
                  <CuponItem 
                      title="Cupón para hacer karaoke"
                      nameButtonAction="Canjear karaoke"
                      iconButton={<Mic size={18} />}
                      whatsappMessage="¡A cantar! Hoy toca karaoke aunque desafinemos <3"
                      iconCupon="karaoke.jpg"    
                      body="Busquemos un lugar y hagámoslo, la intención cuenta."
                  />
  
                  <CuponItem 
                      title="Cupón para comer juntos"
                      nameButtonAction="Canjear comida"
                      iconButton={<Coffee size={18} />}
                      whatsappMessage="Tengo hambre... ¡vamos a comer! <3"
                      iconCupon="comer_juntos.avif"    
                      body="Vamos a comer, nuestra actividad favorita jeje."
                  />
  
                  <CuponItem 
                      title="Cupón para dejarme maquillar"
                      nameButtonAction="Canjear maquillaje"
                      iconButton={<User size={18} />}
                      whatsappMessage="¡Hoy eres mi modelo! Prepárate para el maquillaje <3"
                      iconCupon="dejarse_maquillar.avif"    
                      body="Sé que sufriré pero igual yo me dejo, mi niña."
                  />
  
                  <CuponItem 
                      title="Cupón lugar nuevo"
                      nameButtonAction="Canjear aventura"
                      iconButton={<Navigation size={18} />}
                      whatsappMessage="Quiero conocer un lugar nuevo contigo hoy <3"
                      iconCupon="lugar_nuevo.avif"    
                      body="Sea cafetería, museo o parque, vamos!"
                  />
              </div>
          </div>
      );
  }