import { useState, useEffect, useMemo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode, Edit3, Bell, Smartphone, Database, MapPin, ArrowUpRight,
  ArrowLeft, MoreVertical, Heart, ShoppingBag, Search, Check, X,
  Flame, Star, Users, Pizza, Salad, CupSoda, UtensilsCrossed, ChefHat
} from 'lucide-react';

type CategoryId = 'pizzas' | 'ensaladas' | 'bebidas' | 'complementos';
type TabId = 'todas' | CategoryId | 'builder';

interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  desc: string;
  price: number;
  oldPrice?: number;
  category: CategoryId;
  img: string;
  tags: string[];
  servings?: string;
  badge?: string;
  featured?: boolean;
  accent: string;
  darkText?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 'burrata',
    name: 'Burrata e rucola',
    subtitle: 'Especial de la casa',
    desc: 'Sale del horno y encima, en frío, burrata de Apulia entera, jamón y rúcula. Se rompe en la mesa.',
    price: 280,
    oldPrice: 340,
    category: 'pizzas',
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
    tags: ['Burrata de Apulia', 'Prosciutto', 'Cherry', 'Rúcula'],
    servings: '2 personas',
    badge: 'La más pedida',
    featured: true,
    accent: '#F5C542',
    darkText: true,
  },
  {
    id: 'marinara',
    name: 'Marinara',
    subtitle: 'Pizza Napoletana clásica',
    desc: 'La más antigua de Nápoles. Sin queso: tomate, ajo y aceite bueno. Si está rica, la pizzería es buena.',
    price: 180,
    oldPrice: 220,
    category: 'pizzas',
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop',
    tags: ['San Marzano DOP', 'Ajo', 'Orégano', 'Albahaca'],
    servings: '1 - 2 personas',
    accent: '#FF6B4A',
  },
  {
    id: 'diavola',
    name: 'Diavola',
    subtitle: 'Picante artesanal',
    desc: 'Para los amantes del picante. Salame picante, tomate, mozzarella y un toque de miel picante.',
    price: 230,
    oldPrice: 270,
    category: 'pizzas',
    img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop',
    tags: ['Salame Piccante', 'Mozzarella', 'Miel Picante'],
    servings: '2 - 3 personas',
    accent: '#E5484D',
  },
  {
    id: 'quattro',
    name: 'Quattro Formaggi',
    subtitle: 'Mezcla de 4 quesos',
    desc: 'Cuatro quesos seleccionados para una explosión de sabor. Gorgonzola, mozzarella, parmesano y fontina.',
    price: 250,
    oldPrice: 295,
    category: 'pizzas',
    img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800&auto=format&fit=crop',
    tags: ['Gorgonzola', 'Mozzarella', 'Parmesano', 'Fontina'],
    servings: '3 - 4 personas',
    accent: '#F97316',
  },
  {
    id: 'caesar',
    name: 'César',
    subtitle: 'Fresca y crocante',
    desc: 'Lechuga romana, pollo a la parrilla, crutones, parmesano y aderezo césar de la casa.',
    price: 150,
    oldPrice: 180,
    category: 'ensaladas',
    img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=800&auto=format&fit=crop',
    tags: ['Pollo', 'Parmesano', 'Crutones'],
    servings: '1 persona',
    accent: '#22C55E',
  },
  {
    id: 'mediterranea',
    name: 'Mediterránea',
    subtitle: 'Sabor del mar',
    desc: 'Mezcla de hojas verdes, aceitunas kalamata, queso feta, pepino, jitomate cherry y vinagreta de limón.',
    price: 170,
    category: 'ensaladas',
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop',
    tags: ['Feta', 'Aceitunas', 'Vinagreta'],
    servings: '1 - 2 personas',
    accent: '#16A34A',
  },
  {
    id: 'caprese',
    name: 'Caprese',
    subtitle: 'Clásico italiano',
    desc: 'Jitomate, mozzarella fresca, albahaca, aceite de oliva y reducción de balsámico.',
    price: 160,
    category: 'ensaladas',
    img: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=800&auto=format&fit=crop',
    tags: ['Mozzarella', 'Albahaca', 'Balsámico'],
    servings: '1 - 2 personas',
    accent: '#4ADE80',
    darkText: true,
  },
  {
    id: 'limonada',
    name: 'Limonada artesanal',
    subtitle: 'Cítrica y refrescante',
    desc: 'Limones recién exprimidos, agua mineral, hojas de menta y un toque de jarabe natural.',
    price: 55,
    category: 'bebidas',
    img: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?q=80&w=800&auto=format&fit=crop',
    tags: ['Limón', 'Menta', 'Fría'],
    accent: '#38BDF8',
    darkText: true,
  },
  {
    id: 'agua',
    name: 'Agua mineral',
    subtitle: 'Natural o mineral',
    desc: 'Botella de agua mineral 600 ml, con o sin gas.',
    price: 40,
    category: 'bebidas',
    img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=800&auto=format&fit=crop',
    tags: ['600 ml'],
    accent: '#0EA5E9',
  },
  {
    id: 'refresco',
    name: 'Refresco italiano',
    subtitle: 'Blood orange',
    desc: 'Refresco artesanal italiano sabor naranja roja, ligeramente dulce y burbujeante.',
    price: 65,
    category: 'bebidas',
    img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    tags: ['Naranja roja', 'Artesanal'],
    accent: '#F97316',
  },
  {
    id: 'cerveza',
    name: 'Cerveza artesanal',
    subtitle: 'IPA de la casa',
    desc: 'Cerveza IPA local, notas cítricas y amargor equilibrado. 355 ml.',
    price: 85,
    category: 'bebidas',
    img: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?q=80&w=800&auto=format&fit=crop',
    tags: ['IPA', 'Local'],
    accent: '#F59E0B',
    darkText: true,
  },
  {
    id: 'pan-ajo',
    name: 'Pan de ajo',
    subtitle: 'Horneado al momento',
    desc: 'Pan artesanal con mantequilla de ajo, perejil y parmesano gratinado.',
    price: 70,
    category: 'complementos',
    img: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=800&auto=format&fit=crop',
    tags: ['Ajo', 'Parmesano'],
    accent: '#FBBF24',
    darkText: true,
  },
  {
    id: 'alitas',
    name: 'Alitas BBQ',
    subtitle: '8 piezas',
    desc: 'Alitas de pollo glaseadas en salsa BBQ ahumada, con dip de ranch.',
    price: 140,
    oldPrice: 165,
    category: 'complementos',
    img: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=800&auto=format&fit=crop',
    tags: ['BBQ', 'Ranch'],
    servings: '2 personas',
    accent: '#EF4444',
  },
  {
    id: 'papas',
    name: 'Papas rústicas',
    subtitle: 'Con romero y sal de mar',
    desc: 'Papas cortadas a mano, horneadas con romero fresco y sal de mar.',
    price: 90,
    category: 'complementos',
    img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop',
    tags: ['Romero', 'Horneadas'],
    accent: '#D97706',
  },
  {
    id: 'tiramisu',
    name: 'Tiramisú',
    subtitle: 'Postre de la casa',
    desc: 'Clásico italiano con café espresso, mascarpone y cacao espolvoreado.',
    price: 110,
    category: 'complementos',
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop',
    tags: ['Café', 'Mascarpone'],
    accent: '#A16207',
  },
];

