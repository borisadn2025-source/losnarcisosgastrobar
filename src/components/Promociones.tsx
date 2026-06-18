import { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Star, Award, Zap, ChevronRight, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../types';
import { FLAVORS } from '../menuData';

interface PromocionesProps {
  onAddPromoItem: (
    menuItem: MenuItem, 
    selectedFlavors?: string[] | string, 
    selectedSide?: string, 
    flavorCompat?: string
  ) => void;
}

export default function Promociones({ onAddPromoItem }: PromocionesProps) {
  const [selectedFlavors20, setSelectedFlavors20] = useState<string[]>([FLAVORS[0]]);
  const [selectedFlavors30, setSelectedFlavors30] = useState<string[]>([FLAVORS[0]]);
  const [added20, setAdded20] = useState(false);
  const [added30, setAdded30] = useState(false);

  const handleToggleSalsa20 = (salsa: string) => {
    if (selectedFlavors20.includes(salsa)) {
      if (selectedFlavors20.length > 1) {
        setSelectedFlavors20(prev => prev.filter(s => s !== salsa));
      }
    } else {
      if (selectedFlavors20.length < 4) {
        setSelectedFlavors20(prev => [...prev, salsa]);
      } else {
        setSelectedFlavors20(prev => [...prev.slice(1), salsa]);
      }
    }
  };

  const handleToggleSalsa30 = (salsa: string) => {
    if (selectedFlavors30.includes(salsa)) {
      if (selectedFlavors30.length > 1) {
        setSelectedFlavors30(prev => prev.filter(s => s !== salsa));
      }
    } else {
      if (selectedFlavors30.length < 4) {
        setSelectedFlavors30(prev => [...prev, salsa]);
      } else {
        setSelectedFlavors30(prev => [...prev.slice(1), salsa]);
      }
    }
  };

  // Define mock item models for the promo configurations so they can enter the cart correctly
  const promoItem20: MenuItem = {
    id: 'promo-alitas-20',
    name: 'Promo 20 Alitas (Martes de Alitas)',
    description: 'Promoción especial de 20 deliciosas alitas bañadas en tu salsa favorita.',
    price: 12.99,
    category: 'alitas',
    image: '/martes_alitas.jpg',
    flavors: FLAVORS
  };

  const promoItem30: MenuItem = {
    id: 'promo-alitas-30',
    name: 'Promo 30 Alitas (Martes de Alitas)',
    description: 'Promoción súper familiar de 30 jugosas alitas para compartir, listas para bañar en salsa selecta.',
    price: 20.99,
    category: 'alitas',
    image: '/martes_alitas.jpg',
    flavors: FLAVORS
  };

  const handleOrderPromo = (item: MenuItem, flavors: string[], is30: boolean) => {
    onAddPromoItem(item, flavors);
    if (is30) {
      setAdded30(true);
      setTimeout(() => setAdded30(false), 2000);
    } else {
      setAdded20(true);
      setTimeout(() => setAdded20(false), 2000);
    }
  };

  return (
    <section id="promociones" className="py-20 bg-[#121212] relative overflow-hidden font-sans border-y border-zinc-800/80">
      {/* Warm background fires representing the hot grill embers */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#C8860A]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-10 top-10 w-60 h-60 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="bg-[#C8860A]/10 text-[#C8860A] border border-[#C8860A]/30 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-flex items-center gap-2 mb-4">
            <Zap className="w-3.5 h-3.5 text-[#C8860A] fill-current" />
            ¡Promoción Especial Destacada!
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#FAF7F2] tracking-tight leading-tight">
            Los Martes se Disfrutan en <span className="text-[#C8860A]">Los Narcisos</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base font-light mt-3">
            Aprovecha nuestra promoción insuperable de alitas de la casa con deliciosas salsas artesanales a elección. ¡Una delicia que no te puedes perder!
          </p>
        </div>

        {/* Promo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Promoción 2x1 Visual Banner Column */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C8860A] max-w-md w-full bg-[#1A1A1A] group"
              id="promo-banner-card"
            >
              {/* Contenedor de la Imagen - Sin recorte para mostrar todo el afiche */}
              <div className="relative overflow-hidden bg-black">
                <img
                  src="/martes_alitas.jpg"
                  alt="Martes de Alitas Promoción Especial"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating active discount pill */}
                <div className="absolute top-4 right-4 bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 animate-pulse z-10">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>SÚPER PROMO</span>
                </div>
              </div>

              {/* Detalles de la promoción colocados abajo para no tapar los precios del afiche */}
              <div className="p-5 bg-black/95 border-t border-[#C8860A]/30">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-[#C8860A]" />
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#C8860A] font-sans">
                    Fórmula Original Los Narcisos
                  </span>
                </div>
                <h4 className="font-serif text-base font-bold text-white mb-1.5">
                  El Mejor Sabor Compartido en Ambato
                </h4>
                <p className="text-xs text-stone-300 font-light leading-relaxed">
                  Bañadas al instante en salsas BBQ, Maracuyá, Sweet CHILY&#39;S, Honey Mustard o Jack Daniel&#39;s. Acompañadas de papas fritas crocantes y ensalada fresca.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Interactive Promo Ordering Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Promo Card 1: 20 Alitas */}
            <div className="bg-[#1A1A1A] rounded-2xl p-6 sm:p-8 border border-zinc-800 hover:border-[#C8860A]/40 transition-all shadow-md flex flex-col sm:flex-row justify-between gap-6 relative overflow-hidden group">
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-[#C8860A]/5 rounded-full blur-xl group-hover:bg-[#C8860A]/10 transition-colors" />
              
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-[#C8860A]/10 text-[#C8860A] text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md">
                    RECOMENDADO
                  </span>
                  <span className="text-[#C8860A] text-sm">★★★★★</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-white tracking-tight">
                  Súper Combo: 20 Alitas
                </h3>
                <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed max-w-md">
                  Porción ideal de 20 riquísimas alitas bañadas, con papas fritas crocantes, ensalada de la casa fresca y salsas artesanales para deleitar a grupos de 2 a 3 personas.
                </p>

                {/* Flavor Selection */}
                <div className="pt-3 bg-zinc-900/40 p-3 rounded-xl border border-zinc-800">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-[10px] uppercase tracking-wider text-stone-300 font-bold">
                      Elige tus salsas ({selectedFlavors20.length} de 4):
                    </label>
                    <span className="text-[9px] text-[#C8860A] font-bold">Máx. 4 sabores</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {FLAVORS.map((f) => {
                      const isSelected = selectedFlavors20.includes(f);
                      return (
                        <button
                          key={`flavor-20-${f}`}
                          type="button"
                          onClick={() => handleToggleSalsa20(f)}
                          className={`text-[10px] font-semibold px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#C8860A] text-white font-bold shadow-sm'
                              : 'bg-zinc-950 text-stone-400 hover:bg-zinc-800 border border-zinc-900'
                          }`}
                        >
                          {f}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="sm:w-44 flex flex-col justify-between items-center sm:items-end sm:text-right shrink-0 border-t sm:border-t-0 sm:border-l border-zinc-800/80 pt-4 sm:pt-0 sm:pl-6">
                <div>
                  <span className="text-stone-400 text-xs block font-medium">Precio Exclusivo Martes</span>
                  <div className="flex items-baseline justify-center sm:justify-end gap-1.5 mt-1">
                    <span className="text-[#C8860A] font-extrabold text-3xl sm:text-4xl tracking-tight">
                      $12.99
                    </span>
                    <span className="text-stone-500 line-through text-xs">$16.50</span>
                  </div>
                </div>

                <button
                  onClick={() => handleOrderPromo(promoItem20, selectedFlavors20, false)}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 mt-6 sm:mt-0 ${
                    added20
                      ? 'bg-green-700 text-white animate-scale'
                      : 'bg-[#C8860A] hover:bg-[#a06b08] text-white shadow-lg'
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{added20 ? '¡Agregado!' : 'Pedir 20 Alitas'}</span>
                </button>
              </div>
            </div>

            {/* Promo Card 2: 30 Alitas */}
            <div className="bg-[#1A1A1A] rounded-2xl p-6 sm:p-8 border-2 border-red-900/30 hover:border-red-600/40 transition-all shadow-md flex flex-col sm:flex-row justify-between gap-6 relative overflow-hidden group">
              {/* Highlight ribbon for top value */}
              <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-bl-lg">
                La Más Pedida
              </div>
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-red-600/5 rounded-full blur-xl group-hover:bg-red-600/10 transition-colors" />
              
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-red-600/10 text-red-500 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md">
                    AHORRO FAMILIAR
                  </span>
                  <span className="text-[#C8860A] text-sm">★★★★★</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-white tracking-tight">
                  Mega Combo: 30 Alitas
                </h3>
                <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed max-w-md">
                  ¡La reina de la mesa! Una enorme bandeja de 30 alitas crujientes listas para bañar, con papas fritas abundantes, salsas exclusivas de la casa y ensalada templada fresca.
                </p>

                {/* Flavor Selection */}
                <div className="pt-3 bg-zinc-900/40 p-3 rounded-xl border border-zinc-800">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-[10px] uppercase tracking-wider text-stone-300 font-bold">
                      Elige tus salsas ({selectedFlavors30.length} de 4):
                    </label>
                    <span className="text-[9px] text-[#C8860A] font-bold">Máx. 4 sabores</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {FLAVORS.map((f) => {
                      const isSelected = selectedFlavors30.includes(f);
                      return (
                        <button
                          key={`flavor-30-${f}`}
                          type="button"
                          onClick={() => handleToggleSalsa30(f)}
                          className={`text-[10px] font-semibold px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#C8860A] text-white font-bold shadow-sm'
                              : 'bg-zinc-950 text-stone-400 hover:bg-zinc-800 border border-zinc-900'
                          }`}
                        >
                          {f}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="sm:w-44 flex flex-col justify-between items-center sm:items-end sm:text-right shrink-0 border-t sm:border-t-0 sm:border-l border-zinc-800/80 pt-4 sm:pt-0 sm:pl-6">
                <div>
                  <span className="text-stone-400 text-xs block font-medium">Precio Exclusivo Martes</span>
                  <div className="flex items-baseline justify-center sm:justify-end gap-1.5 mt-1">
                    <span className="text-red-500 font-extrabold text-3xl sm:text-4xl tracking-tight">
                      $20.99
                    </span>
                    <span className="text-stone-500 line-through text-xs">$25.99</span>
                  </div>
                </div>

                <button
                  onClick={() => handleOrderPromo(promoItem30, selectedFlavors30, true)}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 mt-6 sm:mt-0 ${
                    added30
                      ? 'bg-green-700 text-white animate-scale'
                      : 'bg-red-600 hover:bg-red-700 text-white shadow-lg'
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{added30 ? '¡Agregado!' : 'Pedir 30 Alitas'}</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
