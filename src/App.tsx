import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Promociones from './components/Promociones';
import MenuSection from './components/MenuSection';
import Nosotros from './components/Nosotros';
import Reservaciones from './components/Reservaciones';
import MapSection from './components/MapSection';
import Contacto from './components/Contacto';
import FloatingSocials from './components/FloatingSocials';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { MenuItem, CartItem } from './types';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Load cart from localStorage upon mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('narcisos_cart');
      if (stored) {
        setCartItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error("No se pudo cargar el carrito desde localStorage", e);
    }
  }, []);

  // Save cart to localStorage
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    try {
      localStorage.setItem('narcisos_cart', JSON.stringify(items));
    } catch (e) {
      console.error("No se pudo guardar el carrito en localStorage", e);
    }
  };

  const handleAddItem = (
    menuItem: MenuItem, 
    selectedFlavors?: string[] | string, 
    selectedSide?: string, 
    flavorCompat?: string
  ) => {
    // Si viene selectedFlavors como un string individual (desde el comp Promociones), lo transformamos en array
    let finalFlavors: string[] | undefined = undefined;
    if (selectedFlavors) {
      if (Array.isArray(selectedFlavors)) {
        finalFlavors = selectedFlavors;
      } else if (typeof selectedFlavors === 'string') {
        finalFlavors = [selectedFlavors];
      }
    } else if (flavorCompat) {
      finalFlavors = [flavorCompat];
    }

    // Generar un ID único que respete sabores de alitas y acompañamiento de asados
    let uniqueId = menuItem.id;
    if (finalFlavors && finalFlavors.length > 0) {
      uniqueId += `-${[...finalFlavors].sort().join('-')}`;
    }
    if (selectedSide) {
      uniqueId += `-${selectedSide.replace(/\s+/g, '')}`;
    }

    const existingIndex = cartItems.findIndex((item) => item.id === uniqueId);
    if (existingIndex !== -1) {
      // Existe: incrementar cantidad
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      saveCart(updated);
    } else {
      // Nuevo: añadir al carrito
      const newItem: CartItem = {
        id: uniqueId,
        menuItem,
        quantity: 1,
        selectedFlavors: finalFlavors,
        selectedFlavor: finalFlavors && finalFlavors.length > 0 ? finalFlavors[0] : undefined,
        selectedSide,
      };
      saveCart([...cartItems, newItem]);
    }
  };

  const handleUpdateQuantity = (uniqueId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(uniqueId);
      return;
    }
    const updated = cartItems.map((item) => {
      if (item.id === uniqueId) {
        return { ...item, quantity };
      }
      return item;
    });
    saveCart(updated);
  };

  const handleRemoveItem = (uniqueId: string) => {
    const updated = cartItems.filter((item) => item.id !== uniqueId);
    saveCart(updated);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  // Compute total items selected
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div id="los-narcisos-app" className="relative min-h-screen bg-[#0F0F0F] text-[#FAF7F2] antialiased selection:bg-[#C8860A]/30 selection:text-[#FAF7F2]">
      {/* 1. Bar Superior */}
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
      />

      {/* 2. Hero Portada */}
      <Hero
        onOrderClick={() => setCartOpen(true)}
      />

      {/* Main container of the page sections */}
      <main id="main-content">
        {/* Promociones Especiales Destacadas */}
        <Promociones
          onAddPromoItem={handleAddItem}
        />

        {/* 3. Menú Completo */}
        <MenuSection
          onAddItem={handleAddItem}
        />

        {/* 5. Nosotros */}
        <Nosotros />

        {/* 6. Reservaciones */}
        <Reservaciones />

        {/* 7. Ubicación */}
        <MapSection />

        {/* 9. Contacto */}
        <Contacto />
      </main>

      {/* 8. Botones Flotantes de Redes Sociales */}
      <FloatingSocials />

      {/* 10. Pie de Página */}
      <Footer />

      {/* 4. Carrito de Pedidos Lateral */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
