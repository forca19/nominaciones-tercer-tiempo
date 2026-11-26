export type Award = {
  number: number;
  title: string;
  nominees: string[];
  note?: string;
  icon: string;
  featured?: boolean;
  pending?: boolean;
};

export const teams = [
  { name: 'Líderes', image: '/logos/lideres.webp' },
  { name: 'Delfinos FC', image: '/logos/delfinos.webp' },
  { name: 'Nottingham Miedo', image: '/logos/nottingham-miedo.webp' },
  { name: 'Los Súper Cumbiones', image: '/logos/super-cumbiones.webp' },
  { name: 'Goats Football Club', image: '/logos/goats.webp' },
  { name: 'Skeller FC', image: '/logos/skeller-fc.webp' },
];

export const sportsAwards: Award[] = [
  { number: 1, title: 'Mejor portero', nominees: ['Juan Malagod', 'Gabo', 'Humbe', 'Cosme', 'Cesar cumbiones', 'ON'], icon: '🧤', featured: true },
  { number: 2, title: 'Mejor defensa', nominees: ['Fer', 'Mario', 'Maclo', 'Winnie', 'Jona'], icon: '🛡️', featured: true },
  { number: 3, title: 'Mejor medio', nominees: ['Marco', 'Giorgio', 'Maclo', 'Santi Nott'], icon: '🎯', featured: true },
  { number: 4, title: 'Delantero', nominees: ['Migue', 'Santi Portero', 'Arabe', 'Muf', 'Gibran'], icon: '⚽', featured: true },
  { number: 5, title: 'DT del año', nominees: ['Santi', 'Aldo', 'Maclo', 'Jona', 'Muf'], note: 'Muf: 3 partidos dirigidos.', icon: '📋' },
];

export const specialAwards: Award[] = [
  { number: 1, title: 'Borracho del año', nominees: ['Mario', 'Muf', 'Santi Portero'], icon: '🍻' },
  { number: 2, title: 'Mala copa', nominees: ['Mario y Maclo pelea', 'Mario vomitando la banca', 'Muf y Aldo arbitraje'], icon: '🥴' },
  { number: 3, title: 'Cristal', nominees: ['Giorgio', 'Muf', 'Wicho'], icon: '🩹' },
  { number: 4, title: 'Jugador quirófano', nominees: ['Marco L'], icon: '🏥' },
  { number: 5, title: 'Guapo del año', nominees: ['Giorgio', 'Marco', 'Carlos Bigote'], icon: '😎' },
  { number: 6, title: 'Puntual', nominees: ['Fer', 'Marco', 'Wicho', 'Migue'], icon: '⏱️' },
  { number: 7, title: 'Leñador', nominees: ['Maclo', 'Wicho', 'Mario'], icon: '🪓' },
  { number: 8, title: 'Apodo del año', nominees: ['Marco mamadas', 'El pistache', '1.61'], icon: '🏷️' },
  { number: 9, title: 'Pijo del año', nominees: ['Migue', 'Santi Portero', 'Home'], icon: '💸' },
  { number: 10, title: 'Oso del año', nominees: ['Aldo-Gibran Delfinos'], icon: '🐻' },
  { number: 11, title: 'Premio Michelin', nominees: ['Winnie', 'Migue', 'Fer', 'Neph'], icon: '🍔' },
  { number: 12, title: 'Correlón', nominees: ['Mario', 'Santi NM', 'Muf', 'Aldo', 'Alex'], icon: '🏃' },
  { number: 13, title: 'Fantasma', nominees: ['Marco L', 'Wicho', 'Humberto', 'Home'], icon: '👻' },
  { number: 14, title: 'Máquina Sexual', nominees: ['Muf', 'Fer', 'Santi Portero', 'Gibran'], icon: '🔥' },
  { number: 15, title: 'Huevón del año', nominees: ['Rodri SC', 'Arabe'], icon: '🛋️' },
  { number: 16, title: 'Revelación del año', nominees: ['Juan Manuel', 'Aldo', 'Cosme*', 'Alex'], icon: '🌟' },
  { number: 17, title: 'Decepción', nominees: ['Goats fuera en cuartos', 'Líderes no calificar a liguilla', 'Delfinos fuera en semifinal 2 veces'], icon: '📉' },
  { number: 18, title: 'Power Ranger', nominees: ['Maclo con la gorda'], icon: '🦸' },
  { number: 19, title: 'Jugador más tronco', nominees: ['Cesar SC', 'Mario Skellers', 'Adrian'], icon: '🪵' },
  { number: 20, title: 'Categoría por confirmar', nominees: ['Wicho', 'Fer', 'Profe Santi', 'Muf', 'Santi NM', 'Winnie NM'], icon: '❔', pending: true, note: 'Nombre pendiente de revisión antes de publicar.' },
];
