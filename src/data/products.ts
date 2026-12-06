// Zentrale Produktliste. Wird vom Frontend UND vom Server (Preisprüfung) genutzt.
// Preise in Cent, damit es keine Rundungsfehler gibt (2400 = 24,00 €).

export type Category = 'schmuck' | 'taschen' | 'socken' | 'muetzen';
export type ArtType = 'necklace' | 'bracelet' | 'bag' | 'socks' | 'beanie';

export interface Product {
  id: number;
  slug: string;
  category: Category;
  art: ArtType; // Illustration, die angezeigt wird, solange kein Foto da ist
  name: string;
  price: number; // Cent
  colors: string[]; // Farben für die Illustration
  material: string;
  size: string;
  care: string;
  stock: number; // 0 = wird nach Bestellung angefertigt
  description: string;
  images: string[]; // Pfade in /public/images
}

export const CATEGORIES: { key: Category | 'alle'; label: string }[] = [
  { key: 'alle', label: 'Alle' },
  { key: 'schmuck', label: 'Perlenschmuck' },
  { key: 'taschen', label: 'Taschen' },
  { key: 'socken', label: 'Socken' },
  { key: 'muetzen', label: 'Mützen' },
];

export const SHIPPING_CENTS = 490;
export const FREE_SHIPPING_FROM_CENTS = 5000;
export const MAX_QTY_PER_ITEM = 10;

