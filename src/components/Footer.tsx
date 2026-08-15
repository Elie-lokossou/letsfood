import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#FAF5EC] pt-16 pb-8 relative overflow-hidden">
      
      {/* Decorative Orange Backdrop Circles */}
      <div className="absolute top-10 left-[32%] w-12 h-12 bg-[#FF9F29]/60 rounded-full pointer-events-none" />
      <div className="absolute bottom-12 left-[55%] w-16 h-16 bg-[#FF9F29]/50 rounded-full pointer-events-none" />
      <div className="absolute top-8 right-[18%] w-20 h-20 bg-[#FFC244]/60 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="flex items-center gap-2" id="footer-logo">
              <svg className="w-8 h-8 text-[#FFC244]" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 14C4 21.732 9.37258 28 16 28C22.6274 28 28 21.732 28 14H4Z" fill="#FFC244" />
                <path d="M8 12C8 10.8954 8.89543 10 10 10H22C23.1046 10 24 10.8954 24 12V14H8V12Z" fill="#EBB036" />
                <path d="M11 4C11 4 12 6 11 8" stroke="#FFC244" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 3C16 3 17 5.5 16 7.5" stroke="#FFC244" strokeWidth="2" strokeLinecap="round" />
                <path d="M21 4C21 4 22 6 21 8" stroke="#FFC244" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="font-extrabold text-2xl tracking-tight text-[#1F1F1F]">
                Let's<span className="text-[#1F1F1F]">Food</span>
              </span>
            </a>

            <p className="text-gray-600 text-sm max-w-xs leading-relaxed font-medium">
              Haie Vive, Rue 380, Cotonou, Bénin
            </p>

            {/* Social Media Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white shadow-xs hover:bg-[#FFC244] text-[#1F1F1F] flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#FFC244] shadow-xs text-[#1F1F1F] flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-white shadow-xs hover:bg-[#FFC244] text-[#1F1F1F] flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer"
              >
                <Twitter className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-extrabold text-lg text-[#1F1F1F] mb-4">
              Entreprise
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-gray-600">
              <li><a href="#about" className="hover:text-black transition-colors">À propos de nous</a></li>
              <li><a href="#career" className="hover:text-black transition-colors">Carrières</a></li>
              <li><a href="#how-it-works" className="hover:text-black transition-colors">Comment ça marche</a></li>
            </ul>
          </div>

          {/* Policy Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-extrabold text-lg text-[#1F1F1F] mb-4">
              Mentions & Politiques
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-gray-600">
              <li><a href="#faq" className="hover:text-black transition-colors">FAQ</a></li>
              <li><a href="#privacy" className="hover:text-black transition-colors">Confidentialité</a></li>
              <li><a href="#shipping" className="hover:text-black transition-colors">Conditions de livraison</a></li>
            </ul>
          </div>

          {/* Get In Touch Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-extrabold text-lg text-[#1F1F1F] mb-4">
              Contactez-nous
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-gray-600">
              <li className="hover:text-black transition-colors">+229 00 00 00 00 (Démo)</li>
              <li className="hover:text-black transition-colors">contact@letsfood.demo</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-300/60 pt-8 text-center space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-gray-700 tracking-wider">
            © 2026 Let'sFood. Démonstration — Tous droits réservés.
          </p>
          <p className="text-xs sm:text-sm font-medium text-gray-500">
            Développé par{' '}
            <span className="font-bold text-[#1F1F1F]">John Elie LOKOSSOU</span>
            {' — '}
            <a
              href="https://jel-portfolio.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1F1F1F] font-semibold underline underline-offset-4 decoration-[#FFC244] hover:text-[#EBB036] transition-colors"
            >
              jel-portfolio.netlify.app
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};
