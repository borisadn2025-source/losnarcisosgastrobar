import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Phone, Send, Info } from 'lucide-react';

export default function Reservaciones() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    guestsCount: '2',
    date: '',
    time: '',
    eventType: 'Cumpleaños',
    additionalMessage: ''
  });

  const [isSent, setIsSent] = useState(false);

  const eventTypes = [
    'Cumpleaños',
    'Reunión Familiar',
    'Cena Romántica',
    'Evento de Catering',
    'Reunión de Negocios',
    'Otro Evento Especial'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Verification
    if (!formData.fullName || !formData.phone || !formData.date || !formData.time) {
      alert('Por favor, completa los campos principales de reserva (Nombre, Teléfono, Fecha y Hora).');
      return;
    }

    // Creating beautiful message for reservation
    let msg = `¡Hola, Gastrobar Los Narcisos! ✨ me gustaría confirmar mi reserva con ustedes, adjunto los detalles de la misma, quedo pendiente de su respuesta.\n\n`;
    msg += `*📅 SOLICITUD DE RESERVA*\n`;
    msg += `===================================\n`;
    msg += `*Nombre:* ${formData.fullName}\n`;
    msg += `*WhatsApp:* ${formData.phone}\n`;
    msg += `*Nro Personas:* ${formData.guestsCount} personas\n`;
    msg += `*Fecha Reservada:* ${formData.date}\n`;
    msg += `*Hora:* ${formData.time}\n`;
    msg += `*Tipo de Evento:* ${formData.eventType}\n`;
    
    if (formData.additionalMessage.trim()) {
      msg += `*Mensaje especial:* "${formData.additionalMessage.trim()}"\n`;
    }
    
    msg += `===================================\n`;

    const encoded = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/593998115077?text=${encoded}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <section id="reservaciones" className="py-24 bg-[#0F0F0F] text-white relative font-sans overflow-hidden">
      {/* Visual Grill/Coal background touch */}
      <div className="absolute inset-x-0 bottom-0 top-0 opacity-5 bg-[radial-gradient(#C8860A_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#C8860A]/5 rounded-full -translate-x-12 translate-y-12 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Column 1: Info */}
          <div className="lg:col-span-5 text-left" id="reservation-info-pane">
            <span className="text-[#C8860A] text-xs font-bold uppercase tracking-[0.25em] mb-3 inline-block">
              Planifica tu Ocasión Especial
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Reserva una Mesa con Nosotros
            </h2>
            <p className="text-stone-300 font-light text-sm sm:text-base leading-relaxed mb-8">
              ¿Tienes una celebración en camino o deseas garantizar tu espacio para disfrutar los mejores asados de Ambato? Rellena nuestro formulario rápido. Nos encargaremos de preparar todo para recibirte a ti y a tus seres queridos como se merecen.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3 bg-white/5 border border-white/10 p-5 rounded-xl backdrop-blur-md">
                <Info className="w-5 h-5 text-[#C8860A] shrink-0 mt-0.5" />
                <div className="text-xs text-stone-300 leading-relaxed">
                  <strong className="text-white block font-bold text-sm mb-1">Importante:</strong>
                  Las reservaciones deben realizarse al menos con 24 horas de anticipación. Su reserva solo será válida una vez confirmada por nuestro equipo mediante mensaje de WhatsApp.
                </div>
              </div>

              {/* Direct call buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="tel:0998115077"
                  className="bg-[#C8860A] hover:bg-[#A06B08] text-white py-3.5 px-6 rounded-lg text-xs sm:text-sm font-bold shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer group"
                  id="direct-call-btn"
                >
                  <Phone className="w-4 h-4 group-hover:animate-bounce" />
                  <span>Llamar Ahora (0998115077)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Interactive Form */}
          <div className="lg:col-span-7" id="reservation-form-pane">
            <div className="bg-[#1A1A1A] text-[#FAF7F2] p-6 sm:p-10 rounded-2xl shadow-2xl border border-zinc-800 font-sans">
              <h3 className="font-serif text-2xl font-bold text-white mb-2 text-center sm:text-left">
                Detalles de tu Reserva
              </h3>
              <p className="text-xs text-stone-400 font-light mb-8 text-center sm:text-left">
                Completa los datos para coordinar tu mesa por mensajería automática de WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5" id="reservation-form">
                
                {/* 2 columns row for Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Ej. María Fernanda"
                      className="w-full px-4 py-3 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-xl text-xs sm:text-sm text-[#FAF7F2] placeholder-stone-500 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Número Celular/WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ej. 0998115077"
                      className="w-full px-4 py-3 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-xl text-xs sm:text-sm text-[#FAF7F2] placeholder-stone-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* 3 columns row for Guests, Date, Time */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Nro. de Invitados *
                    </label>
                    <div className="relative">
                      <select
                        name="guestsCount"
                        value={formData.guestsCount}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-xl text-xs sm:text-sm text-[#FAF7F2] outline-none transition-colors appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, '10 o más'].map((num) => (
                          <option key={num} value={num} className="bg-[#1A1A1A]">
                            {num} {num === 1 ? 'Persona' : 'Personas'}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-400">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Fecha Deseada *
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-xl text-xs sm:text-sm text-[#FAF7F2] outline-none transition-colors [color-scheme:dark]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                      Hora de Reunión *
                    </label>
                    <input
                      type="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-xl text-xs sm:text-sm text-[#FAF7F2] outline-none transition-colors [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Event Category dropdown */}
                <div>
                  <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                    Categoría / Motivo del Evento
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-xl text-xs sm:text-sm text-[#FAF7F2] outline-none transition-colors"
                  >
                    {eventTypes.map((evt) => (
                      <option key={evt} value={evt} className="bg-[#1A1A1A]">
                        {evt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Additional Text message */}
                <div>
                  <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                    Requerimientos o Mensaje Especial (Opcional)
                  </label>
                  <textarea
                    name="additionalMessage"
                    rows={3}
                    value={formData.additionalMessage}
                    onChange={handleInputChange}
                    placeholder="Ej. Por favor, desearíamos una mesa con silla alta para bebé, o decoración sencilla de cumpleaños."
                    className="w-full px-4 py-3 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-xl text-xs sm:text-sm text-[#FAF7F2] outline-none transition-colors resize-none placeholder-stone-500"
                  />
                </div>

                {/* Call to send reservation */}
                <button
                  type="submit"
                  className={`w-full py-4 px-6 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all duration-300 ${
                    isSent
                      ? 'bg-emerald-600 text-white animate-pulse'
                      : 'bg-[#C8860A] hover:bg-[#a06b08] text-white'
                  }`}
                  id="submit-reservation-btn"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSent ? '¡Reserva Solicitada!' : 'Enviar mi Reserva por WhatsApp'}</span>
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
