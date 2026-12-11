import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Responsive, WidthProvider } from 'react-grid-layout/legacy';
import { motion } from 'framer-motion';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

const ProjectPage = () => {
  const { id } = useParams(); 
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const compactQuery = window.matchMedia('(max-width: 640px)');
    const updateCompactMode = () => setIsCompact(compactQuery.matches);
    compactQuery.addEventListener('change', updateCompactMode);
    return () => compactQuery.removeEventListener('change', updateCompactMode);
  }, []);

  const projectData = id === 'dashboard-fintech'
    ? {
        title: 'Dashboard Fintech',
        description: 'Un panel financiero diseñado para reunir ingresos, clientes, actividad y métricas clave en una experiencia clara e interactiva.',
      }
    : {
        title: 'Panel interactivo',
        description: 'Explora una demostración de producto digital con métricas visuales, actividad reciente y módulos que puedes reorganizar.',
      };

  const layouts = {
    lg: [
      { i: 'chart', x: 0, y: 0, w: 2, h: 2 },
      { i: 'calendar', x: 2, y: 0, w: 1, h: 2 },
      { i: 'transactions', x: 0, y: 2, w: 1, h: 2 },
      { i: 'table', x: 1, y: 2, w: 2, h: 2 },
    ],
    md: [
      { i: 'chart', x: 0, y: 0, w: 2, h: 2 },
      { i: 'calendar', x: 0, y: 2, w: 2, h: 2 },
      { i: 'transactions', x: 0, y: 4, w: 2, h: 2 },
      { i: 'table', x: 0, y: 6, w: 2, h: 2 },
    ],
    sm: [
      { i: 'chart', x: 0, y: 0, w: 1, h: 2 },
      { i: 'calendar', x: 0, y: 2, w: 1, h: 2 },
      { i: 'transactions', x: 0, y: 4, w: 1, h: 2 },
      { i: 'table', x: 0, y: 6, w: 1, h: 2 },
    ]
  };

  return (
    <div className="min-h-screen bg-[#061d21] text-foreground pt-24 pb-24 px-4 sm:px-6 md:px-12 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-foreground/50 hover:text-primary transition-colors mb-12">
          ← Volver al inicio
        </Link>

        <div className="mb-12">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-primary mb-3">Proyecto destacado · Fintech</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-4 text-white">{projectData.title}</h1>
          <p className="text-base md:text-xl leading-relaxed text-foreground/70 max-w-3xl">{projectData.description}</p>
          <p className="text-sm md:text-base text-primary font-bold mt-4">
            {isCompact ? 'Desliza para explorar los módulos.' : 'Arrastra y redimensiona los módulos para personalizar tu vista.'}
          </p>
        </div>

        <div className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0a0f14] mb-16 relative">
          <div className="h-10 bg-[#1a1a1a] flex items-center px-4 gap-2 border-b border-white/10">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            <div className="ml-4 flex-1 h-6 bg-black/50 rounded-md flex items-center px-3">
              <span className="text-[10px] text-gray-400 font-medium">https://app.anvid.com/{id}</span>
            </div>
          </div>

          <div className="p-4 md:p-8 relative min-h-[800px]">
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="flex justify-between items-center mb-8 relative z-10 pointer-events-none">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Hola, Alex 👋</h2>
                <p className="text-sm text-gray-400">Aquí está el resumen de hoy.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent p-[2px]">
                <div className="w-full h-full bg-[#0a0f14] rounded-full flex items-center justify-center text-sm font-bold text-white">A</div>
              </div>
            </div>

            <ResponsiveGridLayout className="layout relative z-10" layouts={layouts} breakpoints={{ lg: 1024, md: 768, sm: 640, xs: 480, xxs: 0 }} cols={{ lg: 3, md: 2, sm: 1, xs: 1, xxs: 1 }} rowHeight={isCompact ? 135 : 180} isDraggable={!isCompact} isResizable={!isCompact} resizeHandles={['se']} compactType="vertical" margin={isCompact ? [12, 12] : [20, 20]} draggableHandle=".drag-handle">
              
              <div key="chart" className="bg-[#0f151c] border border-white/10 rounded-xl p-5 flex flex-col shadow-lg group relative">
                <div className="drag-handle cursor-grab active:cursor-grabbing flex justify-between items-center mb-2">
                  <h3 className="text-lg font-bold text-white pointer-events-none">Ingresos Mensuales</h3>
                </div>
                <div className="flex-1 w-full relative pointer-events-none mt-4 overflow-hidden">
                  <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                    <defs><linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#86dbea" stopOpacity="0.3"/><stop offset="100%" stopColor="#86dbea" stopOpacity="0"/></linearGradient></defs>
                    <motion.path initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} d="M 0 130 C 50 120, 80 50, 120 60 S 180 120, 220 100 S 280 20, 320 30 S 400 80, 500 40 L 500 150 L 0 150 Z" fill="url(#chartGradient)" />
                    <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: "easeInOut" }} d="M 0 130 C 50 120, 80 50, 120 60 S 180 120, 220 100 S 280 20, 320 30 S 400 80, 500 40" fill="none" stroke="#86dbea" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              <div key="calendar" className="bg-[#0f151c] border border-white/10 rounded-xl p-5 flex flex-col shadow-lg group relative">
                <div className="drag-handle cursor-grab active:cursor-grabbing flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white pointer-events-none">Agosto 2024</h3>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs pointer-events-none flex-1 overflow-hidden">
                  {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((day, index) => <div key={`${day}-${index}`} className="text-gray-500 font-medium py-1">{day}</div>)}
                  {Array.from({ length: 31 }).map((_, i) => (
                    <div key={i} className={`flex items-center justify-center h-7 w-7 mx-auto rounded-full text-[11px] ${i === 14 ? 'bg-primary text-black font-bold' : 'text-gray-300'}`}>{i + 1}</div>
                  ))}
                </div>
              </div>

              <div key="table" className="bg-[#0f151c] border border-white/10 rounded-xl p-5 flex flex-col shadow-lg group relative">
                <div className="drag-handle cursor-grab active:cursor-grabbing flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white pointer-events-none">Clientes Recientes</h3>
                </div>
                <div className="flex-1 overflow-y-auto hide-scrollbar pointer-events-none">
                  <table className="w-full text-left text-sm">
                    <thead className="text-xs text-gray-500 border-b border-white/10">
                      <tr><th className="pb-3 font-medium">Cliente</th><th className="pb-3 font-medium">Estado</th><th className="pb-3 font-medium text-right">Monto</th></tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {[{ name: 'Acme Corp', email: 'john@acme.com', status: 'Activo', amount: '$4,500' }, { name: 'Globex Inc', email: 'sarah@globex.com', status: 'Pendiente', amount: '$2,200' }, { name: 'Soylent Co', email: 'mike@soylent.com', status: 'Activo', amount: '$8,100' }].map((client, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="py-3"><p className="font-medium text-white">{client.name}</p><p className="text-[10px] text-gray-500">{client.email}</p></td>
                          <td className="py-3"><span className={`text-[10px] px-2 py-1 rounded-full ${client.status === 'Activo' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>{client.status}</span></td>
                          <td className="py-3 text-right font-medium text-white">{client.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div key="transactions" className="bg-[#0f151c] border border-white/10 rounded-xl p-5 flex flex-col shadow-lg group relative">
                <div className="drag-handle cursor-grab active:cursor-grabbing flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white pointer-events-none">Movimientos</h3>
                </div>
                <div className="flex flex-col gap-3 flex-1 overflow-y-auto hide-scrollbar pointer-events-none">
                  {[{ name: 'Stripe Payout', date: 'Hoy', amount: '+$1,200', positive: true }, { name: 'Figma Pro', date: 'Hoy', amount: '-$15', positive: false }, { name: 'AWS Server', date: 'Ayer', amount: '-$240', positive: false }].map((tx, i) => (
                    <div key={i} className="flex items-center justify-between p-2 hover:bg-white/5 rounded-lg">
                      <div className="flex flex-col"><p className="text-sm font-medium text-white">{tx.name}</p><p className="text-[10px] text-gray-500">{tx.date}</p></div>
                      <span className={`text-sm font-bold ${tx.positive ? 'text-green-400' : 'text-white'}`}>{tx.amount}</span>
                    </div>
                  ))}
                </div>
              </div>

            </ResponsiveGridLayout>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-12 border-t border-white/10">
          <h3 className="text-2xl font-bold text-white mb-6">¿Te gusta este nivel de detalle?</h3>
          <a href="mailto:hola@anvid.com?subject=Cotización" className="group relative inline-flex items-center justify-center gap-3 bg-primary text-background px-12 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(134,219,234,0.3)]">
            COTIZAR PROYECTO <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .react-grid-item > .react-resizable-handle { position: absolute; width: 24px; height: 24px; bottom: 0; right: 0; cursor: se-resize; z-index: 50; background: rgba(134, 219, 234, 0.1); border-bottom-right-radius: 12px; transition: background 0.2s; }
        .react-grid-item > .react-resizable-handle:hover { background: rgba(134, 219, 234, 0.3); }
        .react-grid-item > .react-resizable-handle::after { content: ""; position: absolute; right: 4px; bottom: 4px; width: 10px; height: 10px; border-right: 2px solid #86dbea; border-bottom: 2px solid #86dbea; border-radius: 1px; }
        .react-grid-item.react-grid-placeholder { background: rgba(134, 219, 234, 0.1); border: 2px dashed rgba(134, 219, 234, 0.4); border-radius: 12px; z-index: 2; user-select: none; }
      `}</style>
    </div>
  );
};

export default ProjectPage;