import { motion } from 'motion/react';
import { Phone, Clock, MapPin, Users, UtensilsCrossed, CalendarDays, Flame } from 'lucide-react';

export default function Nosotros() {
  const stats = [
    {
      icon: <Phone className="w-5 h-5 text-white" />,
      title: 'Reservaciones',
      value: '0998115077',
      link: 'tel:0998115077',
      color: 'bg-[#C8860A]'
    },
    {
      icon: <Clock className="w-5 h-5 text-white" />,
      title: 'Horario',
      value: '16:00 – 22:00',
      link: '#',
      color: 'bg-zinc-800'
    },
    {
      icon: <MapPin className="w-5 h-5 text-white" />,
      title: 'Dirección',
      value: 'Napoleón Tacoamán y Ricardo Callejas, Ambato',
      link: '#ubicacion',
      color: 'bg-[#C8860A]'
    }
  ];

  return (
    <section id="nosotros" className="py-24 bg-[#0F0F0F] relative font-sans overflow-hidden">
      {/* Decorative vector shape background */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-[#C8860A]/1 rounded-full -translate-y-12 translate-x-12 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Column 1: Core Values Display Card (Image-free replacement) */}
          <div className="lg:col-span-5 relative" id="nosotros-image-column">
            <div className="relative rounded-2xl bg-gradient-to-b from-[#1C110C] to-[#121212] p-8 sm:p-10 shadow-2xl border border-zinc-800/80 flex flex-col justify-between aspect-[3/4]">
              {/* Top Accent Icon & Ribbon */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-[#C8860A]/10 rounded-xl flex items-center justify-center border border-[#C8860A]/20">
                  <Flame className="w-6 h-6 text-[#C8860A]" />
                </div>
                <span className="bg-[#C8860A]/10 text-[#C8860A] border border-[#C8860A]/20 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                  Sabor Tradicional
                </span>
              </div>

              {/* Main Typography content */}
              <div>
                <h3 className="font-serif text-3xl font-bold text-white mb-4 leading-tight">
                  Hecho 100% <br />
                  <span className="text-[#C8860A]">al Carbón</span>
                </h3>
                <p className="text-stone-300 text-sm font-light leading-relaxed mb-6">
                  Utilizamos carbón de quebracho seleccionado para conferir ese ahumado inconfundible rústico que rinde homenaje a la parrilla ecuatoriana tradicional.
                </p>
              </div>

              {/* Grid of micro-values with icons */}
              <div className="space-y-4 pt-6 border-t border-zinc-800/80">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C8860A]" />
                  <span className="text-xs text-stone-200 font-semibold tracking-wide">Alitas y Hamburguesas Gourmet</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C8860A]" />
                  <span className="text-xs text-stone-200 font-semibold tracking-wide">Porciones Abundantes y Auténticas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C8860A]" />
                  <span className="text-xs text-stone-200 font-semibold tracking-wide">Salsas Artesanales de la Casa</span>
                </div>
              </div>

              {/* Ambient warmth backdrop blur */}
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#C8860A]/5 rounded-full blur-2xl pointer-events-none" />
            </div>

            {/* Accent Floating Banner */}
            <div className="absolute -top-6 -right-6 bg-[#C8860A] text-white p-5 rounded-2xl shadow-xl hidden sm:block max-w-[200px] border-4 border-[#1A1A1A]">
              <span className="block text-3xl font-extrabold text-white">100%</span>
              <span className="block text-xs uppercase tracking-wider font-bold text-stone-100 mt-1">
                Ingredientes Frescos
              </span>
            </div>
          </div>

          {/* Column 2: Narrative text */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="nosotros-content-column">
            <span className="text-[#C8860A] text-xs font-bold uppercase tracking-[0.25em] mb-3 inline-block">
              Nuestra Historia y Misión
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF7F2] tracking-tight mb-6 leading-tight">
              Los Narcisos: Pasión por las Brasas, Amor por la Sazón
            </h2>
            
            <p className="text-stone-400 text-sm sm:text-base font-light leading-relaxed mb-6">
              Nacidos bajo el compromiso de crear momentos gastronómicos memorables, en <strong>Los Narcisos</strong> transformamos la parrillada tradicional en una verdadera obra de arte. Ubicados en el sector Izamba, en Ambato, nos enorgullece ofrecer un ambiente acogedor y el aroma incomparable de los mejores asados a la brasa elaborados minuciosamente cada tarde.
            </p>
            <p className="text-stone-400 text-sm sm:text-base font-light leading-relaxed mb-8">
              Nuestra misión es brindar a nuestros clientes: alitas irresistibles, hamburguesas jugosas, parrilladas perfectas y asados llenos de sabor. La combinación ideal de calidad, frescura y porciones generosas para una experiencia que siempre querrás repetir..
            </p>

            {/* Quick Cards of Contact in Nosotros */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {stats.map((stat, idx) => (
                <a
                  key={idx}
                  href={stat.link}
                  className="bg-[#1A1A1A] p-4 rounded-xl border border-zinc-800 hover:border-[#C8860A]/30 hover:shadow-md transition-all duration-300 group flex items-start gap-3"
                >
                  <div className={`p-2 rounded-lg ${stat.color} shrink-0`}>
                    {stat.icon}
                  </div>
                  <div>
                    <span className="block text-[11px] text-stone-500 font-bold uppercase tracking-wider">
                      {stat.title}
                    </span>
                    <span className="block text-xs font-extrabold text-white group-hover:text-[#C8860A] transition-colors leading-tight">
                      {stat.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Extra Services Banner */}
            <div className="border-t border-zinc-800 pt-8" id="nosotros-services">
              <h4 className="text-xs uppercase tracking-widest font-extrabold text-white mb-4">
                Servicios Especiales
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Catering */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-full bg-emerald-950/40 text-emerald-500">
                    <UtensilsCrossed className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h5 className="font-bold text-stone-100 text-sm">Servicio de Catering</h5>
                    <p className="text-xs text-stone-400 font-light mt-0.5">
                      Llevamos lo mejor de nuestra parrilla a tus eventos privados, bodas o reuniones corporativas.
                    </p>
                  </div>
                </div>

                {/* Eventos */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-full bg-amber-950/40 text-[#C8860A]">
                    <CalendarDays className="w-5 h-5 text-[#C8860A]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-stone-100 text-sm">Organización de Eventos</h5>
                    <p className="text-xs text-stone-400 font-light mt-0.5">
                      Celebra tus fechas especiales con nosotros: cumpleaños, aniversarios y reuniones de trabajo.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
