import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Check, Flame, Award, HelpCircle } from 'lucide-react';
import { MENU_ITEMS, FLAVORS } from '../menuData';
import { MenuItem } from '../types';

const categoriesConfig = [
  {
    id: 'alitas' as const,
    label: 'Alitas',
    icon: '🍗',
    subtitle: 'Nuestras famosas alitas crujientes, templadas a la perfección con tu salsa artesanal preferida.',
    images: [
      '/alitas_gourmet.jpg',
      'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=600&auto=format&fit=crop',
      'https://plus.unsplash.com/premium_photo-1669742928112-19364a33b530?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'hamburguesas' as const,
    label: 'Hamburguesas',
    icon: '🍔',
    subtitle: 'Monumentales hamburguesas con jugosa carne de res, doble queso cheddar fundido y pan cyrano.',
    images: [
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
      'https://www.shutterstock.com/image-photo/delicious-hamburger-cheese-french-fries-260nw-2737091401.jpg',
      'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop'
    ]
  },
  {
    id: 'asados' as const,
    label: 'Asados',
    icon: '🥩',
    subtitle: 'Los mejores asados a la brasa con tierno filete de cerdo, pollo parrillero y el toque de Los Narcisos.',
    images: [
      '/asados_mixtos.jpg',
      'https://cdn.phototourl.com/free/2026-06-15-21194df4-b4cd-451e-947c-e7848cd55114.png',
      'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop'
    ]
  },
  {
    id: 'papas' as const,
    label: 'Papas',
    icon: '🍟',
    subtitle: 'Super porciones de papas fritas crujientes bañadas en variedad de embutidos, carne y jugosos acompañantes.',
    images: [
      'https://karioking.com/wp-content/uploads/2020/05/Salchipapa.jpg',
      'https://www.recetasnestle.com.ec/sites/default/files/srh_recipes/db9963dae6840ec30e2eb0797a887b61.jpg',
      'https://domun.co/default/image-tool-lambda?new-width=500&new-height=500&new-quality=50&url-image=https%3A%2F%2Fsumerlabs.com%2Fsumer-app-90b8f.appspot.com%2Fproduct_photos%252Fc7deb2b38a1be324a5d467dbb9e164ec%252Fded76fc0-bf5c-11ec-b145-e1ce6d2b2499%3Falt%3Dmedia%26token%3D1b4524e7-3bab-4c65-ab96-d68ce7cedad8'
    ]
  },
  {
    id: 'bebidas' as const,
    label: 'Bebidas',
    icon: '🥤',
    subtitle: 'Para refrescar el paladar: micheladas frías, jarras de sangrías frutales u opciones con y sin alcohol.',
    images: [
      '/bebidas_micheladas.jpg',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=600&auto=format&fit=crop'
    ]
  }
];

interface MenuSectionProps {
  onAddItem: (item: MenuItem, selectedFlavors?: string[], selectedSide?: string) => void;
}

type TabType = 'todos' | 'alitas' | 'hamburguesas' | 'asados' | 'papas' | 'bebidas';

export default function MenuSection({ onAddItem }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<TabType>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Salsas seleccionadas por producto (array)
  const [selectedFlavors, setSelectedFlavors] = useState<Record<string, string[]>>({});
  // Acompañamiento seleccionado por producto de asados
  const [selectedSides, setSelectedSides] = useState<Record<string, string>>({});
  
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'todos', label: 'Todo el Menú', icon: '🍽️' },
    { id: 'alitas', label: 'Alitas', icon: '🍗' },
    { id: 'hamburguesas', label: 'Hamburguesas', icon: '🍔' },
    { id: 'asados', label: 'Asados', icon: '🔥' },
    { id: 'papas', label: 'Papas', icon: '🍟' },
    { id: 'bebidas', label: 'Bebidas', icon: '🥤' },
  ];

  const getMaxSalsas = (itemId: string): number => {
    if (itemId === 'alitas-6') return 1;
    if (itemId === 'alitas-9') return 2;
    if (itemId === 'alitas-12') return 3;
    return 4; // A partir de la de 20 en adelante
  };

  const getSalsasArrayForProduct = (itemId: string): string[] => {
    if (selectedFlavors[itemId]) {
      return selectedFlavors[itemId];
    }
    const maxSalsas = getMaxSalsas(itemId);
    return FLAVORS.slice(0, maxSalsas);
  };

  const getSideOptionsForProduct = (itemId: string): string[] => {
    return ['papas cocinadas', 'papas fritas', 'arroz y menestra'];
  };

  const getSideForProduct = (itemId: string): string => {
    const options = getSideOptionsForProduct(itemId);
    const selected = selectedSides[itemId];
    if (selected && options.includes(selected)) {
      return selected;
    }
    return options.includes('papas fritas') ? 'papas fritas' : options[0];
  };

  const handleToggleSalsa = (itemId: string, salsa: string) => {
    const activeSalsas = getSalsasArrayForProduct(itemId);
    const maxAllowed = getMaxSalsas(itemId);

    if (activeSalsas.includes(salsa)) {
      if (activeSalsas.length > 1) {
        setSelectedFlavors(prev => ({
          ...prev,
          [itemId]: (prev[itemId] || activeSalsas).filter(s => s !== salsa)
        }));
      }
    } else {
      if (activeSalsas.length < maxAllowed) {
        setSelectedFlavors(prev => ({
          ...prev,
          [itemId]: prev[itemId] ? [...prev[itemId], salsa] : [...activeSalsas, salsa]
        }));
      } else {
        if (maxAllowed === 1) {
          setSelectedFlavors(prev => ({
            ...prev,
            [itemId]: [salsa]
          }));
        } else {
          const newArray = [...activeSalsas.slice(1), salsa];
          setSelectedFlavors(prev => ({
            ...prev,
            [itemId]: newArray
          }));
        }
      }
    }
  };

  const handleSideChange = (itemId: string, side: string) => {
    setSelectedSides(prev => ({
      ...prev,
      [itemId]: side
    }));
  };

  const handleAddToCart = (item: MenuItem) => {
    const isAlitas = item.category === 'alitas';
    const isAsado = item.category === 'asados';
    
    const finalSalsas = isAlitas ? getSalsasArrayForProduct(item.id) : undefined;
    const finalSide = isAsado ? getSideForProduct(item.id) : undefined;
    
    onAddItem(item, finalSalsas, finalSide);

    setAddedItems((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  // Group items by category and filter by search query
  const categoriesToDisplay = categoriesConfig.filter(cat => activeTab === 'todos' || cat.id === activeTab);

  let totalItemsDisplayed = 0;
  const categoriesWithItems = categoriesToDisplay.map(cat => {
    const items = MENU_ITEMS.filter(item => {
      if (item.category !== cat.id) return false;
      if (!searchQuery) return true;
      return item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
             item.description.toLowerCase().includes(searchQuery.toLowerCase());
    });
    totalItemsDisplayed += items.length;
    return { ...cat, items };
  }).filter(catObj => catObj.items.length > 0);

  return (
    <section id="menu" className="py-24 bg-[#0F0F0F] font-sans relative">
      {/* Dynamic Background Accents */}
      <div className="absolute right-0 top-1/4 w-64 h-96 bg-[#C8860A]/3 rounded-l-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-64 h-96 bg-[#C8860A]/2 rounded-r-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#C8860A] text-xs font-bold uppercase tracking-[0.25em] flex items-center justify-center gap-2 mb-3">
            <Flame className="w-4 h-4 fill-current text-[#C8860A]" />
            Nuestra Especialidad
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF7F2] tracking-tight mb-4">
            Un Menú Diseñado para Paladares Exigentes
          </h2>
          <p className="text-stone-400 font-light leading-relaxed">
            Cada plato está elaborado con ingredientes frescos de la más alta calidad, asados al carbón con la sazón secreta y el cariño de Los Narcisos.
          </p>
        </div>

        {/* Search Bar & Categories Container */}
        <div className="mb-12 space-y-6">
          
          {/* Elegant Search Input */}
          <div className="max-w-md mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="¿Qué te gustaría probar hoy? (ej. Tocino, Alitas, Sangría...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#1A1A1A] border border-zinc-800 focus:border-[#C8860A] rounded-xl text-[#FAF7F2] placeholder-stone-500 text-sm font-medium shadow-xs focus:ring-2 focus:ring-[#C8860A]/20 transition-all outline-none"
              id="menu-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-stone-400 hover:text-[#C8860A]"
              >
                Limpiar
              </button>
            )}
          </div>

          {/* Categories Tab Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                  }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 shadow-xs cursor-pointer focus:outline-none ${
                    isActive
                      ? 'bg-[#C8860A] text-white ring-2 ring-[#C8860A]/30 scale-105'
                      : 'bg-[#1A1A1A] border border-zinc-800 text-stone-300 hover:bg-zinc-800 hover:text-[#FAF7F2]'
                  }`}
                  id={`tab-btn-${tab.id}`}
                >
                  <span className="text-sm">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Sections Container */}
        <AnimatePresence mode="popLayout">
          {totalItemsDisplayed > 0 ? (
            <div className="space-y-16" id="menu-sections-container">
              {categoriesWithItems.map((cat) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-[#141414]/40 p-6 sm:p-8 rounded-3xl border border-zinc-900/80"
                >
                  {/* Category Header (Title + Subtitle) */}
                  <div className="mb-8 border-b border-zinc-800/60 pb-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl filter drop-shadow-md select-none">{cat.icon}</span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#FAF7F2] tracking-tight">
                        {cat.label}
                      </h3>
                    </div>
                    <p className="text-stone-400 font-light text-xs sm:text-sm max-w-2xl">
                      {cat.subtitle}
                    </p>
                  </div>

                  {/* 3 Preview Images Side by Side at the START of each section */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                    {cat.images.map((imgUrl, idx) => (
                      <div 
                        key={idx} 
                        className="relative aspect-[16/10] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800/60 shadow-lg group/img"
                      >
                        <img
                          src={imgUrl}
                          alt={`${cat.label} preview ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-105"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      </div>
                    ))}
                  </div>

                  {/* Individual Foods (No Images as per instruction) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cat.items.map((item) => {
                      const isAlitas = item.category === 'alitas';
                      const isAsado = item.category === 'asados';
                      const isAdded = addedItems[item.id] || false;
                      const activeSalsas = isAlitas ? getSalsasArrayForProduct(item.id) : [];
                      const maxSalsas = isAlitas ? getMaxSalsas(item.id) : 1;
                      const currentSide = isAsado ? getSideForProduct(item.id) : 'papas fritas';

                      return (
                        <div
                          key={item.id}
                          className="group bg-[#1A1A1A] rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-lg transition-all duration-300 border border-zinc-800/80 flex flex-col justify-between"
                        >
                          <div>
                            {/* Header Line: Category Icon + Title & Price */}
                            <div className="flex items-start justify-between gap-3 mb-3.5">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-sm shrink-0 select-none">
                                  {cat.icon}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <h4 className="font-serif text-sm sm:text-base font-bold text-[#FAF7F2] group-hover:text-[#C8860A] transition-colors leading-tight truncate">
                                    {item.name}
                                  </h4>
                                  {(isAlitas || item.id === 'burg-narcisos' || item.id === 'asado-parrillada') && (
                                    <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider text-[#C8860A] font-bold mt-0.5">
                                      <Award className="w-2.5 h-2.5" />
                                      Especialidad
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="bg-[#C8860A]/10 px-2 py-1 rounded-lg border border-[#C8860A]/20 shrink-0">
                                <span className="text-[#C8860A] font-sans font-extrabold text-xs sm:text-sm">
                                  ${item.price.toFixed(2)}
                                </span>
                              </div>
                            </div>

                            {/* Description (No item image shown) */}
                            <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed mb-4">
                              {item.description}
                            </p>
                          </div>

                          <div className="flex flex-col justify-between mt-auto pt-2">
                            {/* Selector múltiple de Salsas para Alitas */}
                            {isAlitas && (
                              <div className="mb-4 bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                                <div className="flex items-center justify-between mb-1.5">
                                  <label className="block text-[9px] uppercase tracking-wider text-stone-400 font-bold">
                                    Salsas ({activeSalsas.length} de {maxSalsas}):
                                  </label>
                                  {maxSalsas > 1 && (
                                    <span className="text-[8px] text-[#C8860A] font-bold">
                                      {maxSalsas === 2 ? 'Máx. 2 Sabores' : maxSalsas === 3 ? 'Máx. 3 Sabores' : 'Hasta 4 Sabores'}
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {FLAVORS.map((flavor) => {
                                    const isSelected = activeSalsas.includes(flavor);
                                    return (
                                      <button
                                        key={flavor}
                                        type="button"
                                        onClick={() => handleToggleSalsa(item.id, flavor)}
                                        className={`text-[9px] font-semibold px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                                          isSelected
                                            ? 'bg-[#C8860A] text-white font-bold shadow-xs'
                                            : 'bg-zinc-950/80 text-stone-400 hover:bg-zinc-800 border border-zinc-900'
                                        }`}
                                      >
                                        {flavor}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Selector de Acompañamiento para Asados */}
                            {isAsado && (() => {
                              const sideOptions = getSideOptionsForProduct(item.id);
                              return (
                                <div className="mb-4 bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                                  <label className="block text-[9px] uppercase tracking-wider text-stone-400 font-bold mb-1.5">
                                    Acompañamiento (elige 1):
                                  </label>
                                  <div className={`grid gap-1 ${sideOptions.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                                    {sideOptions.map((side) => {
                                      const isSelected = currentSide === side;
                                      return (
                                        <button
                                          key={side}
                                          type="button"
                                          onClick={() => handleSideChange(item.id, side)}
                                          className={`text-[8px] sm:text-[9px] font-semibold py-1.5 px-0.5 rounded transition-all text-center cursor-pointer leading-tight capitalize truncate ${
                                            isSelected
                                              ? 'bg-[#C8860A] text-white font-extrabold shadow-none'
                                              : 'bg-zinc-950/80 text-stone-400 hover:bg-zinc-800 border border-zinc-900'
                                          }`}
                                          title={side}
                                        >
                                          {side}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })()}

                            {/* Add button */}
                            <button
                              onClick={() => handleAddToCart(item)}
                              disabled={isAdded}
                              className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300 ${
                                isAdded
                                  ? 'bg-[#15803d] text-white animate-pulse'
                                  : 'bg-[#C8860A] hover:bg-[#a06b08] text-white shadow-sm'
                              }`}
                              id={`add-to-cart-${item.id}`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>¡Agregado!</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Agregar al Carrito</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[#1A1A1A] rounded-2xl shadow-sm border border-zinc-800 max-w-md mx-auto px-6">
              <span className="text-4xl">🔍</span>
              <h3 className="font-serif text-lg font-bold text-white mt-4 mb-2">
                No encontramos productos
              </h3>
              <p className="text-stone-400 text-sm font-light">
                No hay productos que coincidan con &quot;{searchQuery}&quot;. Intenta buscar con otros términos como de &quot;Papas&quot;, &quot;Michelada&quot; o &quot;Tocino&quot;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('todos');
                }}
                className="mt-6 inline-flex items-center gap-1.5 px-4 py-2 bg-[#C8860A] hover:bg-[#a06b08] text-white font-bold rounded-lg text-xs"
              >
                Ver Todo el Menú
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
