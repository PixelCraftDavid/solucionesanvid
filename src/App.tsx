import { startTransition, useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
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
  const [themeWipe, setThemeWipe] = useState<{ x: number; y: number; diameter: number; targetDark: boolean } | null>(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const location = useLocation();

  const pageTitles: Record<string, string> = {
    '/': 'ANVID | Soluciones Digitales',
    '/proyecto/dashboard-fintech': 'Dashboard Fintech | ANVID',
    '/proyecto/ecommerce-store': 'Proyecto Interactivo | ANVID',
    '/proyecto/food-delivery': 'Menú Digital Ruota | ANVID',
    '/proyecto/birthday-invite': 'Invitación Digital | ANVID',
    '/proyecto/saas-platform': 'Ixmiplace | ANVID',
  };
  const pageTitle = pageTitles[location.pathname] ?? 'Proyectos Digitales | ANVID';

  const toggleTheme = (origin: { x: number; y: number }) => {
    if (themeWipe) return;
    const targetDark = !isDark;
    if (prefersReducedMotion) {
      setIsDark(targetDark);
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const farthestCorner = Math.max(
      Math.hypot(origin.x, origin.y),
      Math.hypot(width - origin.x, origin.y),
      Math.hypot(origin.x, height - origin.y),
      Math.hypot(width - origin.x, height - origin.y)
    );

    setThemeWipe({
      ...origin,
      diameter: Math.ceil(farthestCorner * 2.05),
      targetDark,
    });
  };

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

  // Solo cambia el título de la pestaña según la ruta
  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  // Solo cambia el título cuando la pestaña está oculta / visible (sin avisos)
  useEffect(() => {
    const handleVisibilityChange = () => {
      document.title = document.hidden ? '¡Te esperamos! | ANVID' : pageTitle;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [pageTitle]);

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
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        
        <Routes>
          <Route path="/" element={
            <>
              <Hero isDark={isDark} />
              <About isDark={isDark} />
              <TowerCollections />
              <Footer />
            </>
          } />

          {/* Rutas específicas */}
          <Route path="/proyecto/food-delivery" element={<FoodMenuPage />} />
          <Route path="/proyecto/birthday-invite" element={<BirthdayInvitePage />} />
          <Route path="/proyecto/saas-platform" element={<SaaSPlatformPage />} />

          {/* Ruta dinámica */}
          <Route path="/proyecto/:id" element={<ProjectPage />} />
        </Routes>
      </div>

      {themeWipe && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
        >
          <motion.div
            className="absolute rounded-full will-change-transform"
            style={{
              left: themeWipe.x - themeWipe.diameter / 2,
              top: themeWipe.y - themeWipe.diameter / 2,
              width: themeWipe.diameter,
              height: themeWipe.diameter,
              backgroundColor: themeWipe.targetDark ? '#061d21' : '#F5F5F7',
              transformOrigin: 'center',
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() => {
              document.documentElement.classList.toggle('dark', themeWipe.targetDark);
              startTransition(() => setIsDark(themeWipe.targetDark));
              setThemeWipe(null);
            }}
          />
        </motion.div>
      )}

    </div>
  );
}

export default App;