import { motion } from 'motion/react';
import { X, Plus, Minus, Trash2, Send, RotateCcw, MessageSquare, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'domicilio' | 'retiro'>('domicilio');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [cartNotes, setCartNotes] = useState('');

  const total = cartItems.reduce((acc, item) => {
    return acc + item.menuItem.price * item.quantity;
  }, 0);

  const handleSendWhatsApp = () => {
    if (cartItems.length === 0) return;

    // Formatting elegant message text for WhatsApp
    let message = `¡Hola! 👋 Acabo de terminar de seleccionar mis productos en el carrito. Quisiera asesoría para realizar el pago y coordinar el envío de mi pedido. Aquí les dejo el resumen de lo que elegí:\n\n`;
    message += `*🍗 NUEVO PEDIDO - LOS NARCISOS*\n`;
    message += `===================================\n`;
    
    if (customerName.trim()) {
      message += `*Cliente:* ${customerName.trim()}\n`;
    }
    
    message += `*Método:* ${deliveryMethod === 'domicilio' ? '🛵 Entrega a Domicilio' : '🥡 Retiro por el Local'}\n`;
    
    if (deliveryMethod === 'domicilio' && deliveryAddress.trim()) {
      message += `*Dirección:* ${deliveryAddress.trim()}\n`;
    }
    
    message += `\n*🛒 DETALLES DEL PEDIDO:*\n`;
    message += `-----------------------------------\n`;

    cartItems.forEach((item) => {
      // Salsas
      let flavorDetail = '';
      if (item.selectedFlavors && item.selectedFlavors.length > 0) {
        flavorDetail = ` [Salsas: ${item.selectedFlavors.join(', ')}]`;
      } else if (item.selectedFlavor) {
        flavorDetail = ` [Salsa: ${item.selectedFlavor}]`;
      }

      // Acompañamiento
      const sideDetail = item.selectedSide ? ` [Acompañamiento: ${item.selectedSide}]` : '';

      const notesStr = item.specialNotes ? ` \n   _(Nota: "${item.specialNotes}")_` : '';
      const itemSubtotal = (item.menuItem.price * item.quantity).toFixed(2);
      
      message += `• *${item.quantity}x* ${item.menuItem.name}${flavorDetail}${sideDetail}\n`;
      message += `  P. Unit: $${item.menuItem.price.toFixed(2)} | Subtotal: *$${itemSubtotal}*${notesStr}\n\n`;
    });

    message += `-----------------------------------\n`;
    
    if (cartNotes.trim()) {
      message += `*Notas Generales:* "${cartNotes.trim()}"\n\n`;
    }
    
    message += `*💰 TOTAL NETO A PAGAR: $${total.toFixed(2)}*\n`;
    message += `===================================\n`;

    // Send to WhatsApp: 0998115077
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/593998115077?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noreferrer,noopener');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="w-screen max-w-md bg-[#1B1B1B] text-[#FAF7F2] border-l border-zinc-800 shadow-2xl flex flex-col justify-between"
          id="cart-drawer-panel"
        >
          {/* Header */}
          <div className="bg-[#0F0F0F] py-5 px-6 text-white flex items-center justify-between border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C8860A]" />
              <h3 className="text-lg font-serif font-bold tracking-wide">
                Tu Pedido de hoy
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content (Scrollable) */}
          <div className="flex-1 overflow-y-auto py-6 px-6 space-y-6">
            {cartItems.length > 0 ? (
              <>
                {/* List of select items */}
                <div className="space-y-4" id="cart-items-list">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C8860A]">
                    Artículos Seleccionados ({cartItems.length})
                  </p>
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col p-3 bg-[#0F0F0F] rounded-xl border border-zinc-800 group relative"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <h4 className="font-bold text-sm text-[#FAF7F2] truncate">
                            {item.menuItem.name}
                          </h4>
                          <span className="text-xs font-extrabold text-[#C8860A] ml-2">
                            ${(item.menuItem.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        {item.selectedFlavors && item.selectedFlavors.length > 0 ? (
                          <div className="flex flex-wrap gap-1 mt-1">
                            <span className="inline-block text-[10px] bg-[#C8860A]/10 text-[#C8860A] font-bold px-2.5 py-0.5 rounded-md border border-[#C8860A]/20">
                              Salsas: {item.selectedFlavors.join(', ')}
                            </span>
                          </div>
                        ) : item.selectedFlavor ? (
                          <span className="inline-block mt-1 text-[10px] bg-[#C8860A]/10 text-[#C8860A] font-bold px-2 py-0.5 rounded-sm">
                            Salsa: {item.selectedFlavor}
                          </span>
                        ) : null}

                        {item.selectedSide && (
                          <div className="mt-1">
                            <span className="inline-block text-[10px] bg-[#1a2e1a] text-[#4ade80] font-bold px-2.5 py-0.5 rounded-md border border-[#22c55e]/25">
                              Acompañamiento: {item.selectedSide}
                            </span>
                          </div>
                        )}
                        
                        {/* Notes per item if present */}
                        {item.specialNotes && (
                          <p className="text-[11px] text-stone-500 italic mt-1 line-clamp-1">
                            &ldquo;{item.specialNotes}&rdquo;
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity Selector */}
                          <div className="flex items-center border border-zinc-800 rounded-md bg-[#1B1B1B]">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  onUpdateQuantity(item.id, item.quantity - 1);
                                } else {
                                  onRemoveItem(item.id);
                                }
                              }}
                              className="p-1 px-2 text-stone-300 hover:bg-zinc-800 transition-colors cursor-pointer"
                              aria-label="Disminuir"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-bold text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1 px-2 text-stone-300 hover:bg-zinc-800 transition-colors cursor-pointer"
                              aria-label="Aumentar"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Quick delete button */}
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-stone-400 hover:text-red-400 p-1.5 transition-colors cursor-pointer"
                            aria-label="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <hr className="border-zinc-800/80" />

                {/* Customer Information (Great addition for real-world usability) */}
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C8860A]">
                    Datos de Entrega
                  </p>
                  
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Juan Pérez"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-lg text-xs outline-none text-[#FAF7F2] placeholder-stone-500"
                    />
                  </div>

                  {/* Delivery Mode Tab */}
                  <div className="grid grid-cols-2 gap-2 bg-[#0F0F0F] border border-zinc-800 p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('domicilio')}
                      className={`text-xs py-1.5 font-bold rounded-md transition-all cursor-pointer ${
                        deliveryMethod === 'domicilio' ? 'bg-zinc-800 text-[#FAF7F2] shadow-xs' : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      💡 A Domicilio
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('retiro')}
                      className={`text-xs py-1.5 font-bold rounded-md transition-all cursor-pointer ${
                        deliveryMethod === 'retiro' ? 'bg-zinc-800 text-[#FAF7F2] shadow-xs' : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      🥡 Para Retirar
                    </button>
                  </div>

                  {/* Address (conditional) */}
                  {deliveryMethod === 'domicilio' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-xs font-bold text-stone-300 mb-1">
                        Dirección para Envío
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. Calle 12 de Noviembre y Maldonado"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full px-3 py-3 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-lg text-xs outline-none shadow-sm text-[#FAF7F2] placeholder-stone-500"
                      />
                    </motion.div>
                  )}

                  {/* Special Notes */}
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">
                      Instrucciones Especiales del Pedido
                    </label>
                    <textarea
                      placeholder="Ej. Favor agregar cubiertos. Que las alitas estén bien cocinadas."
                      value={cartNotes}
                      onChange={(e) => setCartNotes(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 bg-[#0F0F0F] border border-zinc-800 focus:border-[#C8860A] rounded-lg text-xs outline-none text-[#FAF7F2] placeholder-stone-500 resize-none"
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="h-96 flex flex-col items-center justify-center text-center px-4">
                <span className="text-5xl mb-4">🍗</span>
                <p className="font-serif text-lg font-bold text-white mb-1">
                  Tu carrito está vacío
                </p>
                <p className="text-xs text-stone-500 font-light max-w-xs mb-6">
                  Añade deliciosas alitas, asados o hamburguesas desde la sección del menú para iniciar tu pedido.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#C8860A] hover:bg-[#A06B08] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Explorar Platos
                </button>
              </div>
            )}
          </div>

          {/* Footer controls (fixed bottom) */}
          {cartItems.length > 0 && (
            <div className="border-t border-zinc-800 p-6 space-y-4 bg-[#0F0F0F]">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-stone-400 uppercase tracking-widest">
                  Total de tu Orden:
                </span>
                <span className="text-2xl font-extrabold text-[#C8860A] font-sans">
                  ${total.toFixed(2)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {/* Confirm order */}
                <button
                  onClick={handleSendWhatsApp}
                  className="w-full py-3 bg-[#C8860A] hover:bg-[#A06B08] text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all duration-300 cursor-pointer"
                  id="checkout-whatsapp-btn"
                >
                  <MessageSquare className="w-4.5 h-4.5 fill-current" />
                  <span>Confirmar Pedido por WhatsApp</span>
                </button>

                {/* Empty Cart */}
                <button
                  type="button"
                  onClick={onClearCart}
                  className="w-full py-2 bg-transparent hover:bg-red-950/20 text-stone-400 hover:text-red-400 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  id="clear-cart-btn"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Vaciar mi Carrito</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
