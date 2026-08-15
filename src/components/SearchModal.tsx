import React, { useState } from 'react';
import { Search, X, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  items,
  onAddToCart,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Search Bar Input */}
        <div className="p-4 bg-[#FAF5EC] border-b border-gray-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un ramen, salade, sandwich, spaghetti..."
            className="flex-1 bg-transparent border-none text-base font-semibold text-[#1F1F1F] placeholder-gray-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-gray-500 hover:text-black cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-sm font-medium">
              Aucun plat trouvé pour « {query} ».
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-[#F8F8F9] hover:bg-[#FAF5EC] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-extrabold text-sm text-[#1F1F1F]">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gray-500 font-medium truncate max-w-xs">
                      {item.subtitle}
                    </p>
                    <span className="text-xs font-bold text-[#FF9F29]">
                      {item.price.toLocaleString('fr-FR')} FCFA
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onAddToCart(item);
                    onClose();
                  }}
                  className="bg-[#FFC244] hover:bg-[#EBB036] text-[#1F1F1F] font-bold text-xs px-4 py-2 rounded-full flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Ajouter</span>
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
