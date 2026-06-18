import { MenuItem } from './types';

export const FLAVORS = ['BBQ', 'Maracuyá', 'Sweet CHILY\'S', 'Honey Mustard', 'Jack Daniel\'s'];

export const MENU_ITEMS: MenuItem[] = [
  // --- ALITAS ---
  {
    id: 'alitas-6',
    name: '6 Alitas',
    description: 'Sabrosas alitas de pollo acompañadas con deliciosas papas fritas y ensalada fresca.',
    price: 5.00,
    category: 'alitas',
    image: '/alitas_gourmet.jpg',
    flavors: FLAVORS
  },
  {
    id: 'alitas-9',
    name: '9 Alitas',
    description: 'Porción perfecta de 9 alitas jugosas con papas fritas y ensalada fresca de la casa.',
    price: 6.75,
    category: 'alitas',
    image: '/alitas_gourmet.jpg',
    flavors: FLAVORS
  },
  {
    id: 'alitas-12',
    name: '12 Alitas',
    description: 'Clásica combinación para compartir o para gran apetito. Incluye papas fritas y ensalada.',
    price: 9.40,
    category: 'alitas',
    image: '/alitas_gourmet.jpg',
    flavors: FLAVORS
  },
  {
    id: 'alitas-20',
    name: '20 Alitas',
    description: 'Generosa bandeja de 20 alitas crujientes listas para bañar en tu salsa favorita, con papas fritas y ensalada.',
    price: 16.50,
    category: 'alitas',
    image: '/martes_alitas.jpg',
    flavors: FLAVORS
  },
  {
    id: 'alitas-30',
    name: '30 Alitas',
    description: 'La opción definitiva familiar. 30 exquisitas alitas acompañadas de papas fritas abundantes y ensalada.',
    price: 25.99,
    category: 'alitas',
    image: '/martes_alitas.jpg',
    flavors: FLAVORS
  },

  // --- HAMBURGUESAS ---
  {
    id: 'burg-simple',
    name: 'Hamburguesa Simple',
    description: 'Carne seleccionada, vegetales frescos y nuestra deliciosa ensalada de acompañamiento.',
    price: 2.00,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'burg-clasica',
    name: 'Hamburguesa Clásica',
    description: '1/3 lb de res de primera, doble queso fundido, vegetales frescos, papas fritas crujientes y ensalada.',
    price: 3.75,
    category: 'hamburguesas',
    image: 'https://www.shutterstock.com/image-photo/delicious-hamburger-cheese-french-fries-260nw-2737091401.jpg'
  },
  {
    id: 'burg-hawaiana',
    name: 'Hamburguesa Hawaiana',
    description: '1/3 lb de res, doble queso, piña parrillera caramelizada, vegetales, papas crujientes, gaseosa fría y ensalada.',
    price: 5.75,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1582224530664-3df4cd9b3c43?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'burg-tocino',
    name: 'Hamburguesa Tocino',
    description: '1/3 lb de res premium, doble queso, tocino crujiente ahumado, vegetales, papas fritas, gaseosa y ensalada.',
    price: 5.75,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'burg-champi',
    name: 'Champiburger',
    description: '1/3 lb de res, doble queso fundido, vegetales selectos, champiñones salteados, papas fritas, gaseosa y ensalada.',
    price: 5.75,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3cee50f6?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'burg-narcisos',
    name: 'Hamburguesa Los Narcisos',
    description: 'Nuestra especialidad con doble carne (2/3 lb de res), doble queso, vegetales, papas fritas, gaseosa y ensalada.',
    price: 5.75,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop'
  },

  // --- ASADOS ---
  {
    id: 'asado-chuleta',
    name: 'Chuleta',
    description: 'Chuleta de cerdo marinada a la brasa, servida con papa frita o cocinada, chorizo parrillero y ensalada.',
    price: 4.00,
    category: 'asados',
    image: '/asados_mixtos.jpg'
  },
  {
    id: 'asado-filete',
    name: 'Filete de Pollo',
    description: 'Tierno filete de pechuga a la parilla, con papa frita o de mesa, chorizo parrillero y fresca ensalada.',
    price: 4.00,
    category: 'asados',
    image: '/asados_mixtos.jpg'
  },
  {
    id: 'asado-picaditas',
    name: 'Picaditas',
    description: 'Exquisitas tiras de carne de cerdo y pollo asadas, chorizo parrillero, papas fritas o cocinadas y ensalada.',
    price: 5.25,
    category: 'asados',
    image: '/asados_mixtos.jpg'
  },
  {
    id: 'asado-mixto',
    name: 'Asados Mixtos',
    description: 'Filete de pollo + chuleta acompañados de arroz, menestra, chorizo parrillero, papas fritas o cocinadas y ensalada.',
    price: 5.25,
    category: 'asados',
    image: '/asados_mixtos.jpg'
  },
  {
    id: 'asado-parrillada',
    name: 'Parrillada',
    description: 'Filete de pollo + chuleta + tierno medallón de carne, chorizo parrillero, choclo, papas fritas o cocinadas y ensalada.',
    price: 6.50,
    category: 'asados',
    image: '/asados_mixtos.jpg'
  },
  {
    id: 'asado-costillas',
    name: 'Costillas',
    description: 'Tierna costilla de cerdo marinada a fuego lento, acompañada con generosas papas fritas y ensalada.',
    price: 6.50,
    category: 'asados',
    image: '/asados_mixtos.jpg'
  },

  // --- PAPAS ---
  {
    id: 'papa-salchi',
    name: 'Salchipapa',
    description: 'Papas fritas crujientes con salchicha de la casa y ensalada fresca.',
    price: 1.50,
    category: 'papas',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'papa-carne',
    name: 'Papas con Carne',
    description: 'Generosa porción de papas fritas servidas con carne asada jugosa y ensalada.',
    price: 2.50,
    category: 'papas',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'papa-pollo',
    name: 'Papas con Pollo',
    description: 'Papas fritas acompañadas de tierno filete de pechuga de pollo y ensalada.',
    price: 2.75,
    category: 'papas',
    image: 'https://images.unsplash.com/photo-1621800043295-a7342d716ca1?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'papa-mixta',
    name: 'Papas Mixta',
    description: 'Papas fritas combinadas con jugosa carne de res, salchicha y ensalada.',
    price: 3.25,
    category: 'papas',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'papa-completa',
    name: 'Papas Completa',
    description: 'La reina de las papas: Papas fritas + carne + salchicha + huevo frito + jugoso filete de pollo y ensalada.',
    price: 4.50,
    category: 'papas',
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=600&auto=format&fit=crop'
  },

  // --- BEBIDAS ---
  {
    id: 'bebida-jugovaso',
    name: 'Jugo Natural (Vaso)',
    description: 'Jugo natural de fruta de temporada preparado al instante.',
    price: 1.50,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-jugomedia',
    name: 'Jugo Natural (Media Jarra)',
    description: 'Media jarra de jugo natural ideal para compartir entre dos.',
    price: 2.25,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-jugojarra',
    name: 'Jugo Natural (Jarra)',
    description: 'Jarra completa de refrescante jugo natural de pura fruta.',
    price: 3.50,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1525385133336-254847240f92?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-batido',
    name: 'Batido (Vaso)',
    description: 'Cremoso batido de fruta con leche de tu preferencia.',
    price: 2.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-cafe',
    name: 'Café',
    description: 'Bebida caliente de café aromático recién filtrado.',
    price: 0.75,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-chocolate',
    name: 'Chocolate Ambateño',
    description: 'Exquisito y tradicional chocolate caliente con el auténtico toque ambateño.',
    price: 1.25,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-te',
    name: 'Té',
    description: 'Bebida de infusión caliente reconfortante.',
    price: 0.75,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-jamaicavaso',
    name: 'Jamaica (Vaso)',
    description: 'Exótico, refrescante y helado vaso de agua de flor de Jamaica.',
    price: 1.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-jamaicajarra',
    name: 'Jarra de Jamaica',
    description: 'Jarra de agua de flor de Jamaica helada, perfecta para acompañar tu almuerzo o cena.',
    price: 2.99,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-soda3l',
    name: 'Gaseosa 3 Lt',
    description: 'Gaseosa familiar de 3 litros ideal para grupos o familias.',
    price: 3.75,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-soda1l',
    name: 'Gaseosa 1 Lt',
    description: 'Práctica botella de gaseosa de 1 litro fría.',
    price: 2.25,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-sodamed',
    name: 'Gaseosa Mediana',
    description: 'Gaseosa mediana helada para acompañar tu orden.',
    price: 1.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1567103473047-14227c6f5043?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-sodapeq',
    name: 'Gaseosa Pequeña',
    description: 'Vaso o botella pequeña de gaseosa fría.',
    price: 0.75,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-aguasin',
    name: 'Agua sin Gas',
    description: 'Agua mineral purificada sin gas, fresca.',
    price: 0.75,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1608885898957-a599fb1b4671?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-aguacon',
    name: 'Agua con Gas',
    description: 'Refrescante agua mineral carbonatada con burbujas.',
    price: 1.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1616186407001-c852faf0336b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-sangriacopa',
    name: 'Copa de Sangría',
    description: 'Refrescante cóctel frutal con vino tinto y frutas maceradas.',
    price: 4.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-sangriajarra',
    name: 'Jarra de Sangría',
    description: 'Tradicional jarra de sangría de la casa elaborada con frutas selectas.',
    price: 9.99,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-vinocopa',
    name: 'Copa de Vino',
    description: 'Copa de vino tinto o blanco premium recomendado por el sommelier.',
    price: 5.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-cubalibre',
    name: 'Cuba Libre',
    description: 'Combinación clásica de Ron, gaseosa de cola y unas gotas de limón fresco.',
    price: 4.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-mojito',
    name: 'Mojito',
    description: 'Refrescante cóctel cubano con ron blanco, jugo de limón, azúcar, menta fresca y soda.',
    price: 4.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bebida-michelada',
    name: 'Michelada',
    description: 'Cerveza fría servida con jugo de limón fresco, sal y especias en el borde del vaso.',
    price: 3.50,
    category: 'bebidas',
    image: '/bebidas_micheladas.jpg'
  }
];
