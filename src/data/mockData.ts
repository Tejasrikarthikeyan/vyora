import type { Artisan, Product } from '../types';

export const categories = [
  { id: 'honey', name: 'Organic Honey', items: '150+ Products', icon: '🍯', color: 'bg-amber-50' },
  { id: 'pottery', name: 'Handmade Pottery', items: '80+ Products', icon: '🏺', color: 'bg-stone-100' },
  { id: 'textiles', name: 'Tribal Textiles', items: '200+ Products', icon: '🧣', color: 'bg-rose-50' },
  { id: 'spices', name: 'Forest Spices', items: '120+ Products', icon: '🌶️', color: 'bg-emerald-50' },
];

export const artisans: Artisan[] = [
  {
    id: 'a1',
    name: 'Kamala Devi',
    village: 'Bastar',
    state: 'Chhattisgarh',
    craft: 'Wild Forest Honey Harvesting',
    story:
      'Kamala has harvested honey from the sal forests of Bastar for over two decades, following methods passed down from her grandmother. Every jar is raw, unfiltered, and gathered without harming the hives.',
    yearsExperience: 22,
    avatarSeed: 'kamala-devi',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: 'a2',
    name: 'Raghunath Prajapati',
    village: 'Khanapur',
    state: 'Gujarat',
    craft: 'Terracotta Pottery',
    story:
      'A third-generation potter, Raghunath shapes every piece on a manual wheel his father built. His terracotta water pots are known across the region for keeping water naturally cool.',
    yearsExperience: 18,
    avatarSeed: 'raghunath-prajapati',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: 'a3',
    name: 'Sumitra Bai',
    village: 'Dindori',
    state: 'Madhya Pradesh',
    craft: 'Gond Tribal Weaving',
    story:
      'Sumitra leads a collective of 12 women weaving traditional Gond motifs into cotton textiles, keeping a centuries-old visual language alive one thread at a time.',
    yearsExperience: 15,
    avatarSeed: 'sumitra-bai',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: 'a4',
    name: 'Manoj Oraon',
    village: 'Netarhat',
    state: 'Jharkhand',
    craft: 'Forest Spice Foraging',
    story:
      "Manoj's family has foraged wild turmeric, pepper and forest herbs in the Netarhat hills for generations, sun-drying and hand-grinding every batch in small quantities.",
    yearsExperience: 27,
    avatarSeed: 'manoj-oraon',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
  },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Raw Bastar Forest Honey',
    category: 'honey',
    price: 449,
    compareAtPrice: 549,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=600',
    ],
    artisanId: 'a1',
    artisanName: 'Kamala Devi',
    village: 'Bastar',
    state: 'Chhattisgarh',
    rating: 4.8,
    reviewCount: 132,
    description:
      'Unfiltered, raw honey hand-harvested from wild sal forest hives in Bastar. No heating, no additives — just honey the way nature made it.',
    stock: 48,
    organic: true,
    handmade: true,
  },
  {
    id: 'p2',
    name: 'Hand-Thrown Terracotta Water Pot',
    category: 'pottery',
    price: 899,
    compareAtPrice: 1050,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600',
    ],
    artisanId: 'a2',
    artisanName: 'Raghunath Prajapati',
    village: 'Khanapur',
    state: 'Gujarat',
    rating: 4.9,
    reviewCount: 210,
    description:
      'A classic terracotta matka thrown by hand on a manual wheel. Naturally cools and mineralises drinking water.',
    stock: 20,
    organic: false,
    handmade: true,
  },
  {
    id: 'p3',
    name: 'Gond Hand-Woven Cotton Stole',
    category: 'textiles',
    price: 1199,
    compareAtPrice: 1499,
    image: 'https://images.unsplash.com/photo-1606744888344-493238951221?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1606744888344-493238951221?auto=format&fit=crop&q=80&w=600',
    ],
    artisanId: 'a3',
    artisanName: 'Sumitra Bai',
    village: 'Dindori',
    state: 'Madhya Pradesh',
    rating: 4.9,
    reviewCount: 156,
    description: 'Hand-loomed cotton stole featuring traditional Gond tribal motifs, dyed with natural pigments.',
    stock: 26,
    organic: true,
    handmade: true,
  },
  {
    id: 'p4',
    name: 'Wild Forest Turmeric Powder',
    category: 'spices',
    price: 229,
    compareAtPrice: 299,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600',
    ],
    artisanId: 'a4',
    artisanName: 'Manoj Oraon',
    village: 'Netarhat',
    state: 'Jharkhand',
    rating: 4.8,
    reviewCount: 121,
    description: 'Sun-dried and stone-ground wild turmeric, foraged from the forests of Netarhat.',
    stock: 60,
    organic: true,
    handmade: true,
  },
];

export const findArtisan = (id: string) => artisans.find((a) => a.id === id);
export const findProduct = (id: string) => products.find((p) => p.id === id);
