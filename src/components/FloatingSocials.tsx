import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function FloatingSocials() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const socials = [
    {
      name: 'WhatsApp',
      url: `https://wa.me/593998115077?text=${encodeURIComponent('¡Hola, Gastrobar Los Narcisos! 🍹🍔 Me gustaría obtener más información. Por favor, ayúdenme tomando mi pedido, Gracias')}`,
      color: 'bg-[#25D366] hover:shadow-[#25D366]/40',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.261 2.266 3.504 5.278 3.504 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.1 1.45 4.8 1.45 5.4 0 9.8-4.4 9.8-9.8 0-2.6-1-5-2.9-6.8-1.9-1.9-4.3-2.9-6.9-2.9-5.4 0-9.8 4.4-9.8 9.8 0 1.9.5 3.7 1.5 5.3l-.9 3.5 3.5-.9z" />
        </svg>
      )
    },
    {
      name: 'TikTok',
      url: 'https://vt.tiktok.com/ZSQCUKdhe/',
      color: 'bg-[#000000] hover:shadow-black/40 border border-stone-800',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.03 2.61-.01 3.91-.02.08 1.53.63 3.01 1.62 4.14.99 1.14 2.39 1.83 3.88 1.98.01 1.29-.01 2.58-.01 3.87-1.41-.01-2.79-.49-3.92-1.37-.15-.11-.29-.24-.43-.37-.01 1.84.02 3.68-.01 5.51-.09 2.22-.96 4.33-2.48 5.92-1.52 1.59-3.69 2.54-5.93 2.67-2.31.13-4.63-.56-6.44-2-1.81-1.44-2.89-3.62-3.03-5.91-.14-2.34.63-4.69 2.14-6.46 1.51-1.77 3.73-2.8 6.04-2.85v3.91c-1.45-.04-2.91.54-3.83 1.65-.92 1.11-1.19 2.63-.73 4.02.46 1.39 1.69 2.45 3.14 2.69 1.45.24 2.95-.31 3.82-1.49.87-1.18.99-2.77.94-4.2V0h2.15z" />
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/gastrobarlosnarcisos0?utm_source=qr',
      color: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:shadow-pink-600/40',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      )
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/share/1E4SVx7gmC/',
      color: 'bg-[#1877F2] hover:shadow-[#1877F2]/40',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    }
  ];

  return (
    <div className="fixed right-4 bottom-6 z-40 flex flex-col gap-3 font-sans" id="floating-social-rail">
      {socials.map((platform, index) => (
        <div key={platform.name} className="flex items-center justify-end relative">
          
          {/* Label triggered on hover */}
          <AnimatePresence>
            {hoveredIndex === index && (
              <motion.div
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="absolute right-14 bg-[#1A1A1A] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap border border-[#C8860A]/30"
              >
                {platform.name}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Social button bubble */}
          <a
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-112 hover:-translate-y-0.5 ${platform.color}`}
            aria-label={`Visitar nuestro ${platform.name}`}
          >
            {platform.icon}
          </a>

        </div>
      ))}
    </div>
  );
}
