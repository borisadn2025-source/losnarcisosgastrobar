export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'alitas' | 'hamburguesas' | 'asados' | 'papas' | 'bebidas';
  image: string;
  flavors?: string[]; // Para las alitas
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  selectedFlavor?: string; // Para compatibilidad
  selectedFlavors?: string[]; // Múltiples sabores de alitas
  selectedSide?: string; // Opción de acompañamiento de asados
  specialNotes?: string;
}

export interface ReservationData {
  fullName: string;
  phone: string;
  guestsCount: number;
  date: string;
  time: string;
  eventType: string;
  additionalMessage?: string;
}