export const PRODUCTS: Product[] = [
  {
    id: 1, slug: 'kette-meeresglas', category: 'schmuck', art: 'necklace',
    name: 'Kette „Meeresglas“', price: 2400, colors: ['#2448e0', '#9fd3e8', '#ffffff'],
    material: 'Glasperlen, Edelstahl-Verschluss', size: '45 cm + 5 cm Verlängerung', care: 'Nicht ins Wasser', stock: 3,
    description: 'Blau-weiße Glasperlen mit kleinem Herzanhänger, leicht und angenehm zu tragen.',
    images: ['/images/kette-meeresglas-1.jpg'],
  },
  {
    id: 2, slug: 'namensarmband', category: 'schmuck', art: 'bracelet',
    name: 'Namensarmband', price: 1600, colors: ['#7fd0e6', '#ffffff', '#ffffff'],
    material: 'Acryl-Buchstabenperlen, Stretchband', size: 'Größe nach Wunsch', care: 'Nicht überdehnen', stock: 0,
    description: 'Mit deinem Namen oder einem Wort deiner Wahl. Den Wunschtext gibst du an der Kasse an.',
    images: ['/images/namensarmband-1.jpg'],
  },
  {
    id: 3, slug: 'kette-honig', category: 'schmuck', art: 'necklace',
    name: 'Kette „Honig“', price: 2800, colors: ['#e8a33c', '#7a3e1d', '#f6e3c3'],
    material: 'Holz- und Glasperlen', size: '50 cm', care: 'Trocken lagern', stock: 2,
    description: 'Warme Honigtöne aus Holz und Glas, perfekt zu Strick und Leinen.',
    images: ['/images/kette-honig-1.jpg'],
  },
  {
    id: 4, slug: 'armband-set-beere', category: 'schmuck', art: 'bracelet',
    name: 'Armband-Set „Beere“', price: 1900, colors: ['#b0244f', '#f2a0b5', '#2a1420'],
    material: 'Glasperlen, Stretchband', size: '17 cm, 3 Armbänder', care: 'Nicht überdehnen', stock: 5,
    description: 'Drei Armbänder in Beerentönen zum Stapeln oder Teilen.',
    images: ['/images/armband-set-beere-1.jpg'],
  },
  {
    id: 5, slug: 'haekeltasche-sonnenblume', category: 'taschen', art: 'bag',
    name: 'Häkeltasche „Sonnenblume“', price: 4500, colors: ['#f0cf94', '#9a6532'],
    material: '100 % Baumwolle', size: '30 × 25 cm', care: 'Handwäsche 30 °C', stock: 1,
    description: 'Gehäkelte Schultertasche mit Innenfutter, passt Handy, Geldbeutel und Wasserflasche.',
    images: ['/images/haekeltasche-sonnenblume-1.jpg'],
  },
  {
    id: 6, slug: 'strick-shopper-salbei', category: 'taschen', art: 'bag',
    name: 'Strick-Shopper „Salbei“', price: 5200, colors: ['#8fae8b', '#3e5a3c'],
    material: 'Baumwolle, recycelt', size: '38 × 34 cm', care: 'Handwäsche 30 °C', stock: 2,
    description: 'Großer, fester Shopper für Markt und Uni, mit langen Henkeln.',
    images: ['/images/strick-shopper-salbei-1.jpg'],
  },
  {
    id: 7, slug: 'mini-bag-lavendel', category: 'taschen', art: 'bag',
    name: 'Mini-Bag „Lavendel“', price: 3400, colors: ['#b9a3dd', '#4b3a72'],
    material: 'Baumwolle mit Perlenhenkel', size: '20 × 16 cm', care: 'Handwäsche 30 °C', stock: 0,
    description: 'Kleine Henkeltasche, der Perlenhenkel wird passend zu dir gefädelt.',
    images: ['/images/mini-bag-lavendel-1.jpg'],
  },
  {
    id: 8, slug: 'ringelsocken-matrose', category: 'socken', art: 'socks',
    name: 'Ringelsocken „Matrose“', price: 2200, colors: ['#ffffff', '#1b7fb8'],
    material: 'Sockenwolle (75 % Schurwolle, 25 % Polyamid)', size: 'Gr. 36–41', care: 'Wollwaschgang 30 °C', stock: 4,
    description: 'Kuschelige Ringelsocken mit verstärkter Ferse.',
    images: ['/images/ringelsocken-matrose-1.jpg'],
  },
  {
    id: 9, slug: 'huettensocken-senf', category: 'socken', art: 'socks',
    name: 'Hüttensocken „Senf“', price: 2600, colors: ['#e8a33c', '#2a1420'],
    material: 'Schurwolle', size: 'Gr. 38–43', care: 'Wollwaschgang 30 °C', stock: 3,
    description: 'Dicke Socken für kalte Wohnungen und lange Winterabende.',
    images: ['/images/huettensocken-senf-1.jpg'],
  },
  {
    id: 10, slug: 'bommelmuetze-koralle', category: 'muetzen', art: 'beanie',
    name: 'Bommelmütze „Koralle“', price: 2900, colors: ['#ff7a59', '#fff4ea'],
    material: 'Merinowolle', size: 'Einheitsgröße', care: 'Handwäsche kalt', stock: 3,
    description: 'Gerippter Umschlag, großer Bommel, weich und kratzt nicht.',
    images: ['/images/bommelmuetze-koralle-1.jpg'],
  },
  {
    id: 11, slug: 'beanie-nachtblau', category: 'muetzen', art: 'beanie',
    name: 'Beanie „Nachtblau“', price: 2700, colors: ['#22356e', '#9fd3e8'],
    material: 'Merinowolle', size: 'Einheitsgröße', care: 'Handwäsche kalt', stock: 2,
    description: 'Schlichte Beanie mit kleinem Bommel, passt zu allem.',
    images: ['/images/beanie-nachtblau-1.jpg'],
  },
  {
    id: 12, slug: 'kindermuetze-wolke', category: 'muetzen', art: 'beanie',
    name: 'Kindermütze „Wolke“', price: 2100, colors: ['#f6f1ee', '#9fd3e8'],
    material: 'Baumwolle', size: '2–6 Jahre', care: 'Waschmaschine 30 °C', stock: 0,
    description: 'Weiche Mütze für Kinder, Farbe auf Wunsch.',
    images: ['/images/kindermuetze-wolke-1.jpg'],
  },
];

export const findProduct = (id: number) => PRODUCTS.find((p) => p.id === id);
export const findBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export function shippingFor(subtotalCents: number): number {
  if (subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_FROM_CENTS) return 0;
  return SHIPPING_CENTS;
}
