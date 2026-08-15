import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  activeTab,
  setActiveTab,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Accueil', href: '#home', id: 'home' },
    { name: 'Notre Menu', href: '#menu', id: 'menu' },
    { name: 'Comment ça marche', href: '#how-it-works', id: 'how-it-works' },
    { name: 'Pourquoi nous choisir', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (id: string, href: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF5EC]/95 backdrop-blur-md border-b border-[#FAF5EC] transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); handleNavClick('home', '#home'); }} 
          className="flex items-center gap-2 group cursor-pointer"
          id="brand-logo"
        >
          <div className="relative flex items-center justify-center">
            {/* Bowl SVG */}
            <svg className="w-8 h-8 text-[#FFC244] transition-transform duration-300 group-hover:scale-105" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 14C4 21.732 9.37258 28 16 28C22.6274 28 28 21.732 28 14H4Z" fill="#FFC244" />
              <path d="M8 12C8 10.8954 8.89543 10 10 10H22C23.1046 10 24 10.8954 24 12V14H8V12Z" fill="#EBB036" />
              {/* Steam waves */}
              <path d="M11 4C11 4 12 6 11 8" stroke="#FFC244" strokeWidth="2" strokeLinecap="round" />
              <path d="M16 3C16 3 17 5.5 16 7.5" stroke="#FFC244" strokeWidth="2" strokeLinecap="round" />
              <path d="M21 4C21 4 22 6 21 8" stroke="#FFC244" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-[#1F1F1F]">
            Let's<span className="text-[#1F1F1F]">Food</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                id={`nav-link-${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id, item.href);
                }}
                className={`relative py-1 text-base font-semibold transition-colors duration-200 ${
                  isActive ? 'text-[#1F1F1F]' : 'text-gray-600 hover:text-black'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1.5 h-1 bg-[#FFC244] rounded-full transform transition-all duration-300 animate-in fade-in zoom-in" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* WhatsApp Direct Order Button */}
          <a
            href="https://wa.me/22900000000?text=Bonjour%20Let'sFood%20(D%C3%A9mo),%20je%20souhaite%20commander%20!"
            target="_blank"
            rel="noopener noreferrer"
            id="navbar-whatsapp-btn"
            className="hidden sm:inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs px-4 py-2 rounded-full shadow-xs transition-all duration-200 cursor-pointer"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
            <span>Commander (Démo)</span>
          </a>

          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            id="navbar-search-btn"
            aria-label="Rechercher"
            className="p-2.5 rounded-full hover:bg-black/5 text-[#1F1F1F] transition-colors focus:outline-none cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Cart Bag Button */}
          <button
            onClick={onOpenCart}
            id="navbar-cart-btn"
            aria-label="Panier d'achat"
            className="relative p-2.5 rounded-full hover:bg-black/5 text-[#1F1F1F] transition-colors focus:outline-none cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-black text-[#FFC244] font-bold text-[10px] rounded-full flex items-center justify-center border border-[#FAF5EC]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="navbar-mobile-toggle"
            aria-label="Toggle mobile menu"
            className="md:hidden p-2 rounded-lg text-[#1F1F1F] hover:bg-black/5 focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF5EC] border-b border-gray-200/80 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id, item.href);
                }}
                className={`px-4 py-2.5 rounded-xl font-semibold text-base transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#FFC244] text-[#1F1F1F]'
                    : 'text-gray-700 hover:bg-black/5'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