const categories: { id: TabId; label: string; icon: ReactNode }[] = [
  { id: 'todas', label: 'Todas', icon: <Star size={14} /> },
  { id: 'pizzas', label: 'Pizzas', icon: <Pizza size={14} /> },
  { id: 'ensaladas', label: 'Ensaladas', icon: <Salad size={14} /> },
  { id: 'bebidas', label: 'Bebidas', icon: <CupSoda size={14} /> },
  { id: 'complementos', label: 'Complementos', icon: <UtensilsCrossed size={14} /> },
  { id: 'builder', label: 'Haz tu pizza', icon: <ChefHat size={14} /> },
];

const sizes = [
  { id: 'chica', label: 'Chica', desc: '4 rebanadas', base: 120 },
  { id: 'mediana', label: 'Mediana', desc: '6 rebanadas', base: 160 },
  { id: 'grande', label: 'Grande', desc: '8 rebanadas', base: 200 },
];

const extraIngredients = [
  { id: 'pepperoni', name: 'Pepperoni', price: 35 },
  { id: 'champinones', name: 'Champiñones', price: 25 },
  { id: 'jamon', name: 'Jamón', price: 40 },
  { id: 'pina', name: 'Piña', price: 20 },
  { id: 'aceitunas', name: 'Aceitunas', price: 20 },
  { id: 'cebolla', name: 'Cebolla morada', price: 15 },
  { id: 'pimiento', name: 'Pimiento', price: 20 },
  { id: 'queso-extra', name: 'Queso extra', price: 35 },
  { id: 'albahaca', name: 'Albahaca', price: 10 },
  { id: 'trufa', name: 'Toque de trufa', price: 60 },
];

