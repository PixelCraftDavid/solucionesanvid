import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

const pizzas = [
  {
    id: 1,
    number: '01',
    name: 'Marinara',
    desc: 'La más antigua de Nápoles. Sin queso: tomate, ajo y aceite bueno. Si está rica, la pizzería es buena.',
    price: '$180', 
    servings: '1 - 2 personas',
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop',
    tags: ['San Marzano DOP', 'Ajo', 'Orégano', 'Albahaca', 'Aceite de Oliva']
  },
  {
    id: 2,
    number: '02',
    name: 'Burrata e rucola',
    desc: 'Sale del horno y encima, en frío, burrata de Apulia entera, jamón y rúcula. Se rompe en la mesa.',
    price: '$280', 
    servings: '2 personas',
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
    tags: ['Burrata de Apulia', 'Prosciutto', 'Cherry', 'Rúcula']
  },
  {
    id: 3,
    number: '03',
    name: 'Diavola',
    desc: 'Para los amantes del picante. Salame picante, tomate, mozzarella y un toque de miel picante.',
    price: '$230', 
    servings: '2 - 3 personas',
    img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop',
    tags: ['Salame Piccante', 'Mozzarella', 'Miel Picante']
  },
  {
    id: 4,
    number: '04',
    name: 'Quattro Formaggi',
    desc: 'Cuatro quesos seleccionados para una explosión de sabor. Gorgonzola, mozzarella, parmesano y fontina.',
    price: '$250', 
    servings: '3 - 4 personas',
    img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800&auto=format&fit=crop',
    tags: ['Gorgonzola', 'Mozzarella', 'Parmesano', 'Fontina']
  }
];

const FoodMenuPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nextPizza = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % pizzas.length);
  };

  const prevPizza = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + pizzas.length) % pizzas.length);
  };

  const goToPizza = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const activePizza = pizzas[currentIndex];

  // 1. Añadimos : Variants para que TypeScript sepa qué es
  const textVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 150 : -150,
      y: dir > 0 ? -50 : 50,
      opacity: 0,
    }),
    center: {
      x: 0,
      y: 0,
      opacity: 1,
      // 2. Añadimos 'as const' a la curva para que acepte el array de números
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } 
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -150 : 150,
      y: dir > 0 ? 50 : -50,
      opacity: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }
    })
  };

  const pizzaVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      y: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.7,
      rotate: dir > 0 ? 45 : -45,
    }),
    center: {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { 
        duration: 0.8, 
        type: "spring" as const, // 3. Añadimos 'as const' al tipo spring
        stiffness: 70, 
        damping: 15 
      }
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      y: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.7,
      rotate: dir > 0 ? -45 : 45,
      transition: { duration: 0.5, ease: "easeIn" }
    })
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-24 px-4 md:px-12 font-sans overflow-hidden">
      
      <div className="max-w-7xl mx-auto relative z-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#ff4d4d] transition-colors mb-8">
          ← Volver a ANVID
        </Link>

        <section className="mb-10 max-w-3xl">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#ff7777] mb-3">Proyecto destacado · Gastronomía</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">Un menú digital que abre el apetito</h1>
          <p className="text-sm md:text-lg leading-relaxed text-gray-400">
            RUOTA convierte la carta de una pizzería en una experiencia visual e interactiva: descubre cada receta, conoce sus ingredientes y explora el menú con gestos sencillos, también desde el celular.
          </p>
        </section>

        {/* VENTANA MAC */}
        <div className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-[#0f0a08] relative">
          
          <div className="h-10 bg-[#1a1412] flex items-center px-4 gap-2 border-b border-white/5 relative z-50">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            <div className="ml-4 flex-1 flex justify-center">
              <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">ruota · pizzería de ejemplo</span>
            </div>
          </div>

          <nav className="relative z-40 px-6 py-4 md:px-8 md:py-6 flex justify-between items-center border-b border-white/5 bg-[#0f0a08]/80 backdrop-blur-md">
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#ff4d4d] flex items-center justify-center relative">
                 <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border border-[#ff4d4d]/50 flex items-center justify-center">
                   <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#ff4d4d]"></div>
                 </div>
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-black tracking-widest leading-none">RUOTA</h1>
                <p className="text-[8px] md:text-[9px] text-gray-400 tracking-[0.3em] uppercase mt-1">Pizza Napoletana</p>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center gap-2 px-5 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[10px] text-gray-300 font-bold tracking-widest uppercase">Abierto · 12:00 - 23:00</span>
            </div>

            <button className="flex items-center gap-2 border border-white/10 rounded-full px-4 py-2 hover:bg-white/10 transition-all group">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#ff4d4d] group-hover:scale-110 transition-transform">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span className="text-[10px] md:text-[11px] font-bold tracking-widest uppercase text-gray-300 group-hover:text-white">Sucursales</span>
            </button>
          </nav>

          <div className="relative min-h-[760px] sm:min-h-[800px] lg:min-h-[700px] flex items-center overflow-hidden">
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[1200px] h-[1200px] border-[1px] border-white/5 rounded-full absolute animate-[spin_120s_linear_infinite]" />
              <div className="w-[900px] h-[900px] border-[1px] border-white/5 rounded-full absolute animate-[spin_90s_linear_infinite_reverse]" />
              <div className="w-[600px] h-[600px] border-[1px] border-white/5 rounded-full absolute" />
              
              <svg viewBox="0 0 500 500" className="absolute w-[800px] h-[800px] opacity-[0.03] animate-[spin_60s_linear_infinite]">
                <path id="curve" d="M 250, 250 m -200, 0 a 200,200 0 1,1 400,0 a 200,200 0 1,1 -400,0" fill="transparent" />
                <text className="text-[40px] font-black uppercase tracking-[0.2em] fill-white">
                  <textPath href="#curve">PIZZA NAPOLETANA · PIZZA NAPOLETANA · PIZZA NAPOLETANA ·</textPath>
                </text>
              </svg>
            </div>

            <div className="w-full max-w-7xl mx-auto px-6 md:px-8 flex flex-col lg:flex-row items-center justify-between relative z-10 gap-6 lg:gap-12">
              
              <div className="w-full lg:w-[45%] text-center lg:text-left pt-6 lg:pt-0 z-20">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activePizza.id}
                    custom={direction}
                    variants={textVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <div className="flex items-center justify-center lg:justify-start gap-4 mb-4 md:mb-6">
                      <span className="text-[#ff4d4d] font-mono text-xs md:text-sm">{activePizza.number}</span>
                      <div className="w-12 md:w-16 h-px bg-white/20"></div>
                      <span className="text-gray-500 font-mono text-xs md:text-sm">04</span>
                    </div>

                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-4 md:mb-6">
                      {activePizza.name.split(' ').map((word, i) => (
                        <span key={i} className="block">{word}</span>
                      ))}
                    </h2>

                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 max-w-sm mx-auto lg:mx-0">
                      {activePizza.desc}
                    </p>

                    <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 md:mb-8 text-xs md:text-sm text-gray-400 bg-white/5 px-4 py-2 rounded-xl border border-white/5 max-w-fit mx-auto lg:mx-0 backdrop-blur-sm">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#ff4d4d]">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                      <span>Ideal para <span className="font-bold text-white">{activePizza.servings}</span></span>
                    </div>

                    <div className="hidden lg:flex flex-wrap justify-center lg:justify-start gap-2 mb-10">
                      {activePizza.tags.map(tag => (
                        <span key={tag} className="border border-white/10 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-300 bg-white/5 backdrop-blur-sm">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl md:text-4xl font-black text-white">{activePizza.price}</span>
                        <span className="text-xs md:text-sm font-bold text-gray-400">MXN</span>
                      </div>
                      <button className="w-full sm:w-auto bg-[#ff4d4d] hover:bg-[#ff6b6b] text-black px-8 py-3 rounded-full font-bold text-sm transition-transform hover:scale-105 shadow-[0_0_20px_rgba(255,77,77,0.3)]">
                        Ver y pedir
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="w-full lg:w-[55%] relative flex items-center justify-center lg:justify-end">
                
                <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] lg:w-[600px] lg:h-[600px] rounded-full">
                  
                  <div className="absolute -inset-4 rounded-full border border-white/10 animate-[spin_30s_linear_infinite]" />
                  <div className="absolute -inset-12 rounded-full border border-white/5 animate-[spin_45s_linear_infinite_reverse]" />

                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={activePizza.id}
                      custom={direction}
                      variants={pizzaVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={(_event, { offset }) => {
                        const swipeThreshold = 50;
                        if (offset.x < -swipeThreshold) nextPizza();
                        else if (offset.x > swipeThreshold) prevPizza();
                      }}
                      className="w-full h-full rounded-full overflow-hidden shadow-[0_0_80px_rgba(255,77,77,0.15)] relative z-10 border-4 border-[#1a1412] cursor-grab active:cursor-grabbing"
                    >
                      <img 
                        src={activePizza.img} 
                        alt={activePizza.name}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                      
                      <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10 pointer-events-none"></div>
                    </motion.div>
                  </AnimatePresence>

                  <svg className="absolute -inset-8 w-[calc(100%+64px)] h-[calc(100%+64px)] animate-[spin_20s_linear_infinite] pointer-events-none opacity-20" viewBox="0 0 500 500">
                    <path id="curve2" d="M 250, 250 m -220, 0 a 220,220 0 1,1 440,0 a 220,220 0 1,1 -440,0" fill="transparent" />
                    <text className="text-[16px] font-bold uppercase tracking-[0.4em] fill-white">
                      <textPath href="#curve2">RUOTA PIZZERIA · NAPOLI · RUOTA PIZZERIA · NAPOLI ·</textPath>
                    </text>
                  </svg>
                </div>

              </div>

              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20 hidden lg:flex bg-black/20 p-4 rounded-full backdrop-blur-sm border border-white/5">
                <div className="flex flex-col gap-4">
                  {pizzas.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToPizza(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        currentIndex === idx ? 'h-6 bg-[#ff4d4d]' : 'bg-white/20 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
                
                <div className="w-8 h-px bg-white/10"></div>

                <div className="flex flex-col gap-3">
                  <button onClick={prevPizza} className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                    ↑
                  </button>
                  <button onClick={nextPizza} className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                    ↓
                  </button>
                </div>
              </div>

            </div>

            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex lg:hidden items-center gap-6 z-20 bg-black/40 p-2 rounded-full backdrop-blur-md border border-white/10">
              <button onClick={prevPizza} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                ←
              </button>
              <div className="flex gap-2">
                {pizzas.map((_, idx) => (
                  <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === idx ? 'w-6 bg-[#ff4d4d]' : 'w-1.5 bg-white/20'}`} />
                ))}
              </div>
              <button onClick={nextPizza} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                →
              </button>
            </div>

            <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 text-[9px] md:text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase z-20 pointer-events-none">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/></svg>
              Gira la carta
            </div>
          </div>
          
        </div>

        <div className="flex flex-col items-center justify-center py-12 mt-12 border-t border-white/10">
          <h3 className="text-2xl font-bold text-white mb-6 text-center px-4">¿Quieres una experiencia así para tu marca?</h3>
          <a href="mailto:hola@anvid.com" className="bg-[#ff4d4d] text-black px-12 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,77,77,0.3)]">
            COTIZAR EXPERIENCIA
          </a>
        </div>

      </div>
    </div>
  );
};

export default FoodMenuPage;