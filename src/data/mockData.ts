import { MenuItem, AdvantageItem } from '../types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Ramen Fusion Cotonou',
    subtitle: 'Bouillon mijoté, nouilles artisanales & œuf mariné',
    price: 4500,
    category: 'ramen',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Poulet Braisé & Alloco',
    subtitle: 'Poulet mariné aux épices locales, bananes alloco dorées',
    price: 3500,
    category: 'sandwich',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    isFavorite: true,
  },
  {
    id: '3',
    name: 'Chawarma Poulet Spécial',
    subtitle: 'Pain pita moelleux, poulet rôti & sauce ail maison',
    price: 2500,
    category: 'sandwich',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    isFavorite: false,
  },
  {
    id: '4',
    name: 'Spaghetti Bolognaise Maison',
    subtitle: 'Sauce tomate mijotée aux herbes et viande hachée',
    price: 4000,
    category: 'pasta',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    isFavorite: false,
  },
  {
    id: '5',
    name: 'Salade Fraîcheur Avocat',
    subtitle: 'Avocat frais de saison, tomates, maïs & vinaigrette',
    price: 3000,
    category: 'salad',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    isFavorite: false,
  },
  {
    id: '6',
    name: 'Bowl Saumon & Graines',
    subtitle: 'Saumon grillé, quinoa, avocat & légumes croquants',
    price: 6000,
    category: 'salad',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    isFavorite: true,
  },
  {
    id: '7',
    name: 'Ramen Tonkotsu Spécial',
    subtitle: 'Bouillon riche, porc grillé, champignons & nori',
    price: 5000,
    category: 'ramen',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=800&q=80',
    isFavorite: false,
  },
  {
    id: '8',
    name: 'Pasta Carbonara Crémeuse',
    subtitle: 'Pancetta dorée, crème fraîche & parmesan râpé',
    price: 4500,
    category: 'pasta',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281232?auto=format&fit=crop&w=800&q=80',
    isFavorite: false,
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'adv-1',
    title: 'Ingrédients Frais & Locaux',
    tag: 'Qualité 100% Fraîche',
    description: 'Une sélection rigoureuse des meilleurs produits du marché chaque matin pour des plats sains, équilibrés et savoureux.',
  },
  {
    id: 'adv-2',
    title: 'Cuisine Artisanale & Faite Maison',
    tag: 'Savoir-faire',
    description: 'Des recettes généreuses préparées avec soin et passion à la commande par nos chefs pour régaler vos papilles.',
  },
  {
    id: 'adv-3',
    title: 'Livraison Rapide à Cotonou',
    tag: 'Service Soigné',
    description: 'Emballages hermétiques adaptés et prise en charge rapide pour déguster vos repas chauds chez vous ou au bureau.',
  },
];

export const HERO_IMAGES = {
  mainSalad: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  cevicheSoup: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
  salmonBroccoli: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
};

export const CUSTOMER_COLLAGE = [
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
];


