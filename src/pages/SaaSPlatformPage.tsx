import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Responsive, WidthProvider } from 'react-grid-layout/legacy';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { 
  LayoutDashboard, Users, Settings, CreditCard, Search, Bell, 
  ArrowUpRight, Plus, GripVertical, ExternalLink, TrendingUp, TrendingDown,
  Download, ShieldCheck, Mail, Calendar, DollarSign, Activity,
  Database, Lock, Zap, Globe
} from 'lucide-react';

const ResponsiveGridLayout = WidthProvider(Responsive);

const saasFeatures = [
  {
    icon: <Database size={18} />,
    title: 'Base de Datos Escalable',
    desc: 'Usuarios, equipos, tareas y facturación guardados en la nube con Supabase/PostgreSQL en tiempo real.'
  },
  {
    icon: <Lock size={18} />,
    title: 'Autenticación y Roles',
    desc: 'Login seguro con protección de rutas y permisos diferenciados por usuario o equipo.'
  },
  {
    icon: <CreditCard size={18} />,
    title: 'Suscripciones Recurrentes',
    desc: 'Cobros automáticos integrados con Stripe y gestión de planes y facturación.'
  },
  {
    icon: <Bell size={18} />,
    title: 'Notificaciones Push/Email',
    desc: 'Avisos automáticos de pagos, nuevas tareas, cambios de equipo y actividad importante.'
  },
  {
    icon: <Zap size={18} />,
    title: 'Interfaz Arrastrable',
    desc: 'Tableros Kanban y widgets 100% editables y redimensionables por el usuario final.'
  },
  {
    icon: <Globe size={18} />,
    title: 'Listo para Producción',
    desc: 'Desplegado en Vercel con dominio propio, HTTPS y optimizado para máxima velocidad.'
  },
];

const SaaSPlatformPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 pt-24 pb-24 px-4 md:px-12 font-sans overflow-hidden">
      
      <div className="max-w-7xl mx-auto relative z-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-indigo-400 transition-colors mb-8">
          ← Volver a ANVID
        </Link>

        <section className="mb-10 max-w-3xl">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-indigo-400 mb-3">Proyecto destacado · SaaS</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">Ixmiplace: herramientas para equipos que avanzan</h1>
          <p className="text-sm md:text-lg leading-relaxed text-zinc-400">
            Una plataforma de gestión que reúne métricas, tareas, equipos y facturación en un solo espacio. Esta demo muestra cómo una interfaz consistente puede hacer más sencillos los flujos de trabajo diarios.
          </p>
        </section>

        {/* VENTANA MAC */}
        <div className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(99,102,241,0.15)] bg-[#0c0c10] relative flex flex-col h-[75svh] min-h-[560px] md:h-[85vh]">
          
          {/* TOP BAR MAC */}
          <div className="h-10 bg-[#121217] flex items-center px-4 gap-2 border-b border-white/5 relative z-50 shrink-0">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            <div className="ml-4 flex-1 flex justify-center">
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">ixmiplace · saas platform</span>
            </div>
          </div>

          {/* INTERFAZ SAAS */}
          <div className="flex-1 flex overflow-hidden">
            
            {/* SIDEBAR IZQUIERDA (Escritorio) */}
            <div className="w-64 bg-[#0c0c10] border-r border-white/5 flex flex-col hidden md:flex shrink-0 z-40">
              <div className="p-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-black text-white shadow-lg shadow-indigo-500/20">
                  i
                </div>
                <span className="font-bold text-lg tracking-tight text-white">Ixmiplace</span>
              </div>
              
              <div className="flex-1 px-4 flex flex-col gap-1.5 mt-2">
                <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors text-left ${activeTab === 'dashboard' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
                  <LayoutDashboard size={18} /> Dashboard
                </button>
                <button onClick={() => setActiveTab('teams')} className={`px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors text-left ${activeTab === 'teams' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
                  <Users size={18} /> Equipos
                </button>
                <button onClick={() => setActiveTab('billing')} className={`px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors text-left ${activeTab === 'billing' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
                  <CreditCard size={18} /> Facturación
                </button>
                
                <div className="mt-8 mb-2 px-4 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Workspaces</div>
                <div className="px-4 py-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg flex items-center gap-3 cursor-pointer transition-colors">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Design Team
                </div>
                <div className="px-4 py-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg flex items-center gap-3 cursor-pointer transition-colors">
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div> Engineering
                </div>

                <button onClick={() => setActiveTab('settings')} className={`px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors mt-auto text-left ${activeTab === 'settings' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
                  <Settings size={18} /> Ajustes
                </button>
              </div>
            </div>

            {/* CONTENIDO PRINCIPAL DERECHA */}
            <div className="flex-1 flex flex-col overflow-hidden bg-[#09090b]">
              
              {/* HEADER INTERNO */}
              <div className="h-16 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#09090b]/80 backdrop-blur-md shrink-0">
                <div className="flex items-center gap-4">
                  <Search size={18} className="text-zinc-500" />
                  <input type="text" placeholder="Buscar..." className="bg-transparent border-none outline-none text-sm text-zinc-200 placeholder-zinc-600 w-32 md:w-64" />
                </div>
                <div className="flex items-center gap-4">
                  <a href="https://ixmiplace.vercel.app/login" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all">
                    Visitar Ixmiplace <ExternalLink size={14} />
                  </a>
                  <Bell size={18} className="text-zinc-400 cursor-pointer" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 flex items-center justify-center text-xs font-bold text-black cursor-pointer">
                    JD
                  </div>
                </div>
              </div>

              {/* NAVEGACIÓN MÓVIL */}
              <div className="md:hidden flex overflow-x-auto border-b border-white/5 bg-[#09090b] shrink-0 hide-scrollbar">
                <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === 'dashboard' ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-zinc-500 hover:text-zinc-300'}`}>
                  <LayoutDashboard size={16} /> Dashboard
                </button>
                <button onClick={() => setActiveTab('teams')} className={`flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === 'teams' ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-zinc-500 hover:text-zinc-300'}`}>
                  <Users size={16} /> Equipos
                </button>
                <button onClick={() => setActiveTab('billing')} className={`flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === 'billing' ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-zinc-500 hover:text-zinc-300'}`}>
                  <CreditCard size={16} /> Facturación
                </button>
                <button onClick={() => setActiveTab('settings')} className={`flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === 'settings' ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-zinc-500 hover:text-zinc-300'}`}>
                  <Settings size={16} /> Ajustes
                </button>
              </div>

              {/* VISTAS DINÁMICAS */}
              <div className="flex-1 overflow-hidden relative bg-[#09090b]">
                
                <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                <AnimatePresence mode="wait">
                  
                  {/* VISTA: DASHBOARD */}
                  {activeTab === 'dashboard' && (
                    <motion.div key="dashboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="relative z-10 p-4 md:p-8 h-full overflow-y-auto custom-scrollbar">
                      
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                          <h2 className="text-3xl font-black text-white tracking-tight">Overview</h2>
                          <p className="text-zinc-500 text-sm mt-1">Aquí tienes el resumen de tu plataforma.</p>
                        </div>
                        <div className="flex items-center gap-3 w-full md:w-auto">
                          <button className="flex-1 md:flex-none justify-center flex items-center gap-2 bg-white/5 border border-white/10 text-zinc-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                            <Calendar size={16} /> 30 días
                          </button>
                          <button className="flex-1 md:flex-none justify-center flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-600 transition-colors shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                            <Download size={16} /> Exportar
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
                        <div className="bg-[#121217] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <p className="text-zinc-400 text-sm font-medium mb-1">Ingresos (MRR)</p>
                              <h3 className="text-3xl md:text-4xl font-black text-white">$84,254.00</h3>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                              <DollarSign size={20} />
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="flex items-center gap-1 text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md font-bold"><TrendingUp size={14} /> +14.5%</span>
                          </div>
                          <svg className="absolute bottom-0 left-0 w-full h-12 opacity-30 text-indigo-500" viewBox="0 0 100 30" preserveAspectRatio="none">
                            <path d="M0 25 Q 10 20, 20 22 T 40 15 T 60 18 T 80 10 T 100 5 L 100 30 L 0 30 Z" fill="currentColor" />
                          </svg>
                        </div>

                        <div className="bg-[#121217] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <p className="text-zinc-400 text-sm font-medium mb-1">Usuarios Activos</p>
                              <h3 className="text-3xl md:text-4xl font-black text-white">12,450</h3>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
                              <Users size={20} />
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="flex items-center gap-1 text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md font-bold"><TrendingUp size={14} /> +8.2%</span>
                          </div>
                          <svg className="absolute bottom-0 left-0 w-full h-12 opacity-30 text-purple-500" viewBox="0 0 100 30" preserveAspectRatio="none">
                            <path d="M0 20 Q 10 25, 20 15 T 40 20 T 60 10 T 80 15 T 100 2 L 100 30 L 0 30 Z" fill="currentColor" />
                          </svg>
                        </div>

                        <div className="bg-[#121217] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <p className="text-zinc-400 text-sm font-medium mb-1">Cancelaciones</p>
                              <h3 className="text-3xl md:text-4xl font-black text-white">1.2%</h3>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400">
                              <Activity size={20} />
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="flex items-center gap-1 text-rose-400 bg-rose-400/10 px-2 py-1 rounded-md font-bold"><TrendingDown size={14} /> -0.3%</span>
                          </div>
                          <svg className="absolute bottom-0 left-0 w-full h-12 opacity-30 text-rose-500" viewBox="0 0 100 30" preserveAspectRatio="none">
                            <path d="M0 10 Q 10 15, 20 10 T 40 20 T 60 15 T 80 25 T 100 28 L 100 30 L 0 30 Z" fill="currentColor" />
                          </svg>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
                        <div className="lg:col-span-2 bg-[#121217] border border-white/5 rounded-2xl p-6">
                          <div className="flex justify-between items-center mb-6 md:mb-8">
                            <div>
                              <h3 className="font-bold text-lg text-white">Crecimiento</h3>
                              <p className="text-xs text-zinc-500 mt-1">Ingresos brutos 30 días.</p>
                            </div>
                          </div>
                          <div className="h-48 md:h-64 w-full relative">
                            <svg viewBox="0 0 800 250" className="w-full h-full absolute inset-0 z-10" preserveAspectRatio="none">
                              <defs>
                                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4"/>
                                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0"/>
                                </linearGradient>
                              </defs>
                              <motion.path initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} d="M 0 200 C 100 180, 150 100, 250 120 S 400 220, 500 150 S 650 50, 800 60 L 800 250 L 0 250 Z" fill="url(#areaGradient)" />
                              <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: "easeInOut" }} d="M 0 200 C 100 180, 150 100, 250 120 S 400 220, 500 150 S 650 50, 800 60" fill="none" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" />
                            </svg>
                          </div>
                        </div>

                        <div className="bg-[#121217] border border-white/5 rounded-2xl p-6 flex flex-col">
                          <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg text-white">Actividad</h3>
                          </div>
                          
                          <div className="flex-1 flex flex-col gap-5 overflow-y-auto custom-scrollbar pr-2">
                            {[
                              { name: 'María Gómez', action: 'Plan Pro', time: '2 min', type: 'sus' },
                              { name: 'Carlos Ruiz', action: 'Actualizó pago', time: '15 min', type: 'pay' },
                              { name: 'Ana Silva', action: 'Nuevo proyecto', time: '1 hr', type: 'pro' },
                              { name: 'John Doe', action: 'Canceló plan', time: '2 hr', type: 'can' },
                            ].map((item, i) => (
                              <div key={i} className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0
                                  ${item.type === 'sus' ? 'bg-emerald-500/20 text-emerald-400' : 
                                    item.type === 'pay' ? 'bg-indigo-500/20 text-indigo-400' : 
                                    item.type === 'can' ? 'bg-rose-500/20 text-rose-400' : 
                                    'bg-purple-500/20 text-purple-400'}`}>
                                  {item.name.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-zinc-200 truncate">{item.name}</p>
                                  <p className="text-[10px] text-zinc-500 truncate">{item.action}</p>
                                </div>
                                <span className="text-[10px] text-zinc-600 whitespace-nowrap">{item.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* VISTA: EQUIPOS */}
                  {activeTab === 'teams' && (
                    <motion.div key="teams" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="relative z-10 h-full flex flex-col p-4 md:p-8">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 shrink-0 gap-4">
                        <div>
                          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-1">Design Sprint 01</h2>
                          <p className="text-zinc-500 text-xs md:text-sm">Arrastra las tarjetas entre columnas.</p>
                        </div>
                        <button className="w-full md:w-auto justify-center bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                          <Plus size={16} /> Nueva Tarea
                        </button>
                      </div>

                      <div className="relative flex-1 bg-[#0c0c10] rounded-2xl border border-white/5 overflow-hidden flex flex-col">
                        <div className="absolute inset-0 hidden md:grid grid-cols-3 gap-[20px] p-[20px] pointer-events-none z-0">
                          <div className="bg-white/[0.02] border border-white/5 rounded-2xl h-full flex flex-col"><div className="h-[60px] px-4 flex justify-between items-center border-b border-white/5"><h3 className="font-bold text-zinc-400 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-zinc-500"></div> Por Hacer</h3></div></div>
                          <div className="bg-white/[0.02] border border-white/5 rounded-2xl h-full flex flex-col"><div className="h-[60px] px-4 flex justify-between items-center border-b border-white/5"><h3 className="font-bold text-zinc-400 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-indigo-500"></div> En Progreso</h3></div></div>
                          <div className="bg-white/[0.02] border border-white/5 rounded-2xl h-full flex flex-col"><div className="h-[60px] px-4 flex justify-between items-center border-b border-white/5"><h3 className="font-bold text-zinc-400 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Completado</h3></div></div>
                        </div>

                        <div className="relative z-10 flex-1 overflow-y-auto custom-scrollbar p-4 md:p-0">
                          <ResponsiveGridLayout
                            className="layout min-h-full"
                            layouts={{
                              lg: [{ i: 'task1', x: 0, y: 0, w: 1, h: 2, minW: 1, minH: 2 }, { i: 'task2', x: 0, y: 2, w: 1, h: 2, minW: 1, minH: 2 }, { i: 'task3', x: 1, y: 0, w: 1, h: 2, minW: 1, minH: 2 }],
                              md: [{ i: 'task1', x: 0, y: 0, w: 1, h: 2 }, { i: 'task2', x: 0, y: 2, w: 1, h: 2 }, { i: 'task3', x: 1, y: 0, w: 1, h: 2 }],
                              sm: [{ i: 'task1', x: 0, y: 0, w: 1, h: 2 }, { i: 'task2', x: 0, y: 2, w: 1, h: 2 }, { i: 'task3', x: 0, y: 4, w: 1, h: 2 }]
                            }}
                            breakpoints={{ lg: 1024, md: 768, sm: 640, xs: 480, xxs: 0 }}
                            cols={{ lg: 3, md: 3, sm: 1, xs: 1, xxs: 1 }}
                            rowHeight={110}
                            margin={[20, 20]}
                            containerPadding={[0, 0]}
                            isDraggable={true}
                            isResizable={true}
                            resizeHandles={['se']}
                            compactType="vertical"
                            draggableHandle=".drag-handle"
                          >
                            <div key="task1" className="bg-[#121217] border border-white/10 rounded-xl flex flex-col shadow-lg group relative overflow-hidden h-full">
                              <div className="p-4 flex-1 flex flex-col">
                                <div className="drag-handle cursor-grab active:cursor-grabbing flex justify-between items-start mb-3"><span className="bg-indigo-500/20 text-indigo-400 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider pointer-events-none">Diseño UI</span><GripVertical size={16} className="text-zinc-600 group-hover:text-zinc-400 transition-colors pointer-events-none" /></div>
                                <h4 className="font-bold text-white mb-2 leading-tight pointer-events-none">Crear sistema de diseño para Ixmiplace</h4>
                                <p className="text-xs text-zinc-500 mb-4 line-clamp-3 pointer-events-none">Definir paleta de colores, tipografía y componentes base.</p>
                                <div className="mt-auto flex justify-between items-center pointer-events-none"><div className="flex -space-x-2"><div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#121217]"></div><div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-[#121217]"></div></div><span className="text-[10px] text-zinc-500 font-medium">12 Oct</span></div>
                              </div>
                            </div>
                            <div key="task2" className="bg-[#121217] border border-white/10 rounded-xl flex flex-col shadow-lg group relative overflow-hidden h-full">
                              <div className="p-4 flex-1 flex flex-col">
                                <div className="drag-handle cursor-grab active:cursor-grabbing flex justify-between items-start mb-3"><span className="bg-orange-500/20 text-orange-400 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider pointer-events-none">Research</span><GripVertical size={16} className="text-zinc-600 group-hover:text-zinc-400 transition-colors pointer-events-none" /></div>
                                <h4 className="font-bold text-white mb-2 leading-tight pointer-events-none">Entrevistas con usuarios beta</h4>
                                <p className="text-xs text-zinc-500 mb-4 line-clamp-3 pointer-events-none">Agendar 5 llamadas para validar el nuevo flujo de pago.</p>
                                <div className="mt-auto flex justify-between items-center pointer-events-none"><div className="flex -space-x-2"><div className="w-6 h-6 rounded-full bg-cyan-500 border-2 border-[#121217]"></div></div><span className="text-[10px] text-zinc-500 font-medium">14 Oct</span></div>
                              </div>
                            </div>
                            <div key="task3" className="bg-[#121217] border border-indigo-500/30 rounded-xl flex flex-col shadow-[0_0_15px_rgba(99,102,241,0.1)] group relative overflow-hidden h-full">
                              <div className="p-4 flex-1 flex flex-col">
                                <div className="drag-handle cursor-grab active:cursor-grabbing flex justify-between items-start mb-3"><span className="bg-purple-500/20 text-purple-400 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider pointer-events-none">Desarrollo</span><GripVertical size={16} className="text-zinc-600 group-hover:text-zinc-400 transition-colors pointer-events-none" /></div>
                                <h4 className="font-bold text-white mb-2 leading-tight pointer-events-none">Integrar pasarela de pagos Stripe</h4>
                                <p className="text-xs text-zinc-500 mb-4 line-clamp-3 pointer-events-none">Conectar webhooks y sistema de suscripciones.</p>
                                <div className="mt-auto flex justify-between items-center pointer-events-none"><div className="flex -space-x-2"><div className="w-6 h-6 rounded-full bg-indigo-500 border-2 border-[#121217]"></div><div className="w-6 h-6 rounded-full bg-rose-500 border-2 border-[#121217]"></div></div><span className="text-[10px] text-indigo-400 font-bold">Hoy</span></div>
                              </div>
                            </div>
                          </ResponsiveGridLayout>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* VISTA: FACTURACIÓN */}
                  {activeTab === 'billing' && (
                    <motion.div key="billing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="relative z-10 p-4 md:p-8 h-full overflow-y-auto custom-scrollbar">
                      <h2 className="text-2xl md:text-3xl font-black text-white mb-6">Historial de Facturación</h2>
                      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-x-auto">
                        <table className="w-full text-left text-sm min-w-[600px]">
                          <thead className="bg-white/5 border-b border-white/10 text-zinc-400">
                            <tr>
                              <th className="p-4 font-medium">Factura</th>
                              <th className="p-4 font-medium">Fecha</th>
                              <th className="p-4 font-medium">Estado</th>
                              <th className="p-4 font-medium">Monto</th>
                              <th className="p-4 font-medium">Acción</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {[1, 2, 3, 4].map((item) => (
                              <tr key={item} className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-mono text-zinc-300">#INV-2024-00{item}</td>
                                <td className="p-4 text-zinc-400">01 Oct, 2024</td>
                                <td className="p-4"><span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-md">Pagado</span></td>
                                <td className="p-4 font-bold">$2,500.00</td>
                                <td className="p-4"><button className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 text-xs font-bold"><Download size={14} /> PDF</button></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  )}

                  {/* VISTA: AJUSTES */}
                  {activeTab === 'settings' && (
                    <motion.div key="settings" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="relative z-10 p-4 md:p-8 h-full overflow-y-auto custom-scrollbar max-w-2xl">
                      <h2 className="text-2xl md:text-3xl font-black text-white mb-6">Ajustes de la Cuenta</h2>
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><ShieldCheck size={18} className="text-indigo-400"/> Seguridad</h3>
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                          <div>
                            <p className="font-medium text-zinc-200">Autenticación de dos pasos</p>
                            <p className="text-xs text-zinc-500">Añade una capa extra de seguridad.</p>
                          </div>
                          <div className="w-12 h-6 bg-indigo-500 rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
                        </div>
                        <div className="flex items-center justify-between py-3">
                          <div>
                            <p className="font-medium text-zinc-200">Notificaciones por correo</p>
                            <p className="text-xs text-zinc-500">Recibe alertas de facturación.</p>
                          </div>
                          <div className="w-12 h-6 bg-white/10 rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-4 h-4 bg-zinc-400 rounded-full"></div></div>
                        </div>
                      </div>
                      
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Mail size={18} className="text-indigo-400"/> Perfil</h3>
                        <div className="flex flex-col gap-4">
                          <div>
                            <label className="text-xs text-zinc-500 mb-1 block">Nombre</label>
                            <input type="text" defaultValue="John Doe" className="w-full bg-[#09090b] border border-white/10 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-indigo-500 transition-colors" />
                          </div>
                          <div>
                            <label className="text-xs text-zinc-500 mb-1 block">Correo</label>
                            <input type="email" defaultValue="john@ixmiplace.com" className="w-full bg-[#09090b] border border-white/10 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-indigo-500 transition-colors" />
                          </div>
                          <button className="bg-indigo-500 text-white px-6 py-2 rounded-lg font-bold self-start hover:bg-indigo-600 transition-colors mt-2">Guardar Cambios</button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* NUEVA SECCIÓN: QUÉ PUEDE TRAER ESTE SAAS */}
        {/* ========================================================= */}
        <div className="mt-20 mb-16">
          <div className="text-center mb-10">
            <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">
              Arquitectura SaaS real
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mt-2">
              Todo lo que necesita tu plataforma
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto mt-3">
              No es solo una interfaz bonita: es un producto completo listo para captar usuarios, cobrar suscripciones y escalar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {saasFeatures.map((f, i) => (
              <div 
                key={i} 
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* CTA DE ALTA CONVERSIÓN */}
        {/* ========================================================= */}
        <div className="bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-transparent border border-indigo-500/25 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div>
            <h3 className="text-2xl md:text-4xl font-black text-white mb-2">
              ¿Tienes una idea de SaaS o plataforma?
            </h3>
            <p className="text-zinc-400 text-sm md:text-base">
              La convertimos en un producto real con base de datos, autenticación, pagos y notificaciones.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a 
              href="https://ixmiplace.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white/10 border border-white/20 text-white px-6 py-4 rounded-full font-bold text-sm hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
            >
              VER IXMIPLACE <ExternalLink size={16} />
            </a>
            <a 
              href="mailto:angelid10293@gmail.com?subject=Cotización%20Plataforma%20SaaS" 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-4 rounded-full font-bold text-base hover:scale-105 transition-transform shadow-[0_0_30px_rgba(99,102,241,0.35)] flex items-center justify-center gap-2"
            >
              COTIZAR MI SAAS <ArrowUpRight size={20} />
            </a>
          </div>
        </div>

      </div>

      <style>{`
        /* Scrollbar personalizado */
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.2); }

        /* Ocultar scrollbar para la barra de navegación móvil */
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        /* Estilos para el React Grid Layout */
        .react-grid-layout { position: relative; transition: height 200ms ease; }
        .react-grid-item { transition: all 200ms ease; transition-property: left, top; }
        .react-grid-item.cssTransforms { transition-property: transform; }
        .react-grid-item.resizing { z-index: 1; will-change: width, height; opacity: 0.9; }
        .react-grid-item.react-draggable-dragging { transition: none; z-index: 100; will-change: transform; opacity: 0.95; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
        .react-grid-item.react-grid-placeholder { background: rgba(99, 102, 241, 0.1); border: 2px dashed rgba(99, 102, 241, 0.4); border-radius: 12px; z-index: 2; user-select: none; }

        /* El tirador de redimensión (esquina) */
        .react-grid-item > .react-resizable-handle { position: absolute; width: 24px; height: 24px; bottom: 0; right: 0; cursor: se-resize; z-index: 50; background: rgba(99, 102, 241, 0.1); border-bottom-right-radius: 12px; transition: background 0.2s; }
        .react-grid-item > .react-resizable-handle:hover { background: rgba(99, 102, 241, 0.3); }
        .react-grid-item > .react-resizable-handle::after { content: ""; position: absolute; right: 4px; bottom: 4px; width: 10px; height: 10px; border-right: 2px solid #6366f1; border-bottom: 2px solid #6366f1; border-radius: 1px; }
      `}</style>
    </div>
  );
};

export default SaaSPlatformPage;