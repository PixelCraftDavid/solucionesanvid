import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

const BirthdayInvitePage = () => {
  const [isLoading, setIsLoading] = useState(true);

  // URL actualizada con el enlace que proporcionaste
  const liveUrl = "https://invitaciones-qh99.vercel.app/?invite=cee1b471-4852-4483-b996-6a25bee49b69";

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-24 px-4 md:px-12 font-sans overflow-hidden">
      
      <div className="max-w-7xl mx-auto relative z-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#ff4d4d] transition-colors mb-8">
          ← Volver a ANVID
        </Link>

        <section className="mb-10 max-w-3xl">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#ff8aa0] mb-3">Proyecto destacado · Eventos</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">Una invitación digital hecha para celebrar</h1>
          <p className="text-sm md:text-lg leading-relaxed text-gray-400">
            Una experiencia personalizada para compartir los detalles de un cumpleaños de forma especial. La invitación reúne diseño, información del evento y acceso directo desde cualquier dispositivo.
          </p>
        </section>

        {/* VENTANA MAC */}
        <div className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-[#0f0a08] relative flex flex-col h-[70svh] min-h-[480px] md:h-[85vh]">
          
          {/* TOP BAR MAC */}
          <div className="h-10 bg-[#1a1412] flex items-center px-4 gap-2 border-b border-white/5 relative z-50 shrink-0">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            
            {/* Barra de URL Ficticia (Demo) */}
            <div className="ml-4 flex-1 h-6 bg-black/40 rounded-md flex items-center px-3">
              <span className="text-[10px] text-gray-400 font-mono tracking-widest flex items-center gap-2">
                <ShieldCheck size={12} className="text-green-500" /> 
                anvid.app/demo/invitacion-erika
              </span>
            </div>
          </div>

          {/* CONTENEDOR DEL IFRAME (Muestra tu página real) */}
          <div className="flex-1 relative bg-[#2c0613]">
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a040a] z-10">
                <div className="w-10 h-10 border-4 border-[#f8d8e0]/20 border-t-[#f8d8e0] rounded-full animate-spin mb-4"></div>
                <p className="text-[#f8d8e0] text-sm font-bold tracking-widest uppercase animate-pulse">Cargando demo interactivo...</p>
              </div>
            )}
            
            <iframe 
              src={liveUrl} 
              title="Invitación Digital"
              className="w-full h-full border-none"
              onLoad={() => setIsLoading(false)}
              allow="fullscreen"
            />
          </div>

        </div>

        {/* CTA DE ANVID */}
        <div className="flex flex-col items-center justify-center py-12 mt-12 border-t border-white/10">
          <h3 className="text-2xl font-bold text-white mb-6">¿Quieres una experiencia así para tu evento?</h3>
          <a href="mailto:hola@anvid.com" className="bg-[#ff4d4d] text-black px-12 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,77,77,0.3)] flex items-center gap-2">
            COTIZAR INVITACIÓN <ArrowUpRight size={20} />
          </a>
        </div>

      </div>
    </div>
  );
};

export default BirthdayInvitePage;