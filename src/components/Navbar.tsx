import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Menú', href: '#menu' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Reservaciones', href: '#reservaciones' },
    { name: 'Ubicación', href: '#ubicacion' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F0F0F]/95 text-white border-b border-zinc-800 shadow-lg backdrop-blur-md py-3'
          : 'bg-[#0F0F0F]/85 text-white/95 border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo del restaurante "Los Narcisos" */}
          <a
            href="#inicio"
            onClick={(e) => handleLinkClick(e, '#inicio')}
            className="flex items-center gap-3.5 group"
            id="logo-brand"
          >
            {/* Authentic Brand Logo Image - Increased presence by making it up to 3x larger and overlap on non-scroll! */}
            <div className="relative">
              <div className={`absolute inset-0 bg-[#C8860A]/25 rounded-full blur-[8px] group-hover:scale-110 transition-transform duration-300 ${
                isScrolled ? 'w-14 h-14' : 'w-20 h-20 sm:w-28 sm:h-28'
              }`} />
              <img
                src="/narcisos_logo.jpg"
                alt="Logo Gastrobar Los Narcisos"
                className={`rounded-full border border-[#C8860A]/70 group-hover:scale-105 transition-all duration-300 pointer-events-none object-cover shadow-xl relative z-10 ${
                  isScrolled 
                    ? 'w-14 h-14' 
                    : 'w-20 h-20 sm:w-28 sm:h-28 border-2 border-[#C8860A] -translate-y-1'
                }`}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif font-black tracking-widest text-white transition-all duration-300 ${
                isScrolled ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-white'
              }`}>
                LOS NARCISOS
              </span>
              <span className={`tracking-[0.1em] text-[#C8860A] uppercase font-bold transition-all duration-300 ${
                isScrolled ? 'text-[8px]' : 'text-[10px] sm:text-xs'
              }`}>
                ALITAS, PARRILLADAS & HAMBURGUESAS
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-sm font-medium hover:text-[#C8860A] transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C8860A] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-4">
            {/* Call button desk top */}
            <a
              href="tel:0998115077"
              className="hidden lg:flex items-center gap-2 bg-[#C8860A] hover:bg-[#A06B08] text-white px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 shadow-md group"
              id="call-btn-nav"
            >
              <Phone className="w-3.5 h-3.5 group-hover:animate-bounce" />
              <span>0998 115 077</span>
            </a>

            {/* Shopping Cart Trigger */}
            <button
              onClick={onCartClick}
              className="relative p-2 rounded-full bg-white/10 hover:bg-[#C8860A]/85 text-white transition-all duration-300 group cursor-pointer focus:outline-none"
              aria-label="Abrir carrito de pedidos"
              id="cart-trigger-btn"
            >
              <ShoppingCart className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0F0F0F]"
                  >
                    {cartCount}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
            
            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer focus:outline-none"
              aria-label="Toggle menú"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#1A1A1A] border-t border-zinc-800 font-sans"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-4 py-3 rounded-lg text-base font-semibold hover:bg-[#C8860A]/20 hover:text-[#C8860A] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-white/5 flex flex-col gap-3 px-4">
                <a
                  href="tel:0998115077"
                  className="flex items-center justify-center gap-2 bg-[#C8860A] text-white py-3 rounded-lg text-sm font-bold transition-transform active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  <span>Llamar al 0998 115 077</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
