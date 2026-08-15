import { MenuItem, AdvantageItem } from '../types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Ramen Fusion Cotonou',
    subtitle: 'Bouillon mijoté, nouilles fraîches, œuf mariné & émincé de volaille',
    price: 4500,
    category: 'ramen',
    rating: 4.9,
    image: '/images/ramen_fusion.jpg',
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Poulet Braisé & Alloco',
    subtitle: 'Cuisse de poulet grillée aux épices locales, alloco doré & sauce pimentée',
    price: 3500,
    category: 'grill',
    rating: 5.0,
    image: '/images/poulet_braise_alloco.jpg',
    isFavorite: true,
  },
  {
    id: '3',
    name: 'Chawarma Poulet Spécial',
    subtitle: 'Pain pita moelleux, poulet mariné rôti, sauce toum à l\'ail & crudités',
    price: 2500,
    category: 'grill',
    rating: 4.8,
    image: '/images/chawarma_poulet.jpg',
    isFavorite: false,
  },
  {
    id: '4',
    name: 'Spaghetti Bolognaise Maison',
    subtitle: 'Sauce tomate mijotée à la viande de bœuf, parmesan & basilic frais',
    price: 4000,
    category: 'pasta',
    rating: 4.9,
    image: '/images/spaghetti_bolognaise.jpg',
    isFavorite: false,
  },
  {
    id: '5',
    name: 'Salade Fraîcheur Avocat',
    subtitle: 'Avocat frais de saison, tomates cerises, maïs doux & concombres',
    price: 3000,
    category: 'salad',
    rating: 4.8,
    image: '/images/salade_avocat.jpg',
    isFavorite: false,
  },
  {
    id: '6',
    name: 'Bowl Saumon & Quinoa',
    subtitle: 'Pavé de saumon grillé, quinoa, avocat, edamame & chou rouge',
    price: 6000,
    category: 'salad',
    rating: 4.9,
    image: '/images/bowl_saumon.jpg',
    isFavorite: true,
  },
  {
    id: '7',
    name: 'Ramen Tonkotsu Spécial',
    subtitle: 'Bouillon onctueux, tranches de porc chashu rôti, champignons noirs & nori',
    price: 5000,
    category: 'ramen',
    rating: 4.9,
    image: '/images/ramen_tonkotsu.jpg',
    isFavorite: false,
  },
  {
    id: '8',
    name: 'Pasta Carbonara Crémeuse',
    subtitle: 'Pancetta croustillante, crème d\'œuf parmesan & poivre noir concassé',
    price: 4500,
    category: 'pasta',
    rating: 4.8,
    image: '/images/pasta_carbonara.jpg',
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
  mainSalad: '/images/bowl_saumon.jpg',
  cevicheSoup: '/images/ramen_fusion.jpg',
  salmonBroccoli: '/images/poulet_braise_alloco.jpg',
};

export const CUSTOMER_COLLAGE = [
  '/images/poulet_braise_alloco.jpg',
  '/images/ramen_fusion.jpg',
  '/images/chawarma_poulet.jpg',
];
