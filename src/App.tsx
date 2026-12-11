import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TowerCollections from './components/TowerCollections';
import Footer from './components/Footer';
import ProjectPage from './pages/ProjectPage';
import FoodMenuPage from './pages/FoodMenuPage'; // <-- Importar
import BirthdayInvitePage from './pages/BirthdayInvitePage'; // <-- Añadir
import SaaSPlatformPage from './pages/SaaSPlatformPage'; // <-- Importar
import Grainient from '@/components/Grainient'; 

function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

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
        <Grainient colors={isDark ? darkColors : lightColors} type="linear" angle={55} softness={1} flow={0.8} scale={1} speed={0.4} grainAmount={0.1} grainSize={1} grainAnimated={true} contrast={1.1} saturation={1.2} interactive={true} stir={1} clickSwirl={true} intro={true} lightMode={!isDark} />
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
    </div>
  );
}

export default App;