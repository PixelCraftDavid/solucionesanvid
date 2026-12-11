import React, { useState, useEffect } from 'react';
import MagneticButton from './MagneticButton';
import CrystalizedBall from '@/components/CrystalizedBall';
import TechText from '@/components/TechText';

interface HeroProps {
  isDark: boolean;
}

const Hero = ({ isDark }: HeroProps) => {
  const ballColor = isDark ? "#86dbea" : "#18478b";
  
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  // Reducimos ligeramente el tamaño en móvil para que respire
  const fontSize = isMobile ? 110 : 320;

  return (
    <section id="inicio" className="relative w-full h-[100dvh] bg-background flex flex-col items-center justify-center overflow-hidden transition-colors duration-500">
      
      {/* Textos laterales (ocultos en móvil) */}
      <p className="absolute left-6 md:left-12 top-1/3 max-w-[200px] text-xs md:text-sm text-foreground/50 leading-relaxed z-30 hidden md:block">
        Creamos soluciones digitales a medida. Diseño de interfaz y desarrollo web de alto rendimiento.
      </p>
      <p className="absolute right-6 md:right-12 top-2/3 max-w-[200px] text-xs md:text-sm text-foreground/50 text-right leading-relaxed z-30 hidden md:block">
        Todo es diseñado desde cero para tu marca. Sin plantillas, sin límites.
      </p>

      {/* Contenedor Central */}
      <div className="absolute inset-0 flex flex-col items-center justify-center w-full">
        
        {/* Bola de Cristal */}
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
          <div className="w-[300px] h-[300px] md:w-[650px] md:h-[650px]">
            <CrystalizedBall className="w-full h-full" color={ballColor} />
          </div>
        </div>

        {/* Texto ANVID con sombra sutil para dar profundidad */}
        <div className="relative z-20 flex justify-center w-full mt-[-40px] md:mt-[-100px] filter drop-shadow-2xl">
          <TechText 
            text="ANVID" 
            fontSize={fontSize} 
            className="font-black tracking-tighter"
            color={isDark ? "#dbf1f9" : "#1D1D1F"}
          />
        </div>

      </div>

      {/* Botones (Más anchos en móvil) */}
      <div className="absolute bottom-28 md:bottom-32 z-30 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full px-6">
        <MagneticButton className="rounded-full bg-primary text-background w-full max-w-[280px] sm:w-auto px-8 py-3.5 text-base font-bold shadow-lg shadow-primary/20 transition-colors">
          <span className="relative z-10">Ver nuestro trabajo</span>
        </MagneticButton>
        <MagneticButton className="rounded-full border border-foreground/30 w-full max-w-[280px] sm:w-auto px-8 py-3.5 text-base font-medium text-foreground hover:bg-foreground hover:text-background transition-colors backdrop-blur-sm bg-background/20">
          Hablemos
        </MagneticButton>
      </div>

      {/* INDICADOR DE SCROLL ANIMADO */}
      <div className="absolute bottom-[100px] md:bottom-[120px] left-1/2 -translate-x-1/2 z-30 hidden md:flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-widest font-bold text-foreground">Scroll</span>
        <div className="w-[1px] h-8 bg-foreground/30 overflow-hidden relative">
          <div className="w-full h-full bg-primary animate-[slideDown_1.5s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* MARQUESINA ONDULADA */}
      <div className="absolute bottom-0 w-full z-30 flex flex-col justify-end pointer-events-none">
        
        <div className="relative w-full h-[30px] md:h-[50px] -mb-[1px]">
          <svg className="w-full h-full text-background" viewBox="0 0 1440 60" preserveAspectRatio="none">
            <path d="M0,30 C320,60 1120,0 1440,30 L1440,60 L0,60 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="bg-background py-3 md:py-4 overflow-hidden flex whitespace-nowrap border-b border-foreground/10 pointer-events-auto">
          <div className="flex animate-[marquee_20s_linear_infinite] gap-8 items-center">
            {[...Array(2)].map((_, i) => (
              <h2 key={i} className="text-3xl md:text-6xl font-black tracking-tighter uppercase flex gap-8 items-center text-foreground">
                <span>Un nuevo mundo</span>
                <span className="text-accent">✦</span>
                <span>Diseño a medida</span>
                <span className="text-accent">✦</span>
                <span>Interfaces fluidas</span>
                <span className="text-accent">✦</span>
              </h2>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;