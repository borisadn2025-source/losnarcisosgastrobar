import { motion } from 'motion/react';
import { ChevronDown, ShoppingBag } from 'lucide-react';

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = menuSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden font-sans pt-16"
    >
      {/* Warm ambient glow representing the grill wood embers instead of a photo */}
      <div className="absolute inset-x-0 top-0 bottom-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-[#C8860A]/15 rounded-full blur-[140px] opacity-40 animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-black/80 to-[#0F0F0F]/90" />
      </div>

      {/* Decorative Warm Particles */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-30">
        <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-[#C8860A] rounded-full blur-xs animate-ping" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-1/3 right-1/4 w-3.5 h-3.5 bg-amber-500 rounded-full blur-xs animate-ping" style={{ animationDuration: '4s' }} />
        <div className="absolute top-1/3 left-1/2 w-1.5 h-1.5 bg-[#C8860A] rounded-full blur-none animate-ping" style={{ animationDuration: '6s' }} />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 md:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column Left: Brand & Large Logo & Actions */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Brand Logo - 3x bigger layout with massive glowing luxury aesthetic! */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, type: "spring", stiffness: 70 }}
              className="mb-8 relative group cursor-pointer"
            >
              {/* Ambient golden aura behind the triple-sized logo */}
              <div className="absolute inset-x-0 inset-y-0 -m-5 bg-[#C8860A]/20 rounded-full blur-[45px] group-hover:bg-[#C8860A]/35 group-hover:scale-110 transition-all duration-700 animate-pulse" />
              <img
                src="/narcisos_logo.jpg"
                alt="Logo Gastrobar Los Narcisos"
                className="w-48 h-48 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-full border-4 border-[#C8860A] shadow-3xl relative z-10 transition-transform duration-700 group-hover:rotate-3 group-hover:scale-105 object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Decorative dotted golden outer ring */}
              <div className="absolute -inset-2.5 rounded-full border border-dashed border-amber-500/40 animate-[spin_60s_linear_infinite] pointer-events-none z-0" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-4 inline-flex items-center gap-2 border border-[#C8860A]/50 bg-black/65 px-4.5 py-2 rounded-full backdrop-blur-md"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#C8860A] animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-white/90">
                Sabor auténtico, experiencia única
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="font-serif text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none mb-6 drop-shadow-md"
            >
              Los <span className="text-[#C8860A] italic font-normal">Narcisos</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-xl text-stone-300 max-w-2xl lg:max-w-xl mb-8 font-light leading-relaxed"
            >
              Descubre el verdadero templo del sabor en Ambato. Alitas jugosas, hamburguesas monumentales y los mejores asados a la brasa cocinados con maestría.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 w-full sm:w-auto"
              id="hero-actions"
            >
              <button
                onClick={scrollToMenu}
                className="w-full sm:w-auto px-8 py-4 bg-[#C8860A] hover:bg-[#A06B08] text-white font-bold rounded-lg shadow-xl shadow-amber-950/30 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-base"
                id="hero-view-menu-btn"
              >
                Ver Menú Completo
              </button>
              
              <button
                onClick={onOrderClick}
                className="w-full sm:w-auto px-8 py-4 bg-stone-900/90 hover:bg-stone-800 text-white border border-stone-700 hover:border-[#C8860A] font-bold rounded-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer text-base"
                id="hero-order-btn"
              >
                <ShoppingBag className="w-4 h-4 text-[#C8860A]" />
                <span>Hacer un Pedido</span>
              </button>
            </motion.div>

            {/* Horario de Atención */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="border-t border-white/10 pt-6 w-full lg:max-w-md"
            >
              <p className="text-stone-400 text-xs tracking-widest uppercase">
                Horario de Atención
              </p>
              <p className="text-white text-base sm:text-lg font-semibold mt-1">
                Martes a Domingo — <span className="text-[#C8860A]">16:00 a 22:00</span>
              </p>
            </motion.div>
          </div>

          {/* Column Right: Elegant featured photo container representing your WhatsApp Upload */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="w-full max-w-md lg:max-w-none relative group"
              id="featured-image-container"
            >
              {/* Amber magical glow behind the photo */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 via-[#C8860A] to-yellow-600 rounded-2xl blur opacity-30 group-hover:opacity-45 transition duration-1000 animate-pulse" />
              
              <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#161616]/95 p-3.5 shadow-2xl">
                {/* Floating Recommended badge */}
                <div className="absolute top-6 left-6 z-30 bg-[#0F0F0F]/85 backdrop-blur-md px-3.5 py-1.5 rounded-md border border-[#C8860A]/40 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] tracking-widest font-black text-white uppercase">BIENVENIDO</span>
                </div>
                
                {/* Overlay card for descriptive caption */}
                <div className="absolute bottom-7 right-7 left-7 z-30 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/90 to-[#0F0F0F]/40 p-4 sm:p-5 rounded-xl border border-white/5 backdrop-blur-xs">
                  <h3 className="text-white font-serif text-lg sm:text-xl font-extrabold tracking-wide">
                    Ambiente Acogedor & Único
                  </h3>
                  <p className="text-stone-300 text-xs mt-1.5 font-light leading-relaxed">
                    El escenario perfecto en Ambato para disfrutar de la mejor parrilla de autor y momentos inolvidables.
                  </p>
                </div>

                {/* Styled Image Frame */}
                <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5] w-full overflow-hidden rounded-xl relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent z-20 pointer-events-none" />
                  <img
                    src="/whatsapp_facade.jpg"
                    alt="Vista Detallada de Gastrobar Los Narcisos"
                    className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Down arrow marker */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <button
          onClick={scrollToMenu}
          className="p-1.5 text-stone-400 hover:text-[#C8860A] transition-colors cursor-pointer animate-bounce"
          aria-label="Ir abajo"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
