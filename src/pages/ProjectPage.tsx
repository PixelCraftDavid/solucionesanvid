import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Responsive, WidthProvider } from 'react-grid-layout/legacy';
import { motion } from 'framer-motion';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { Database, Bell, CreditCard, Smartphone, Edit3, ShieldCheck, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const ResponsiveGridLayout = WidthProvider(Responsive);

const ProjectPage = () => {
  const { id } = useParams(); 

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projectData = {
    title: id === 'dashboard-fintech' ? 'Fintech Dashboard' : 'Project Preview',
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

  const features = [
    { icon: <Database size={18} />, title: "Base de Datos en Tiempo Real", desc: "Conectado a Supabase/PostgreSQL con actualizaciones instantáneas." },
    { icon: <Edit3 size={18} />, title: "100% Editable y Arrastrable", desc: "Los usuarios pueden personalizar su tablero y guardar posiciones." },
    { icon: <CreditCard size={18} />, title: "Pasarela de Pagos", desc: "Integración lista con Stripe para cobros y suscripciones." },
    { icon: <Bell size={18} />, title: "Notificaciones Automáticas", desc: "Alertas por correo o push cuando entra dinero o hay movimientos." },
    { icon: <Smartphone size={18} />, title: "Compatible con Todo", desc: "Diseño responsivo perfecto en PC, tablet y celular." },
    { icon: <ShieldCheck size={18} />, title: "Seguridad y Roles", desc: "Autenticación protegida y niveles de acceso para tu equipo." },
  ];

  return (
    <div className="min-h-screen bg-[#061d21] text-foreground pt-24 pb-24 px-6 md:px-12 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-foreground/50 hover:text-primary transition-colors mb-12">
          ← Volver al inicio
        </Link>

        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 text-white">{projectData.title}</h1>
          <p className="text-xl text-foreground/60 max-w-2xl">
            Un vistazo a la interfaz. 
            <span className="text-primary font-bold ml-2">Arrastra y redimensiona los módulos.</span>
          </p>
        </div>

        {/* DEMO INTERACTIVA */}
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

            <ResponsiveGridLayout className="layout relative z-10" layouts={layouts} breakpoints={{ lg: 1024, md: 768, sm: 640, xs: 480, xxs: 0 }} cols={{ lg: 3, md: 2, sm: 1, xs: 1, xxs: 1 }} rowHeight={180} isDraggable={true} isResizable={true} resizeHandles={['se']} compactType="vertical" margin={[20, 20]} draggableHandle=".drag-handle">
              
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
                  {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map(day => <div key={day} className="text-gray-500 font-medium py-1">{day}</div>)}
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

        {/* NUEVA SECCIÓN: LO QUE INCLUYE ESTE PROYECTO */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-primary text-xs font-bold uppercase tracking-widest">¿Qué puede traer tu Dashboard?</span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mt-2">Tecnología lista para escalar</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA DE ALTA CONVERSIÓN */}
        <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-transparent border border-primary/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl md:text-4xl font-black text-white mb-2">¿Quieres un sistema así para tu negocio?</h3>
            <p className="text-zinc-400">Te lo construimos 100% a medida, con base de datos, pagos y control total.</p>
          </div>
          <a href="mailto:angelid10293@gmail.com?subject=Cotización%20Dashboard%20Fintech" className="shrink-0 bg-primary text-background px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(134,219,234,0.3)] flex items-center gap-2">
            COTIZAR MI PROYECTO <ArrowUpRight size={20} />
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