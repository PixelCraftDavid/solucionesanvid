import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Database, Bell, Edit3, Layers } from 'lucide-react';

const towerItems = [
  {
    id: 'dashboard-fintech',
    title: 'Fintech Dashboard',
    category: 'Sistema Financiero',
    desc: 'Control total de ingresos, clientes y métricas en tiempo real.',
    url: 'anvid.app/dashboard',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    bg: 'bg-gradient-to-br from-[#86dbea] to-[#3b82f6]',
    textColor: 'text-[#03161c]',
    tagBg: 'bg-black/15 text-[#03161c]',
    accent: '#86dbea',
    tags: ['Base de Datos', 'Arrastrable', 'Stripe']
  },
  {
    id: 'food-delivery',
    title: 'Digital Menu',
    category: 'Gastronomía',
    desc: 'Menú interactivo con pedidos, QR y panel 100% editable.',
    url: 'anvid.app/menu',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop',
    bg: 'bg-gradient-to-br from-[#fb923c] to-[#f97316]',
    textColor: 'text-[#1c0a02]',
    tagBg: 'bg-black/15 text-[#1c0a02]',
    accent: '#fb923c',
    tags: ['QR Mesas', 'Notificaciones', 'Editable']
  },
  {
    id: 'birthday-invite',
    title: 'Digital Invite',
    category: 'Eventos & Invitaciones',
    desc: 'Invitaciones inmersivas con confirmación RSVP en vivo y mapa.',
    url: 'anvid.app/invitacion-Erika',
    img: 'https://images.unsplash.com/photo-1528821128474-27f963b062bf?q=80&w=1000&auto=format&fit=crop',
    bg: 'bg-gradient-to-br from-[#f472b6] to-[#db2777]',
    textColor: 'text-[#240314]',
    tagBg: 'bg-black/15 text-[#240314]',
    accent: '#f472b6',
    tags: ['RSVP en Vivo', 'Música', 'Google Maps']
  },
  {
    id: 'saas-platform',
    title: 'Ixmiplace SaaS',
    category: 'Plataforma Cloud',
    desc: 'Workspace con equipos, tareas, suscripciones y analíticas.',
    url: 'anvid.app/ixmiplace',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
    bg: 'bg-gradient-to-br from-[#818cf8] to-[#6366f1]',
    textColor: 'text-[#090b2a]',
    tagBg: 'bg-black/15 text-[#090b2a]',
    accent: '#818cf8',
    tags: ['Auth & Roles', 'Suscripciones', 'Kanban']
  },
];

