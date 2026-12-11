import React from 'react';
import StaggeredMenu from '@/components/StaggeredMenu';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const menuItems = [
  { label: 'Inicio', ariaLabel: 'Ir a la sección de inicio', link: '#inicio' },
  { label: 'Colecciones', ariaLabel: 'Ir a la sección de colecciones', link: '#colecciones' },
  { label: 'Nosotros', ariaLabel: 'Ir a la sección sobre nosotros', link: '#nosotros' },
  { label: 'Contacto', ariaLabel: 'Ir a la sección de contacto', link: '#contacto' },
];

const socialItems = [
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'Twitter', link: 'https://twitter.com' },
  { label: 'LinkedIn', link: 'https://linkedin.com' },
];

const Navbar = ({ isDark, toggleTheme }: NavbarProps) => {
  return (
    <>
      {/* NAVBAR PRINCIPAL (Escritorio) */}
      <nav className="absolute top-0 left-0 w-full hidden md:flex justify-between items-center px-6 md:px-12 py-8 z-50 text-foreground">
        <a href="#inicio" className="text-2xl font-black tracking-tighter uppercase">ANVID®</a>
        
        <div className="flex gap-10 text-sm font-medium opacity-70">
          <a href="#colecciones" className="hover:text-primary transition-colors">Colecciones</a>
          <a href="#nosotros" className="hover:text-primary transition-colors">Nosotros</a>
          <a href="#contacto" className="hover:text-primary transition-colors">Contacto</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-foreground/20 hover:bg-foreground/10 transition-colors"
            aria-label="Cambiar tema"
          >
            {isDark ? '🌞' : '🌙'}
          </button>

          <a 
            href="#contacto" 
            className="border border-foreground/30 rounded-full px-6 py-2 text-sm font-medium hover:bg-primary hover:border-primary hover:text-background transition-all flex items-center gap-2 group"
          >
            Empezar
            <div className="w-2 h-2 rounded-full bg-accent group-hover:animate-ping" />
          </a>
        </div>
      </nav>

      {/* MENÚ MÓVIL (StaggeredMenu) */}
      <div className="md:hidden fixed top-0 left-0 w-full z-50 pointer-events-none">
        
        {/* BOTÓN DE TEMA MÓVIL (Ajustado) */}
        <button 
          onClick={toggleTheme}
          // Movido a right-[110px] para alejarlo del texto "Menu"
          className="absolute top-[28px] right-[110px] pointer-events-auto w-8 h-8 rounded-full flex items-center justify-center border border-foreground/20 bg-background/80 backdrop-blur-sm z-[60] text-foreground shadow-sm"
          aria-label="Cambiar tema"
        >
          {isDark ? '🌞' : '🌙'}
        </button>

        <div className="pointer-events-auto">
          <StaggeredMenu
            items={menuItems}
            socialItems={socialItems}
            position="right"
            colors={['#18478b', '#3253dc']}
            accentColor={isDark ? "#86dbea" : "#18478b"} 
            menuButtonColor={isDark ? '#dbf1f9' : '#1D1D1F'}
            openMenuButtonColor={isDark ? '#dbf1f9' : '#1D1D1F'}
            displaySocials={true}
            displayItemNumbering={true}
            closeOnClickAway={true}
            changeMenuColorOnOpen={true}
            isFixed={true} 
          />
        </div>
      </div>
    </>
  );
};

export default Navbar;