const features = [
  { icon: <Edit3 size={18} />, title: 'Panel 100% Editable', desc: 'Cambia precios, fotos, promociones y platillos agotados sin tocar una línea de código.' },
  { icon: <QrCode size={18} />, title: 'Modo QR para Mesas', desc: 'Tus clientes escanean el código, ven la carta en su celular y piden al instante.' },
  { icon: <Bell size={18} />, title: 'Notificaciones de Pedido', desc: 'Recibe avisos automáticos por correo o WhatsApp cada vez que entren pedidos.' },
  { icon: <Database size={18} />, title: 'Base de Datos de Platillos', desc: 'Control de categorías, inventario y disponibilidad en tiempo real.' },
  { icon: <Smartphone size={18} />, title: 'Compatible con Todo', desc: 'Sin descargar apps. Funciona perfecto en iOS, Android, tablets y computadoras.' },
  { icon: <MapPin size={18} />, title: 'Múltiples Sucursales', desc: 'Enlaces directos a Google Maps, horarios por local y botón de reserva.' },
];

const formatPrice = (n: number) => `$${n.toLocaleString('es-MX')}`;

const FoodMenuPage = () => {
  const [activeTab, setActiveTab] = useState<TabId>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const [builderSize, setBuilderSize] = useState('mediana');
  const [builderExtras, setBuilderExtras] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const toggleExtra = (id: string) => {
    setBuilderExtras((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      const matchesCategory =
        q.length > 0 || activeTab === 'todas' || item.category === activeTab;
      return matchesQuery && matchesCategory;
    });
  }, [searchQuery, activeTab]);

  const featuredItem = menuItems.find((i) => i.featured);
  const showFeatured =
    !searchQuery.trim() && (activeTab === 'todas' || activeTab === 'pizzas');

  const builderBase = sizes.find((s) => s.id === builderSize)?.base ?? 160;
  const builderExtrasTotal = extraIngredients
    .filter((e) => builderExtras.includes(e.id))
    .reduce((sum, e) => sum + e.price, 0);
  const builderTotal = builderBase + builderExtrasTotal;

  const handleAddCustomPizza = () => {
    showToast(`Tu pizza ${builderSize} (${formatPrice(builderTotal)}) se agregó al pedido`);
  };

  const handleOrderItem = (item: MenuItem) => {
    setSelectedItem(null);
    showToast(`${item.name} se agregó a tu pedido`);
  };

  const handleAddFeatured = (item: MenuItem) => {
    setSelectedItem(item);
  };

  const renderBuilder = () => (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto"
    >
      <div className="text-center mb-8">
        <span className="text-[11px] font-black uppercase tracking-widest text-[#F97316]">
          Arma la tuya
        </span>
        <h3 className="text-3xl md:text-4xl font-black tracking-tight text-zinc-900 mt-1">
          Haz tu pizza a tu gusto
        </h3>
        <p className="text-sm text-zinc-500 mt-2">
          Elige tamaño y agrega ingredientes. El precio se actualiza en vivo.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-6 border border-zinc-200 shadow-lg flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-4 left-4 bg-[#F5C542] text-black text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full">
            Personalizada
          </div>
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-[#F5C542]/20 p-3 flex items-center justify-center mt-6 mb-4">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop"
              alt="Pizza personalizada"
              className="w-full h-full object-cover rounded-full shadow-xl"
            />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
            Tamaño {sizes.find((s) => s.id === builderSize)?.label}
          </p>
          <motion.div
            key={builderTotal}
            initial={{ scale: 1.15, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl font-black text-zinc-900 mt-1"
          >
            {formatPrice(builderTotal)}
          </motion.div>
          <p className="text-xs text-zinc-500 mt-1">
            Base {formatPrice(builderBase)} + extras {formatPrice(builderExtrasTotal)}
          </p>

          <button
            onClick={handleAddCustomPizza}
            className="mt-6 w-full bg-black text-white py-3.5 rounded-full font-black text-sm uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
          >
            Agregar al pedido <ShoppingBag size={16} />
          </button>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="bg-white rounded-[2rem] p-6 border border-zinc-200 shadow-sm">
            <h4 className="font-black text-zinc-900 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-zinc-900 text-white text-xs flex items-center justify-center">
                1
              </span>
              Elige el tamaño
            </h4>
            <div className="grid grid-cols-3 gap-3">
              {sizes.map((s) => {
                const active = builderSize === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setBuilderSize(s.id)}
                    className={`rounded-2xl p-4 text-center border-2 transition-all ${
                      active
                        ? 'border-[#F5C542] bg-[#F5C542]/15'
                        : 'border-zinc-200 bg-white hover:border-zinc-300'
                    }`}
                  >
                    <Pizza
                      size={22}
                      className={`mx-auto mb-2 ${active ? 'text-[#D97706]' : 'text-zinc-400'}`}
                    />
                    <p className="font-black text-sm">{s.label}</p>
                    <p className="text-[10px] text-zinc-500">{s.desc}</p>
                    <p className="text-xs font-bold mt-1">{formatPrice(s.base)}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-6 border border-zinc-200 shadow-sm">
            <h4 className="font-black text-zinc-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-zinc-900 text-white text-xs flex items-center justify-center">
                2
              </span>
              Agrega ingredientes extra
            </h4>
            <p className="text-xs text-zinc-500 mb-4">
              Incluye salsa de tomate, mozzarella y orégano.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {extraIngredients.map((extra) => {
                const active = builderExtras.includes(extra.id);
                return (
                  <button
                    key={extra.id}
                    onClick={() => toggleExtra(extra.id)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-zinc-900 text-white border-zinc-900 shadow-md'
                        : 'bg-[#FAF8F5] text-zinc-700 border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-xs font-bold">
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-[#F5C542] text-black'
                            : 'bg-white border border-zinc-300 text-transparent'
                        }`}
                      >
                        <Check size={12} />
                      </span>
                      {extra.name}
                    </span>
                    <span
                      className={`text-[11px] font-black shrink-0 ${
                        active ? 'text-[#F5C542]' : 'text-zinc-500'
                      }`}
                    >
                      +{formatPrice(extra.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderCatalog = () => (
    <>
      {showFeatured && featuredItem && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden shadow-xl"
          style={{
            backgroundColor: featuredItem.accent,
            color: featuredItem.darkText ? '#111' : '#fff',
          }}
        >
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/20 blur-2xl pointer-events-none" />
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 relative z-10">
            <div className="relative shrink-0">
              <div className="absolute -top-3 -left-3 bg-black text-white text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                <Flame size={12} className="text-[#F5C542]" /> Especial de la casa
              </div>
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-white p-2 shadow-2xl">
                <img
                  src={featuredItem.img}
                  alt={featuredItem.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-black/15 px-3 py-1 rounded-full mb-3">
                <Star size={12} /> {featuredItem.badge}
              </span>
              <h3 className="text-3xl md:text-4xl font-black tracking-tight leading-none mb-2">
                {featuredItem.name}
              </h3>
              <p className="text-sm opacity-90 max-w-md mx-auto md:mx-0 mb-4">
                {featuredItem.desc}
              </p>
              <div className="flex items-center justify-center md:justify-start gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black">
                    {formatPrice(featuredItem.price)}
                  </span>
                  {featuredItem.oldPrice && (
                    <span className="text-sm line-through opacity-60">
                      {formatPrice(featuredItem.oldPrice)}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleAddFeatured(featuredItem)}
                  className="bg-black text-white px-6 py-3 rounded-full text-sm font-black uppercase tracking-wider hover:scale-105 transition-transform shadow-lg flex items-center gap-2"
                >
                  Ver y pedir <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl md:text-2xl font-black tracking-tight text-zinc-900">
          {searchQuery.trim()
            ? `Resultados para "${searchQuery}"`
            : activeTab === 'todas'
            ? 'Nuestra carta'
            : categories.find((c) => c.id === activeTab)?.label}
        </h3>
        <span className="text-xs font-bold text-zinc-500">
          {filteredItems.length} platillo{filteredItems.length !== 1 ? 's' : ''}
        </span>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-[2rem] border border-zinc-200 p-12 text-center">
          <Search size={36} className="mx-auto text-zinc-300 mb-3" />
          <p className="font-bold text-zinc-700">No encontramos ese platillo</p>
          <p className="text-sm text-zinc-500 mt-1">
            Prueba con otro nombre o revisa las secciones.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveTab('todas');
            }}
            className="mt-5 bg-black text-white px-5 py-2.5 rounded-full text-xs font-bold"
          >
            Ver toda la carta
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredItems.map((item, index) => {
            const isFav = favorites.includes(item.id);
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
                className="text-left bg-white rounded-[2rem] p-4 border border-zinc-200 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all group relative overflow-hidden"
              >
                {item.badge && (
                  <div
                    className="absolute top-4 left-4 z-10 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow"
                    style={{
                      backgroundColor: item.accent,
                      color: item.darkText ? '#111' : '#fff',
                    }}
                  >
                    {item.badge}
                  </div>
                )}

                <div
                  className="w-full h-44 rounded-[1.5rem] mb-4 flex items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: `${item.accent}22` }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Ver detalles de ${item.name}`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <img
                      src={item.img}
                      alt=""
                      className="w-36 h-36 rounded-full object-cover shadow-lg group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item.id);
                    }}
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Favorito"
                  >
                    <Heart
                      size={18}
                      className={isFav ? 'fill-red-500 text-red-500' : 'text-zinc-800'}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Ver detalles de ${item.name}`}
                  className="w-full text-left px-1"
                >
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                    {item.subtitle}
                  </span>
                  <h4 className="text-lg font-black text-zinc-900 leading-tight mt-0.5">
                    {item.name}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                    {item.desc}
                  </p>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-100">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-black text-zinc-900">
                        {formatPrice(item.price)}
                      </span>
                      {item.oldPrice && (
                        <span className="text-xs line-through text-zinc-400">
                          {formatPrice(item.oldPrice)}
                        </span>
                      )}
                    </div>
                    <span
                      className="text-[11px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full"
                      style={{
                        backgroundColor: item.accent,
                        color: item.darkText ? '#111' : '#fff',
                      }}
                    >
                      Ver
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      {!searchQuery.trim() && (
        <div className="mt-8 rounded-[2rem] bg-zinc-900 text-white p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F5C542] text-black flex items-center justify-center shrink-0">
              <ChefHat size={28} />
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-black tracking-tight">
                ¿Prefieres armarla a tu gusto?
              </h4>
              <p className="text-sm text-zinc-400">
                Elige tamaño e ingredientes y mira el precio actualizarse en vivo.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('builder')}
            className="shrink-0 bg-[#F5C542] text-black px-6 py-3 rounded-full font-black text-sm uppercase tracking-wider hover:scale-105 transition-transform"
          >
            Haz tu pizza
          </button>
        </div>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-24 px-4 md:px-12 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#ff4d4d] transition-colors mb-8"
        >
          ← Volver a ANVID
        </Link>

        <section className="mb-10 max-w-3xl">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#ff7777] mb-3">
            Proyecto destacado · Gastronomía
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">
            Un menú digital que abre el apetito
          </h1>
          <p className="text-sm md:text-lg leading-relaxed text-gray-400">
            RUOTA convierte la carta de una pizzería en una experiencia visual e interactiva:
            busca platillos, explora por secciones, arma tu propia pizza con ingredientes a
            elección y descubre cada receta con gestos sencillos, también desde el celular.
          </p>
        </section>

        <div className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-[#0f0a08] relative">
          <div className="h-10 bg-[#1a1412] flex items-center px-4 gap-2 border-b border-white/5 relative z-50">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            <div className="ml-4 flex-1 flex justify-center">
              <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">
                ruota · carta digital interactiva
              </span>
            </div>
          </div>

          <div className="bg-[#FAF8F5] text-zinc-900 min-h-[720px] flex flex-col">
            <div className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-black/5 px-5 md:px-8 py-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-10 h-10 rounded-full border-2 border-[#ff4d4d] flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-[#ff4d4d]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black tracking-widest leading-none">RUOTA</h2>
                    <p className="text-[8px] text-zinc-500 tracking-[0.25em] uppercase mt-1">
                      Pizza Napoletana
                    </p>
                  </div>
                </div>

                <div className="flex-1 max-w-xl relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Busca pizza, ensalada, bebida..."
                    className="w-full bg-white border border-zinc-200 rounded-full pl-11 pr-10 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-[#F5C542] focus:ring-2 focus:ring-[#F5C542]/30 transition"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-300"
                      aria-label="Limpiar búsqueda"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                <div className="hidden lg:flex items-center gap-2 px-4 py-2 border border-zinc-200 rounded-full bg-white">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <span className="text-[10px] text-zinc-600 font-bold tracking-widest uppercase">
                    Abierto · 12:00 - 23:00
                  </span>
                </div>
              </div>

              <div className="flex gap-2 mt-4 overflow-x-auto hide-scrollbar pb-1">
                {categories.map((cat) => {
                  const isActive = activeTab === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveTab(cat.id);
                        setSearchQuery('');
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-bold whitespace-nowrap transition-all border ${
                        isActive
                          ? 'bg-zinc-900 text-white border-zinc-900 shadow-md'
                          : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      {cat.icon}
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 p-5 md:p-8">
              {activeTab === 'builder' ? renderBuilder() : renderCatalog()}
            </div>
          </div>
        </div>

        <div className="mt-20 mb-16">
          <div className="text-center mb-10">
            <span className="text-[#ff4d4d] text-xs font-bold uppercase tracking-widest">
              Más que un menú bonito
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mt-2">
              Un sistema completo para tu restaurante
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto mt-3">
              No es solo una carta digital: es una herramienta lista para vender más, organizar
              tus pedidos y ahorrar comisiones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#ff4d4d]/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-[#ff4d4d]/10 text-[#ff4d4d] flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#ff4d4d]/15 via-[#ff4d4d]/5 to-transparent border border-[#ff4d4d]/25 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div>
            <h3 className="text-2xl md:text-4xl font-black text-white mb-2">
              ¿Quieres un menú digital así para tu negocio?
            </h3>
            <p className="text-zinc-400 text-sm md:text-base">
              Te lo entregamos con panel editable, modo QR, constructor de platillos,
              notificaciones y base de datos. Sin comisiones por venta.
            </p>
          </div>
          <a
            href="mailto:angelid10293@gmail.com?subject=Cotización%20Menú%20Digital%20RUOTA"
            className="shrink-0 bg-[#ff4d4d] text-black px-8 py-4 rounded-full font-bold text-base hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,77,77,0.3)] flex items-center gap-2"
          >
            COTIZAR MI MENÚ <ArrowUpRight size={20} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white text-zinc-900 rounded-[2.5rem] overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto relative"
            >
              <div className="px-5 pt-5 pb-3 flex items-center justify-between bg-white sticky top-0 z-20">
                <button
                  onClick={() => setSelectedItem(null)}
                  aria-label="Cerrar"
                  className="w-11 h-11 rounded-2xl bg-[#F5C542] flex items-center justify-center text-black shadow-sm active:scale-95 transition-transform"
                >
                  <ArrowLeft size={20} />
                </button>
                <span className="text-lg font-extrabold tracking-tight text-zinc-900">
                  {selectedItem.category === 'pizzas'
                    ? 'Menú Especial'
                    : selectedItem.category === 'ensaladas'
                    ? 'Ensaladas'
                    : selectedItem.category === 'bebidas'
                    ? 'Bebidas'
                    : 'Complementos'}
                </span>
                <button className="w-11 h-11 rounded-2xl flex items-center justify-center text-zinc-900">
                  <MoreVertical size={22} />
                </button>
              </div>

              <div className="px-4 pt-8 pb-4">
                <div className="relative z-20 flex justify-center -mb-14 pointer-events-none">
                  <div className="w-52 h-52 md:w-56 md:h-56 rounded-full bg-white p-2 shadow-[0_20px_40px_rgba(0,0,0,0.25)] flex items-center justify-center">
                    <img
                      src={selectedItem.img}
                      alt={selectedItem.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>

                <div
                  className="relative z-10 rounded-[2.5rem] pt-20 pb-6 px-6 shadow-xl"
                  style={{
                    backgroundColor: selectedItem.accent,
                    color: selectedItem.darkText ? '#111' : '#fff',
                  }}
                >
                  <h3 className="text-3xl font-black tracking-tight leading-none mb-1">
                    {selectedItem.name}
                  </h3>
                  <p className="text-sm font-semibold opacity-85 mb-4">
                    {selectedItem.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed opacity-90 font-medium mb-5">
                    {selectedItem.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedItem.servings && (
                      <span className="text-[11px] font-black uppercase tracking-wider bg-black/15 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                        <Users size={12} /> {selectedItem.servings}
                      </span>
                    )}
                    {selectedItem.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-black uppercase tracking-wider bg-black/15 px-3 py-1.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-end mt-3">
                    <button
                      onClick={() => toggleFavorite(selectedItem.id)}
                      aria-label="Guardar en favoritos"
                      className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center active:scale-90 transition-transform"
                    >
                      <Heart
                        size={24}
                        className={
                          favorites.includes(selectedItem.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-zinc-900'
                        }
                      />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-black text-white rounded-t-[2rem] px-6 py-5 flex items-center justify-between gap-4 shadow-2xl sticky bottom-0 z-30">
                <div className="flex items-center gap-5">
                  <div>
                    <span className="text-[11px] text-zinc-400 font-medium block">Ahora</span>
                    <span className="text-2xl font-black text-[#F5C542]">
                      {formatPrice(selectedItem.price)}
                    </span>
                  </div>
                  {selectedItem.oldPrice && (
                    <>
                      <span className="text-zinc-500 font-bold">•</span>
                      <div>
                        <span className="text-[11px] text-zinc-400 font-medium block">Antes</span>
                        <span className="text-lg font-bold text-zinc-400 line-through">
                          {formatPrice(selectedItem.oldPrice)}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <button
                  onClick={() => handleOrderItem(selectedItem)}
                  className="bg-[#F5C542] text-black px-7 py-3.5 rounded-full font-black text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(245,197,66,0.4)] active:scale-95 transition-transform flex items-center gap-2"
                >
                  Pedir <ShoppingBag size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[300] bg-emerald-500 text-black font-bold text-sm px-6 py-3.5 rounded-2xl shadow-2xl text-center whitespace-nowrap"
          >
            ✓ {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FoodMenuPage;