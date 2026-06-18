import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Phone, MapPin, Clock, MessageSquare, QrCode, Copy, Check, Award } from 'lucide-react';

export default function Contacto() {
  const [websiteUrl, setWebsiteUrl] = useState('https://ais-pre-nrmzcvr4lqwwwxi763bxyo-578833683051.us-east1.run.app');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const currentUrl = window.location.href.split('?')[0];
      // Si el sitio se previsualiza en localhost o en la URL de desarrollo interna (ais-dev-),
      // forzamos a que el QR genere el enlace directo público de previsualización (ais-pre-)
      if (currentUrl.includes('localhost') || currentUrl.includes('ais-dev-') || currentUrl.includes('127.0.0.1')) {
        setWebsiteUrl('https://ais-pre-nrmzcvr4lqwwwxi763bxyo-578833683051.us-east1.run.app');
      } else {
        setWebsiteUrl(currentUrl);
      }
    }
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(websiteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contacts = [
    {
      icon: <Phone className="w-5 h-5 text-[#C8860A]" />,
      title: 'Llámanos directamente',
      value: '0998115077',
      sub: 'Llamada directa desde tu dispositivo',
      href: 'tel:0998115077'
    },
    {
      icon: <MapPin className="w-5 h-5 text-[#C8860A]" />,
      title: 'Visítanos en Ambato',
      value: 'Izamba, Ambato',
      sub: 'Napoleón Tacoamán y Ricardo Callejas',
      href: '#ubicacion'
    },
    {
      icon: <Clock className="w-5 h-5 text-[#C8860A]" />,
      title: 'Nuestro Horario',
      value: '16:00 a 22:00',
      sub: 'De Martes a Domingo',
      href: '#'
    }
  ];

  return (
    <section id="contacto" className="py-24 bg-[#0F0F0F] relative font-sans overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute left-0 top-0 w-80 h-80 bg-[#C8860A]/1 rounded-full -translate-x-12 -translate-y-12 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#C8860A] text-xs font-bold uppercase tracking-[0.25em] flex items-center justify-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-[#C8860A]" />
            Atención al Cliente
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF7F2] tracking-tight mb-4">
            Estamos Listos para Atenderte
          </h2>
          <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed">
            ¿Tienes dudas, deseas una cotización para eventos o prefieres ordenar directamente? Contáctanos a través de cualquiera de nuestros canales oficiales o escanea nuestro código de acceso.
          </p>
        </div>

        {/* Info Grid & Widget split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch" id="contacto-parent-grid">
          
          {/* Col 1: Card list (Left) */}
          <div className="lg:col-span-5 space-y-6" id="contacto-cards-col">
            <h3 className="font-serif text-2xl font-bold text-white mb-4">
              Canales de Comunicación
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed mb-6">
              Haz clic en cualquiera de nuestras tarjetas de contacto para iniciar un chat, activar una llamada telefónica directa o ver los detalles de conducción.
            </p>

            <div className="grid grid-cols-1 gap-4">
              {contacts.map((c, i) => (
                <a
                  key={i}
                  href={c.href}
                  className="flex items-center gap-4 p-5 bg-[#1A1A1A] hover:bg-zinc-800 border border-zinc-800 rounded-2xl shadow-md transition-all duration-300 hover:translate-x-1 group"
                >
                  <div className="p-3.5 bg-[#0F0F0F] rounded-xl border border-zinc-800 shadow-xs group-hover:scale-105 transition-transform shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <h4 className="text-stone-500 text-[10px] font-bold uppercase tracking-widest leading-none">
                      {c.title}
                    </h4>
                    <p className="font-bold text-white text-sm sm:text-base mt-1.5 group-hover:text-[#C8860A] transition-colors leading-tight">
                      {c.value}
                    </p>
                    <p className="text-xs text-stone-400 font-light mt-0.5">
                      {c.sub}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Chat direct Widget card (Center) */}
          <div className="lg:col-span-4" id="contacto-action-widget">
            <div className="bg-[#1A1A1A] border border-zinc-800 text-white p-7 sm:p-8 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden h-full">
              {/* Background amber flame accent */}
              <div className="absolute right-0 bottom-0 w-48 h-48 bg-[#C8860A]/5 rounded-full translate-x-10 translate-y-10 blur-2xl" />

              <div>
                <span className="text-[#C8860A] text-[10px] uppercase font-bold tracking-widest block mb-1">
                  Enlace Directo
                </span>
                <h3 className="font-serif text-2xl font-bold tracking-tight mb-3">
                  ¿Prefieres chatear?
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed mb-6">
                  Escríbenos directamente por WhatsApp. Nuestro equipo responderá tus inquietudes sobre reservas, menús, cotizaciones de catering o entregas en tiempo récord.
                </p>
              </div>

              <div>
                <a
                  href={`https://wa.me/593998115077?text=${encodeURIComponent('¡Hola, Gastrobar Los Narcisos! 🍹🍔 Me gustaría obtener más información. Por favor, ayúdenme tomando mi pedido, Gracias')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#C8860A] hover:bg-[#A06B08] text-white font-bold py-3 px-6 rounded-xl text-xs shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer w-full"
                  id="direct-write-whatsapp"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Escríbenos por WhatsApp</span>
                </a>
                
                <p className="text-[9px] text-stone-400 mt-3 font-mono">
                  Horario de respuestas: 16:00 – 22:00 (M-D)
                </p>
              </div>
            </div>
          </div>

          {/* Col 3: QR Code access card (Right) */}
          <div className="lg:col-span-3" id="contacto-qrcode-card" style={{ contentVisibility: 'auto' }}>
            <div className="bg-[#1A1A1A] border border-zinc-800 text-white p-6 sm:p-7 rounded-2xl shadow-xl flex flex-col items-center justify-between h-full relative overflow-hidden text-center">
              {/* Gold light accent */}
              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-32 h-32 bg-[#C8860A]/5 rounded-full -translate-y-16 blur-2xl pointer-events-none" />
              
              <div className="w-full flex flex-col items-center">
                <span className="text-[#C8860A] text-[10px] uppercase font-bold tracking-widest block mb-2 flex items-center gap-1.5 justify-center">
                  <QrCode className="w-3.5 h-3.5" />
                  Visualizar QR
                </span>
                <h3 className="font-serif text-lg font-bold tracking-tight mb-4">
                  Menú en tu Móvil
                </h3>

                {/* Scannable White base Container with Excavated central logo */}
                <div className="bg-white p-3 rounded-xl shadow-lg border border-zinc-200 inline-block mb-4 transition-transform duration-300 hover:scale-[1.03]">
                  <QRCodeSVG
                    value={websiteUrl}
                    size={120}
                    bgColor={"#FFFFFF"}
                    fgColor={"#0F0F0F"}
                    level={"H"}
                    includeMargin={false}
                    imageSettings={{
                      src: "/narcisos_logo.jpg",
                      x: undefined,
                      y: undefined,
                      height: 30,
                      width: 30,
                      excavate: true,
                    }}
                  />
                </div>

                <p className="text-stone-300 text-[11px] font-light leading-relaxed px-1">
                  Escanea con la cámara de tu teléfono móvil para acceder al menú completo del restaurante de forma inmediata.
                </p>
              </div>

              <div className="w-full mt-5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-stone-200 hover:text-white py-2.5 px-4 rounded-xl text-xs font-semibold transition-all duration-200 border border-zinc-700 hover:border-[#C8860A]/50 cursor-pointer"
                  id="copy-link-btn"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500 animate-bounce" />
                      <span className="text-emerald-400">¡Enlace Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Enlace</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
