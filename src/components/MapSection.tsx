import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export default function MapSection() {
  const latitude = -1.2270737080131162;
  const longitude = -78.58582962528914;
  const addressQuery = "Napoleón Tacoamán y Ricardo Callejas, sector Izamba - Ambato, Ecuador";
  
  // Directions and direct map target URLs
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressQuery)}`;

  return (
    <section id="ubicacion" className="py-24 bg-[#0F0F0F] font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#C8860A] text-xs font-bold uppercase tracking-[0.25em] flex items-center justify-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-[#C8860A]" />
            Nuestra Ubicación
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF7F2] tracking-tight mb-4">
            Ven a Disfrutar en Persona
          </h2>
          <p className="text-stone-400 font-light leading-relaxed text-sm sm:text-base">
            Estamos ubicados en una zona privilegiada y segura de Izamba. Te esperamos con un ambiente agradable, estacionamiento conveniente y el mejor sabor a la brasa.
          </p>
        </div>

        {/* Map layout & details card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="map-section-grid">
          
          {/* Col 1: Embedded Iframe (Interactive Map) */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-zinc-800 shadow-xl bg-[#1A1A1A] min-h-[350px] sm:min-h-[450px] relative">
            <iframe
              title="Google Maps Location - Los Narcisos"
              src={`https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=16&ie=UTF8&iwloc=B&output=embed`}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Col 2: Info details panel */}
          <div className="lg:col-span-4 bg-[#1A1A1A] p-8 rounded-2xl border border-zinc-800 shadow-md flex flex-col justify-between" id="map-info-pane">
            <div className="space-y-6">
              <div className="bg-[#0F0F0F] border border-zinc-800 p-4 rounded-xl text-white inline-block">
                <MapPin className="w-6 h-6 text-[#C8860A]" />
              </div>
              
              <div>
                <span className="text-xs uppercase tracking-widest text-[#C8860A] font-bold">
                  Dirección Oficial
                </span>
                <h3 className="font-serif text-xl font-bold text-white mt-1 mb-2">
                  Los Narcisos
                </h3>
                <p className="text-stone-400 text-sm font-light leading-relaxed">
                  Napoleón Tacoamán y Ricardo Callejas, sector Izamba — Ambato, Ecuador.
                </p>
              </div>

              <div className="border-t border-zinc-800 pt-6">
                <span className="text-xs uppercase tracking-widest text-[#C8860A] font-bold">
                  Coordenadas GPS
                </span>
                <p className="text-stone-400 font-mono text-xs mt-1">
                  Latitud: {Math.abs(latitude).toFixed(6)}° S <br /> Longitud: {Math.abs(longitude).toFixed(6)}° O
                </p>
              </div>

              <div className="border-t border-zinc-800 pt-6">
                <span className="text-xs uppercase tracking-widest text-[#C8860A] font-bold block mb-2">
                  ¿Cómo Llegar?
                </span>
                <p className="text-stone-400 text-xs font-light leading-relaxed">
                  Estamos a pocos minutos del parque de Izamba, en una zona de fácil acceso y con amplias facilidades de parqueo para que disfrutes sin preocupaciones.
                </p>
              </div>
            </div>

            {/* Navigation action buttons */}
            <div className="mt-8 pt-6 border-t border-zinc-800 space-y-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#C8860A] hover:bg-[#A06B08] text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm text-center"
                id="get-directions-btn"
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>Cómo Llegar</span>
              </a>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#0F0F0F] hover:bg-zinc-800 text-white border border-zinc-800 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs text-center"
                id="view-on-maps-btn"
              >
                <ExternalLink className="w-4 h-4 text-[#C8860A]" />
                <span>Ver en Google Maps</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
