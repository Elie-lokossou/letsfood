import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { PopularMenu } from './components/PopularMenu';
import { Testimonials } from './components/Testimonials';
import { OrderBanner } from './components/OrderBanner';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { INITIAL_MENU_ITEMS } from './data/mockData';
import { CartItem, MenuItem } from './types';

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { menuItem: INITIAL_MENU_ITEMS[0], quantity: 1 },
    { menuItem: INITIAL_MENU_ITEMS[1], quantity: 1 },
  ]);

  const [activeTab, setActiveTab] = useState<string>('home');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.menuItem.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.menuItem.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
    showToast(`${item.name} ajouté au panier !`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((ci) => {
          if (ci.menuItem.id === id) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.menuItem.id !== id));
  };

  const handleToggleFavorite = (id: string) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCartItems([]);
    showToast('🎉 Commande démo validée avec succès ! Vos repas sont préparés avec soin.');
  };

  const totalCartCount = cartItems.reduce((acc, ci) => acc + ci.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-[#1F1F1F] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#FFC244] selection:text-black">
      
      {/* Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Hero Section */}
      <Hero
        onGetStarted={() => {
          const menuEl = document.querySelector('#menu');
          if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* How It Works ("What We Serve") */}
      <HowItWorks />

      {/* Our Popular Menu */}
      <PopularMenu
        items={menuItems}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Testimonials ("Pourquoi nous choisir") */}
      <Testimonials />

      {/* Direct Order CTA Banner */}
      <OrderBanner />

      {/* Footer */}
      <Footer />

      {/* Interactive Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        items={menuItems}
        onAddToCart={handleAddToCart}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1F1F1F] text-[#FFC244] font-bold text-sm px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-4 duration-300">
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
