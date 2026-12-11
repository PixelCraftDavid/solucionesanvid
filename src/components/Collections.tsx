import React, { useRef } from 'react';
import TechText from '@/components/TechText';

const collections = [
  { id: '01', title: 'Diseño Web', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop' },
  { id: '02', title: 'Apps Móviles', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop' },
  { id: '03', title: 'Branding', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop' },
];

interface CollectionsProps {
  isDark: boolean;
}

const Collections = ({ isDark }: CollectionsProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const textColor = isDark ? "#dbf1f9" : "#1D1D1F";
  const primaryColor = isDark ? "#86dbea" : "#18478b";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -scrollRef.current.offsetWidth : scrollRef.current.offsetWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-background text-foreground py-24 px-6 md:px-12 border-t border-foreground/10 transition-colors duration-500 overflow-hidden">
      
      {/* TÍTULO CORREGIDO: Más grande, sin alturas fijas que lo aplasten */}
      <div className="w-full flex justify-center mb-16 overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-center text-center gap-x-4 gap-y-2">
          <TechText text="Explora nuestras" fontSize={90} color={textColor} />
          <TechText text="colecciones" fontSize={90} color={primaryColor} />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {['Todos', 'Diseño', 'Desarrollo', 'Branding'].map((filter, i) => (
          <button 
            key={i}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${i === 0 
                ? 'bg-primary text-background font-bold' 
                : 'bg-foreground/5 backdrop-blur-md border border-foreground/20 text-foreground hover:bg-foreground/10'}
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="relative w-full max-w-7xl mx-auto">
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x pb-8 hide-scrollbar"
        >
          {collections.map((item) => (
            <div 
              key={item.id} 
              onMouseMove={handleMouseMove}
              className="spotlight-card relative min-w-[300px] md:min-w-[400px] h-[450px] bg-card rounded-3xl overflow-hidden snap-start border border-foreground/10 hover:border-primary/50 transition-all duration-500 group/card"
            >
              <span className="absolute top-6 left-6 text-5xl font-black text-primary z-20">
                {item.id}
              </span>
              
              <img 
                src={item.img} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover/card:opacity-100 group-hover/card:scale-105 transition-all duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90 z-10" />

              <div className="absolute bottom-6 left-6 z-20">
                <h3 className="text-2xl font-bold mb-1 text-foreground">{item.title}</h3>
                <p className="text-sm text-primary">Ver proyecto →</p>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-2 md:-mx-6">
          <button onClick={() => scroll('left')} className="w-12 h-12 rounded-full bg-background/50 backdrop-blur-md border border-foreground/20 flex items-center justify-center pointer-events-auto hover:bg-primary hover:text-background transition-all text-xl z-30">←</button>
          <button onClick={() => scroll('right')} className="w-12 h-12 rounded-full bg-background/50 backdrop-blur-md border border-foreground/20 flex items-center justify-center pointer-events-auto hover:bg-primary hover:text-background transition-all text-xl z-30">→</button>
        </div>
      </div>
    </section>
  );
};

export default Collections;