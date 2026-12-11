import { useNavigate } from 'react-router-dom';
import CardSwap, { Card } from '@/components/CardSwap';
import TechText from '@/components/TechText';
import CurvedLoop from '@/components/ui/CurvedLoop'; 

const towerItems = [
  { id: 'dashboard-fintech', title: 'Fintech Dashboard', url: 'anvid.app/dashboard', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop' },
  { id: 'food-delivery', title: 'Digital Menu', url: 'anvid.app/menu', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop' },
  { id: 'birthday-invite', title: 'Birthday Invite', url: 'anvid.app/invitacion-Erika', img: 'https://images.unsplash.com/photo-1528821128474-27f963b062bf?q=80&w=1000&auto=format&fit=crop' }, 
  { id: 'saas-platform', title: 'SaaS Platform', url: 'anvid.app/ixmiplace', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop' },
];

interface TowerCollectionsProps {
  isDark: boolean;
}

const TowerCollections = ({ isDark }: TowerCollectionsProps) => {
  const navigate = useNavigate();
  const textColor = isDark ? "#dbf1f9" : "#1D1D1F";
  const primaryColor = isDark ? "#86dbea" : "#18478b";

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
  const titleSize = isMobile ? 65 : 90;

  return (
    <section id="colecciones" className="relative w-full pt-32 pb-16 md:pt-40 md:pb-32 transition-colors duration-500 overflow-hidden">
      
      {/* ========================================================= */}
      {/* TEXTO CURVO COMO SEPARADOR (Corregido) */}
      {/* ========================================================= */}
      <div className="absolute top-0 left-0 w-full z-0 pointer-events-none flex justify-center opacity-30 overflow-hidden">
        <CurvedLoop
          marqueeText="✦ NUESTRO STACK ✦ EXPLORA MÁS"
          speed={1}
          curveAmount={150} // Curva más suave y abierta
          direction="left"
          separator="✦"
          separatorColor="#86dbea"
          outline={true}
          fontSize={isMobile ? 180 : 70} // Letra más pequeña para que no se amontone
          fontWeight={900}
          letterSpacing={2} // Espaciado entre letras para que respire
          className="text-foreground"
        />
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* PANEL DE CRISTAL LÍQUIDO */}
          <div className="flex flex-col items-start text-left z-20 liquid-glass rounded-[2rem] p-6 md:p-12 w-full shadow-2xl mt-12 md:mt-0">
            <div className="flex flex-col w-full mb-4 md:mb-6 mt-2">
              <div className="relative w-full h-[70px] md:h-[100px] overflow-hidden">
                <TechText 
                  text="Nuestro" 
                  fontSize={titleSize} 
                  color={textColor} 
                  className="absolute top-0 left-0 w-full h-full"
                />
              </div>
              <div className="relative w-full h-[70px] md:h-[100px] overflow-hidden">
                <TechText 
                  text="Stack" 
                  fontSize={titleSize} 
                  color={primaryColor} 
                  className="absolute top-0 left-0 w-full h-full"
                />
              </div>
            </div>

            <p className="text-foreground/90 text-sm md:text-xl mb-8">
              Explora las interfaces y sistemas que hemos construido. Haz clic en cualquiera de las ventanas para ver el proyecto completo.
            </p>
            
            <button 
              onClick={() => navigate('/proyecto/dashboard-fintech')}
              className="bg-foreground/5 border border-foreground/20 rounded-full px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold hover:bg-foreground hover:text-background transition-all duration-300"
            >
              Ver proyecto destacado
            </button>
          </div>

          {/* TORRE DE VENTANAS (CardSwap) */}
          <div className="relative w-full flex justify-center lg:justify-end h-[450px] md:h-[600px] z-20 mt-8 lg:mt-0">
            <div className="relative w-full max-w-[340px] md:max-w-[550px]">
              <CardSwap
                cardDistance={0}
                verticalDistance={50}
                depth={100}
                skewAmount={0}
                delay={4000}
                pauseOnHover={true}
              >
                {towerItems.map((item) => (
                  <Card 
                    key={item.id} 
                    className="bg-card border border-white/20 dark:border-white/10 overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] cursor-pointer group/card w-full"
                    onClick={() => navigate(`/proyecto/${item.id}`)}
                  >
                    <div className="h-8 md:h-12 bg-[#e5e5e5]/90 dark:bg-[#1a1a1a]/90 backdrop-blur-md flex items-center px-3 md:px-6 gap-2 border-b border-foreground/10 w-full z-30 relative transition-colors duration-500">
                      <div className="flex gap-1.5 md:gap-2">
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-500/90"></div>
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-yellow-500/90"></div>
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-500/90"></div>
                      </div>
                      <div className="ml-3 flex-1 h-5 md:h-7 bg-white/50 dark:bg-black/50 rounded-md flex items-center px-2 md:px-3">
                        <span className="text-[10px] md:text-xs text-foreground/70 font-medium truncate">{item.url}</span>
                      </div>
                    </div>

                    <div className="relative w-full h-[250px] md:h-[400px] overflow-hidden bg-background">
                      <img 
                        src={item.img} 
                        alt={item.title}
                        className="w-full h-full object-cover opacity-90 group-hover/card:opacity-100 group-hover/card:scale-105 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-background/55 md:bg-background/70 md:backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover/card:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center z-20">
                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary text-background flex items-center justify-center mb-4 transform scale-100 md:scale-50 md:group-hover/card:scale-100 transition-transform duration-300 text-xl md:text-2xl">
                          →
                        </div>
                        <h3 className="text-xl md:text-3xl font-bold text-foreground">{item.title}</h3>
                        <p className="text-sm md:text-base text-primary font-medium mt-2">Ver proyecto completo</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TowerCollections;