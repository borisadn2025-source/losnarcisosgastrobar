import React from 'react';
import { Flame } from 'lucide-react';

export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const offset = 80;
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

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Menú', href: '#menu' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Reservaciones', href: '#reservaciones' },
    { name: 'Ubicación', href: '#ubicacion' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <footer className="bg-[#1A1A1A] text-stone-400 font-sans border-t border-stone-800 relative z-10" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Grid content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 items-start mb-12">
          
          {/* Col 1 Brand logo representation */}
          <div className="lg:col-span-4 space-y-4" id="footer-logo-pane">
            <a
              href="#inicio"
              onClick={(e) => handleScrollTo(e, '#inicio')}
              className="flex items-center gap-2.5"
            >
              <svg
                className="w-8 h-8 text-[#C8860A]"
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <circle cx="50" cy="50" r="12" fill="#C8860A" />
                <path d="M50 15 C54 30, 46 30, 50 15 Z" fill="#C8860A" transform="rotate(0, 50, 50)" />
                <path d="M50 15 C54 30, 46 30, 50 15 Z" fill="#C8860A" transform="rotate(60, 50, 50)" />
                <path d="M50 15 C54 30, 46 30, 50 15 Z" fill="#C8860A" transform="rotate(120, 50, 50)" />
                <path d="M50 15 C54 30, 46 30, 50 15 Z" fill="#C8860A" transform="rotate(180, 50, 50)" />
                <path d="M50 15 C54 30, 46 30, 50 15 Z" fill="#C8860A" transform="rotate(240, 50, 50)" />
                <path d="M50 15 C54 30, 46 30, 50 15 Z" fill="#C8860A" transform="rotate(300, 50, 50)" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="#C8860A" strokeWidth="1.5" strokeDasharray="4 2" />
              </svg>
              <div className="flex flex-col text-left">
                <span className="font-serif text-lg font-bold tracking-wider text-white">
                  LOS NARCISOS
                </span>
                <span className="text-[8px] sm:text-[9px] tracking-[0.05em] text-[#C8860A] uppercase font-bold">
                  ALITAS, PARRILLADAS & HAMBURGUESAS
                </span>
              </div>
            </a>
            <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm">
              Sabor auténtico y experiencia única en asados al carbón, hamburguesas y las alitas más codiciadas de Izamba, Ambato. Nos mueve la excelencia culinaria y la cordialidad.
            </p>
          </div>

          {/* Col 2 Quick Links list */}
          <div className="lg:col-span-3 space-y-4" id="footer-links-pane">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">
              Suscripción Rápida
            </h4>
            <ul className="space-y-2.5 text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="hover:text-[#C8860A] transition-colors duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 Operation Summary */}
          <div className="lg:col-span-5 space-y-4" id="footer-schedule-pane">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">
              Contacto y Horarios
            </h4>
            
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              <strong>Ubicación:</strong> Napoleón Tacoamán y Ricardo Callejas, sector Izamba — Ambato, Ecuador.
            </p>

            <p className="text-xs text-stone-400 font-light leading-relaxed">
              <strong>Horario:</strong> Martes a Domingo de 16:00 a 22:00.
            </p>

            <p className="text-xs text-[#C8860A] font-bold">
              Reservaciones y Delivery: 0998115077
            </p>
          </div>

        </div>

        {/* Closing details & Copyright */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-stone-500">
          <p>© 2025 Los Narcisos – Todos los derechos reservados.</p>
          <div className="flex items-center gap-1">
            <span>Tradición parrillera en Ambato</span>
            <Flame className="w-3 h-3 text-[#C8860A] fill-current" />
          </div>
        </div>

      </div>
    </footer>
  );
}
