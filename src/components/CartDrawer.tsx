import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.menuItem.price * item.quantity,
    0
  );
  const deliveryFee = cartItems.length > 0 ? 1000 : 0;
  const total = subtotal + deliveryFee;

  const handleWhatsAppCheckout = () => {
    const itemLines = cartItems
      .map((item) => `- ${item.quantity}x ${item.menuItem.name} (${(item.menuItem.price * item.quantity).toLocaleString('fr-FR')} FCFA)`)
      .join('\n');
    const message = encodeURIComponent(
      `Bonjour Let'sFood Cotonou (Démo) ! Je souhaite passer la commande suivante :\n\n${itemLines}\n\nSous-total : ${subtotal.toLocaleString('fr-FR')} FCFA\nLivraison : ${deliveryFee.toLocaleString('fr-FR')} FCFA\nTotal : ${total.toLocaleString('fr-FR')} FCFA\n\nAdresse de livraison : (À préciser)`
    );
    window.open(`https://wa.me/22900000000?text=${message}`, '_blank');
    onCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="px-6 py-5 bg-[#FAF5EC] border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#FFC244]" />
              <h2 className="font-extrabold text-xl text-[#1F1F1F]">Votre Panier</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 text-gray-500 hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart List */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-[#FAF5EC] rounded-full flex items-center justify-center mx-auto text-gray-400">
                  <ShoppingBag className="w-8 h-8 text-[#FFC244]" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">Votre panier est vide</h3>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">
                  Explorez notre menu gourmand et ajoutez vos plats préférés !
                </p>
              </div>
            ) : (
              cartItems.map(({ menuItem, quantity }) => (
                <div
                  key={menuItem.id}
                  className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 bg-[#F8F8F9] hover:shadow-xs transition-shadow"
                >
                  <img
                    src={menuItem.image}
                    alt={menuItem.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-[#1F1F1F] truncate">
                      {menuItem.name}
                    </h4>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">
                      {menuItem.price.toLocaleString('fr-FR')} FCFA
                    </p>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(menuItem.id, -1)}
                        className="p-1 rounded bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold text-xs w-4 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(menuItem.id, 1)}
                        className="p-1 rounded bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Remove & Price */}
                  <div className="text-right flex flex-col items-end gap-2">
                    <span className="font-extrabold text-sm text-[#1F1F1F]">
                      {(menuItem.price * quantity).toLocaleString('fr-FR')} FCFA
                    </span>
                    <button
                      onClick={() => onRemoveItem(menuItem.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-[#FAF5EC] border-t border-gray-200 space-y-3">
              <div className="flex justify-between text-sm text-gray-600 font-medium">
                <span>Sous-total</span>
                <span>{subtotal.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 font-medium">
                <span>Livraison (Cotonou)</span>
                <span>{deliveryFee.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#1F1F1F] pt-2 border-t border-gray-300/60">
                <span>Total</span>
                <span>{total.toLocaleString('fr-FR')} FCFA</span>
              </div>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full mt-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-base py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-95 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>Valider sur WhatsApp (Démo)</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
