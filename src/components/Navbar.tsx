import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import StaggeredMenu from '@/components/StaggeredMenu';
import { Moon, Sun } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: (origin: { x: number; y: number }) => void;
}

const menuItems = [
  { label: 'Inicio', ariaLabel: 'Ir a la sección de inicio', link: '/' },
  { label: 'Colecciones', ariaLabel: 'Ir a la sección de colecciones', link: '/#colecciones' },
  { label: 'Nosotros', ariaLabel: 'Ir a la sección sobre nosotros', link: '/#nosotros' },
  { label: 'Contacto', ariaLabel: 'Ir a la sección de contacto', link: '/#contacto' },
];

const socialItems = [
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'Twitter', link: 'https://twitter.com' },
  { label: 'LinkedIn', link: 'https://linkedin.com' },
];

const Navbar = ({ isDark, toggleTheme }: NavbarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* NAVBAR PRINCIPAL (Escritorio) */}
      <nav className="absolute top-0 left-0 w-full hidden md:flex justify-between items-center px-6 md:px-12 py-8 z-50 text-foreground">
        <button
          onClick={goHome}
          className="text-2xl font-black tracking-tighter uppercase cursor-pointer hover:opacity-80 transition-opacity"
          aria-label="Ir a la página de inicio de ANVID"
        >
          ANVID®
        </button>
        
        <div className="flex gap-10 text-sm font-medium opacity-70">
          <button onClick={() => goToSection('colecciones')} className="hover:text-primary transition-colors cursor-pointer">
            Colecciones
          </button>
          <button onClick={() => goToSection('nosotros')} className="hover:text-primary transition-colors cursor-pointer">
            Nosotros
          </button>
          <button onClick={() => goToSection('contacto')} className="hover:text-primary transition-colors cursor-pointer">
            Contacto
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-foreground/20 hover:bg-foreground/10 transition-colors cursor-pointer"
            aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
          >
            {isDark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>

          <button
            onClick={() => goToSection('contacto')}
            className="border border-foreground/30 rounded-full px-6 py-2 text-sm font-medium hover:bg-primary hover:border-primary hover:text-background transition-all flex items-center gap-2 group cursor-pointer"
          >
            Empezar
            <div className="w-2 h-2 rounded-full bg-accent group-hover:animate-ping" />
          </button>
        </div>
      </nav>

      {/* MENÚ MÓVIL (StaggeredMenu) */}
      <div className="md:hidden fixed top-0 left-0 w-full z-50 pointer-events-none">
        
        {/* BOTÓN DE TEMA MÓVIL */}
        <button 
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
          }}
          className="absolute top-7 right-[130px] pointer-events-auto w-9 h-9 rounded-full flex items-center justify-center border border-foreground/20 bg-background z-[60] text-foreground hover:bg-foreground/10 transition-colors shadow-sm cursor-pointer"
          aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
        >
          {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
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