const TowerCollections = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  const activeItem = towerItems[currentIndex];

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % towerItems.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + towerItems.length) % towerItems.length);
  };

  // Soporte para deslizar verticalmente en móvil
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY === null) return;
    const deltaY = touchStartY - e.changedTouches[0].clientY;
    if (deltaY > 45) nextCard();
    else if (deltaY < -45) prevCard();
    setTouchStartY(null);
  };

  return (
    <section
      id="colecciones"
      className="relative w-full pt-24 pb-20 lg:py-32 px-5 md:px-12 bg-[#040f11]/60 backdrop-blur-sm border-t border-white/10 transition-colors duration-500 overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Resplandor sutil de fondo */}
      <div
        className="absolute top-1/2 left-0 w-[450px] h-[450px] rounded-full blur-[130px] opacity-20 pointer-events-none -translate-y-1/2 -translate-x-1/3 transition-colors duration-700"
        style={{ backgroundColor: activeItem.accent }}
      />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        
        {/* ========================================================= */}
        {/* COLUMNA IZQUIERDA: CABECERA, INFO Y CONTADOR */}
        {/* ========================================================= */}
        <div className="lg:col-span-5 flex flex-col justify-between order-1 lg:order-1">
          
          {/* Top bar tipo App (como la referencia) */}
          <div className="flex items-center justify-between mb-6 lg:mb-10">
            

           
          </div>

          {/* Título estilo "Select Your Pokémon" adaptado */}
          <div className="mb-6 lg:mb-8">
            <p className="text-xl md:text-2xl font-light text-zinc-300 tracking-tight flex items-center gap-2">
              Explora nuestro
            </p>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white">
                Stack
              </h2>
              {/* Insignia tipo Pokébola adaptada a ANVID */}
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-primary/60 bg-primary/15 flex items-center justify-center relative shadow-[0_0_20px_rgba(134,219,234,0.3)]">
                <div className="w-4 h-4 rounded-full bg-primary" />
                <div className="absolute inset-x-0 h-0.5 bg-primary/60" />
              </div>
            </div>
          </div>

          {/* Ficha del proyecto activo (visible en desktop y compacta en móvil) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="hidden lg:block liquid-glass rounded-3xl p-8 mb-8"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">
                {activeItem.category}
              </span>
              <h3 className="text-3xl font-black text-white mb-3">
                {activeItem.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                {activeItem.desc}
              </p>

              {/* Badges técnicos que atraen clientes */}
              <div className="flex flex-wrap gap-2 mb-6">
                {activeItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-200 flex items-center gap-1.5"
                  >
                    <Edit3 size={12} className="text-primary" /> {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => navigate(`/proyecto/${activeItem.id}`)}
                className="w-full py-4 rounded-2xl bg-primary text-background font-black text-sm uppercase tracking-wider hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(134,219,234,0.3)]"
              >
                Ver proyecto completo <ArrowUpRight size={18} />
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Contador inferior izquierdo (como "12 Pokémons in your Pokédex") */}
          <div className="hidden lg:flex items-center gap-3 text-zinc-400 text-sm font-medium">
            <Layers size={16} className="text-primary" />
            <span>
              <strong className="text-white font-bold">0{towerItems.length} proyectos</strong> en tu portafolio
            </span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* COLUMNA DERECHA / CENTRAL: STACK VERTICAL DE TARJETAS */}
        {/* ========================================================= */}
        <div className="lg:col-span-7 relative order-2 lg:order-2 flex items-center justify-center min-h-[520px] md:min-h-[600px]">
          
          {/* Círculo gigante tenue de fondo (como la Pokébola de la referencia) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full border border-white/5 bg-white/[0.02] pointer-events-none flex items-center justify-center">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-[14px] border-white/[0.03]" />
          </div>

          {/* Indicador vertical de páginas a la izquierda (como la referencia) */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2.5 z-30">
            {towerItems.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ver ${item.title}`}
                  className="p-1.5 focus:outline-none"
                >
                  <motion.div
                    animate={{
                      height: isActive ? 28 : 6,
                      backgroundColor: isActive ? activeItem.accent : 'rgba(255,255,255,0.2)',
                    }}
                    className="w-1.5 rounded-full transition-colors"
                  />
                </button>
              );
            })}
          </div>

          {/* CONTENEDOR DE LA PILA DE TARJETAS */}
          <div className="relative w-full max-w-[310px] sm:max-w-[340px] h-[480px] sm:h-[520px] flex items-center justify-center">
            {towerItems.map((item, idx) => {
              // Cálculo de posición relativa circular
              const total = towerItems.length;
              let offset = (idx - currentIndex + total) % total;
              if (offset > Math.floor(total / 2)) offset -= total;

              const isActive = offset === 0;
              const isPrev = offset === -1;
              const isNext = offset === 1;

              // Posiciones del stack vertical inclinado
              let y = 0;
              let rotate = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 30;

              if (isActive) {
                y = 0;
                rotate = -3;
                scale = 1;
                opacity = 1;
                zIndex = 30;
              } else if (isNext) {
                y = 115;
                rotate = -8;
                scale = 0.88;
                opacity = 0.92;
                zIndex = 20;
              } else if (isPrev) {
                y = -115;
                rotate = 5;
                scale = 0.88;
                opacity = 0.92;
                zIndex = 20;
              } else {
                y = offset > 0 ? 200 : -200;
                rotate = 0;
                scale = 0.75;
                opacity = 0;
                zIndex = 10;
              }

              return (
                <motion.div
                  key={item.id}
                  animate={{ y, rotate, scale, opacity, zIndex }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  onClick={() => {
                    if (!isActive) setCurrentIndex(idx);
                  }}
                  className={`absolute w-full rounded-[2rem] p-5 md:p-6 shadow-[0_25px_60px_rgba(0,0,0,0.65)] cursor-pointer select-none overflow-hidden border border-white/20 ${item.bg} ${item.textColor}`}
                  style={{ height: '390px' }}
                >
                  {/* Brillo superior de la tarjeta */}
                  <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />

                  {/* Header interno de la tarjeta */}
                  <div className="flex justify-between items-start relative z-10 mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-black/15 backdrop-blur-md">
                      {item.category}
                    </span>
                    <span className="text-xs font-black font-mono opacity-70">
                      0{idx + 1}/0{total}
                    </span>
                  </div>

                  {/* Imagen del proyecto (estilo criatura/ilustración 3D que sobresale un poco) */}
                  <div className="relative h-48 md:h-52 w-full my-2 flex items-center justify-center">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-[92%] h-full object-cover rounded-2xl shadow-[0_20px_35px_rgba(0,0,0,0.45)] border-2 border-white/30 transform -rotate-2"
                    />
                  </div>

                  {/* Título y etiquetas inferiores */}
                  <div className="relative z-10 mt-3">
                    <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-none mb-3">
                      {item.title}
                    </h3>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md ${item.tagBg}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {isActive && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/proyecto/${item.id}`);
                        }}
                        className="w-full py-2.5 px-4 rounded-xl bg-black text-white font-bold text-xs uppercase tracking-wider flex items-center justify-between hover:bg-zinc-900 transition-colors"
                      >
                        <span>Abrir proyecto</span>
                        <ArrowUpRight size={16} />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Botones táctiles discretos para móvil debajo del stack */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-3 lg:hidden z-40">
            <button
              onClick={prevCard}
              className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-white backdrop-blur-md"
            >
              ↑ Anterior
            </button>
            <button
              onClick={nextCard}
              className="px-4 py-2 rounded-full bg-primary text-background text-xs font-black backdrop-blur-md shadow-lg"
            >
              Siguiente ↓
            </button>
          </div>

        </div>

       

      </div>
    </section>
  );
};

export default TowerCollections;