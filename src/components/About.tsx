import React, { useEffect, useRef, useState } from 'react';
import TechText from '@/components/TechText';

interface AboutProps {
  isDark: boolean;
}

const About = ({ isDark }: AboutProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const textColor = isDark ? "#dbf1f9" : "#1D1D1F";
  
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
  const titleSize = isMobile ? 38 : 60; // Tamaño equilibrado

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  return (
    <section id="nosotros" ref={sectionRef} className="relative w-full py-16 lg:py-32 px-6 md:px-12 overflow-hidden border-t border-foreground/10 transition-colors duration-500">
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center relative">
        
        {/* IMAGEN */}
        <div className={`w-full lg:w-[55%] relative z-10 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          {/* Forzamos una altura específica en móvil para controlar cuánto se superpone el cristal */}
          <div className="h-[350px] md:h-[500px] lg:h-[700px] rounded-[2.5rem] overflow-hidden shadow-2xl relative group border border-white/20 lg:rotate-[-2deg]">
            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay" />
            <img 
              src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1000&auto=format&fit=crop" 
              alt="Diseño a medida"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
            />
          </div>
        </div>

        {/* PANEL DE CRISTAL (Superpuesto) */}
        <div className={`w-full lg:w-[45%] relative z-20 
          lg:-ml-32 -mt-32 lg:mt-0
          liquid-glass rounded-[2.5rem] p-6 md:p-10 lg:p-12 
          transition-all duration-1000 flex flex-col gap-4
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          
          <p className="text-xs md:text-sm font-bold text-primary uppercase tracking-widest">
            Manifiesto ANVID
          </p>
          
          <div className="flex flex-col w-full mt-2">
            <div className="relative w-full h-[50px] md:h-[80px] overflow-hidden">
              <TechText 
                text="Un mundo digital hecho" 
                fontSize={titleSize} 
                color={textColor} 
                className="absolute top-0 left-0 w-full h-full"
              />
            </div>
            <div className="relative w-full h-[50px] md:h-[80px] opacity-60 overflow-hidden">
              <TechText 
                text="a tu medida." 
                fontSize={titleSize} 
                color={textColor} 
                className="absolute top-0 left-0 w-full h-full" 
              />
            </div>
          </div>

          <p className="text-sm md:text-lg text-foreground/90 leading-relaxed mt-2">
            No creemos en las plantillas genéricas. Cada línea de código, cada animación y cada píxel es diseñado específicamente para destacar la esencia única de tu marca en el mundo digital.
          </p>

          <div className="mt-4">
            <button className="group relative inline-flex items-center gap-3 bg-foreground/5 border border-foreground/20 rounded-full px-6 py-3 md:px-8 md:py-4 text-sm md:text-base font-bold text-foreground hover:bg-foreground hover:text-background transition-all duration-300 overflow-hidden">
              <span className="relative z-10">Conoce nuestro proceso</span>
              <div className="w-2 h-2 rounded-full bg-primary relative z-10 group-hover:scale-150 transition-transform duration-300" />
            </button>
          </div>

          <div className="liquid-glass absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 p-4 md:p-6 rounded-2xl w-40 md:w-48 z-30">
            <h3 className="text-2xl md:text-3xl font-black text-primary mb-1">100%</h3>
            <p className="text-[10px] md:text-xs text-foreground/80 font-medium">Código y diseño original en cada proyecto.</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;