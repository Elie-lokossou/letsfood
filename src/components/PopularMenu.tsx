import React, { useState } from 'react';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { MenuItem } from '../types';

interface PopularMenuProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  onToggleFavorite: (id: string) => void;
}

export const PopularMenu: React.FC<PopularMenuProps> = ({
  items,
  onAddToCart,
  onToggleFavorite,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'all', label: 'Tous les plats' },
    { id: 'grill', label: 'Grillades & Spécialités' },
    { id: 'ramen', label: 'Ramens' },
    { id: 'pasta', label: 'Pâtes' },
    { id: 'salad', label: 'Salades' },
  ];

  const filteredItems = items.filter((item) =>
    activeCategory === 'all' ? true : item.category === activeCategory
  );

  const displayedItems = showAll ? filteredItems : filteredItems.slice(0, 4);

  const handleAddToCartClick = (item: MenuItem) => {
    onAddToCart(item);
    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section id="menu" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-[#FFC244] font-bold text-sm sm:text-base tracking-wide uppercase">
            Notre menu
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F1F1F] tracking-tight">
            Nos Plats Les Plus Populaires
          </h2>
          <p className="text-gray-500 text-sm sm:text-base font-medium leading-relaxed">
            Découvrez nos spécialités cuisinées avec passion et des ingrédients frais de qualité supérieure.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setShowAll(false);
                }}
                id={`filter-btn-${cat.id}`}
                className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#FFC244] text-[#1F1F1F] shadow-sm'
                    : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200/80 hover:text-black'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Food Items Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {displayedItems.map((item) => {
            const isAdded = addedIds[item.id];
            return (
              <div
                key={item.id}
                id={`menu-item-card-${item.id}`}
                className="bg-[#F8F8F9] rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative group"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-4 bg-white/50 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Add To Cart Quick Overlay Button */}
                  <button
                    onClick={() => handleAddToCartClick(item)}
                    id={`add-to-cart-btn-${item.id}`}
                    aria-label={`Add ${item.name} to cart`}
                    className={`absolute bottom-3 right-3 p-3 rounded-full shadow-lg transition-all duration-300 cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-500 text-white scale-110'
                        : 'bg-[#FFC244] hover:bg-[#EBB036] text-[#1F1F1F] hover:scale-110'
                    }`}
                  >
                    {isAdded ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                  </button>
                </div>

                {/* Bottom Card White Info Box */}
                <div className="bg-white rounded-xl p-4 shadow-xs space-y-2">
                  <h3 className="font-extrabold text-lg text-[#1F1F1F]">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-sm font-medium">
                    {item.subtitle}
                  </p>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="font-extrabold text-lg text-[#1F1F1F]">
                      {item.price.toLocaleString('fr-FR')} FCFA
                    </span>

                    {/* Favorite Heart Button */}
                    <button
                      onClick={() => onToggleFavorite(item.id)}
                      id={`favorite-btn-${item.id}`}
                      aria-label="Toggle Favorite"
                      className="p-1.5 rounded-full hover:bg-gray-100 transition-colors focus:outline-none cursor-pointer"
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${
                          item.isFavorite
                            ? 'fill-[#FFC244] text-[#FFC244]'
                            : 'text-gray-400 hover:text-[#FFC244]'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* More Menu Button */}
        {filteredItems.length > 4 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              id="more-menu-btn"
              className="bg-[#FFC244] hover:bg-[#EBB036] text-[#1F1F1F] font-bold text-sm px-8 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer active:scale-95"
            >
              {showAll ? 'Voir moins' : 'Voir plus de plats'}
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
