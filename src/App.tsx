import { useState, useEffect, useRef } from 'react';
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TowerCollections from './components/TowerCollections';
import Footer from './components/Footer';
import ProjectPage from './pages/ProjectPage';
import FoodMenuPage from './pages/FoodMenuPage';
import BirthdayInvitePage from './pages/BirthdayInvitePage';
import SaaSPlatformPage from './pages/SaaSPlatformPage';
import Grainient from '@/components/Grainient'; 

function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [showReturnNudge, setShowReturnNudge] = useState(false);
  const [returnMessage, setReturnMessage] = useState('');
  const [nudgeVersion, setNudgeVersion] = useState(0);
  const location = useLocation();
  const previousPathRef = useRef(location.pathname);
  const pageTitles: Record<string, string> = {
    '/': 'ANVID | Soluciones Digitales',
    '/proyecto/dashboard-fintech': 'Dashboard Fintech | ANVID',
    '/proyecto/ecommerce-store': 'Proyecto Interactivo | ANVID',
    '/proyecto/food-delivery': 'Menú Digital Ruota | ANVID',
    '/proyecto/birthday-invite': 'Invitación Digital | ANVID',
    '/proyecto/saas-platform': 'Ixmiplace | ANVID',
  };
  const pageTitle = pageTitles[location.pathname] ?? 'Proyectos Digitales | ANVID';

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreferences = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    updatePreferences();
    mobileQuery.addEventListener('change', updatePreferences);
    motionQuery.addEventListener('change', updatePreferences);
    return () => {
      mobileQuery.removeEventListener('change', updatePreferences);
      motionQuery.removeEventListener('change', updatePreferences);
    };
  }, []);

  useEffect(() => {
    if (!document.hidden) document.title = pageTitle;
    if (previousPathRef.current === location.pathname) return;

    previousPathRef.current = location.pathname;
    setReturnMessage('¡Qué bueno tenerte por aquí! En ANVID podemos convertir tus ideas en grandes experiencias digitales.');
    setShowReturnNudge(true);
    setNudgeVersion(version => version + 1);
  }, [location.pathname, pageTitle]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.title = '¡Te esperamos! | ANVID';
      } else {
        document.title = pageTitle;
        setReturnMessage('¡Qué bueno que volviste! Sigamos creando algo grande.');
        setShowReturnNudge(true);
        setNudgeVersion(version => version + 1);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [pageTitle]);

  useEffect(() => {
    if (!showReturnNudge) return;
    const timeout = window.setTimeout(() => setShowReturnNudge(false), 7000);
    return () => window.clearTimeout(timeout);
  }, [showReturnNudge, nudgeVersion]);

  const lightColors = ['#F5F5F7', '#18478b', '#86dbea', '#FF4D4D'];
  const darkColors = ['#061d21', '#86dbea', '#18478b', '#3253dc'];

  return (
    <div className="relative min-h-screen text-foreground font-sans antialiased selection:bg-primary selection:text-background">
      
      {/* FILTRO SVG OCULTO */}
      <svg className="hidden">
        <filter id="liquid-glass-distortion">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="25" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* FONDO GRAINIENT */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Grainient
          colors={isDark ? darkColors : lightColors}
          type="linear"
          angle={55}
          softness={1}
          flow={isMobile ? 0.4 : 0.8}
          scale={1}
          speed={isMobile || prefersReducedMotion ? 0 : 0.4}
          grainAmount={isMobile ? 0.04 : 0.1}
          grainSize={1}
          grainAnimated={!isMobile && !prefersReducedMotion}
          contrast={1.1}
          saturation={1.2}
          interactive={!isMobile && !prefersReducedMotion}
          stir={1}
          clickSwirl={!isMobile && !prefersReducedMotion}
          intro={!isMobile && !prefersReducedMotion}
          lightMode={!isDark}
          dpr={isMobile ? 1 : undefined}
        />
      </div>

      {/* CONTENIDO */}
      <div className="relative z-10">
        <Navbar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
        
        <Routes>
          <Route path="/" element={
            <>
              <Hero isDark={isDark} />
              <About isDark={isDark} />
              <TowerCollections isDark={isDark} />
              <Footer />
            </>
          } />
          {/* Ruta para el Dashboard */}
          <Route path="/proyecto/:id" element={<ProjectPage />} />
          {/* Ruta para el Menú Digital */}
          <Route path="/proyecto/food-delivery" element={<FoodMenuPage />} />
          <Route path="/proyecto/birthday-invite" element={<BirthdayInvitePage />} />
          <Route path="/proyecto/saas-platform" element={<SaaSPlatformPage />} />
        </Routes>
      </div>

      {showReturnNudge && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 z-[100] flex items-center gap-4 rounded-2xl border border-foreground/15 bg-background/95 p-4 text-foreground shadow-2xl backdrop-blur-md sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-md"
        >
          <p className="flex-1 text-sm leading-relaxed">{returnMessage}</p>
          <Link
            to={location.pathname === '/' ? '/#colecciones' : '/'}
            onClick={() => setShowReturnNudge(false)}
            className="shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-bold text-background transition-opacity hover:opacity-80"
          >
            {location.pathname === '/' ? 'Ver proyectos' : 'Volver al inicio'}
          </Link>
          <button
            type="button"
            onClick={() => setShowReturnNudge(false)}
            aria-label="Cerrar mensaje"
            className="absolute right-2 top-1 text-xl leading-none text-foreground/60 hover:text-foreground"
          >
            ×
          </button>
        </aside>
      )}
    </div>
  );
}

export default App;