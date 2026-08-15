export interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  category: 'ramen' | 'salad' | 'sandwich' | 'pasta' | 'all';
  rating: number;
  isFavorite?: boolean;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}
