import React from 'react';
import { HERO_IMAGES } from '../data/mockData';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  const whatsappNumber = "22900000000";
  const whatsappMessage = encodeURIComponent("Bonjour Let'sFood (Démo), je souhaite passer une commande !");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="home" className="relative bg-[#FAF5EC] overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-28">
      {/* Decorative Background Circles */}
      <div className="absolute top-12 right-[15%] w-16 h-16 bg-[#FF9F29]/30 rounded-full blur-xs pointer-events-none" />
      <div className="absolute top-1/2 right-4 w-20 h-20 bg-[#FFC244]/40 rounded-full pointer-events-none" />
      <div className="absolute bottom-12 right-[35%] w-12 h-12 bg-[#FF9F29]/40 rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-[48%] w-6 h-6 bg-[#FFC244] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFC244]/20 text-[#1F1F1F] text-xs font-extrabold uppercase tracking-wider">
              <span>📍 Cotonou, Bénin</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[62px] font-extrabold text-[#1F1F1F] leading-[1.15] tracking-tight">
              Vos Repas Préférés <br className="hidden sm:inline" />
              Livrés Rapidement à <span className="text-[#FFC244]">Cotonou</span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 font-medium leading-relaxed">
              Des plats gourmands et faits maison, préparés à la commande avec des produits frais et livrés directement chez vous ou au bureau à Cotonou.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onGetStarted}
                id="hero-see-menu-btn"
                className="w-full sm:w-auto bg-[#FFC244] hover:bg-[#EBB036] text-[#1F1F1F] font-extrabold text-base px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                Voir le menu
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-base px-7 py-4 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>Commander via WhatsApp (Démo)</span>
              </a>
            </div>

            {/* Bottom-left Wave Decorative SVG */}
            <div className="pt-8 flex justify-center lg:justify-start opacity-90">
              <svg className="w-28 h-8 text-[#FFC244]" viewBox="0 0 120 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 12C12 2 22 22 32 12C42 2 52 22 62 12C72 2 82 22 92 12C102 2 112 22 122 12" stroke="#FFC244" strokeWidth="5" strokeLinecap="round" />
                <path d="M2 20C12 10 22 30 32 20C42 10 52 30 62 20C72 10 82 30 92 20C102 10 112 30 122 20" stroke="#FFC244" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Right Floating Dish Composition */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            
            {/* Background Blob / Circles */}
            <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
              
              {/* Floating Circle Backdrop Accents */}
              <div className="absolute top-4 right-10 w-24 h-24 sm:w-28 sm:h-28 bg-[#FF9F29]/60 rounded-full" />
              <div className="absolute bottom-10 right-2 w-16 h-16 sm:w-20 sm:h-20 bg-[#FF9F29]/50 rounded-full" />
              <div className="absolute bottom-6 left-12 w-10 h-10 bg-[#FFC244] rounded-full" />

              {/* Dish 1: Main Large Top-Right Salad Bowl */}
              <div className="absolute top-0 right-4 sm:right-8 w-48 sm:w-64 md:w-72 aspect-square rounded-full overflow-hidden shadow-2xl border-4 border-white transition-transform duration-500 hover:scale-105 z-20">
                <img
                  src={HERO_IMAGES.mainSalad}
                  alt="Plat raffiné Let'sFood"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Dish 2: Middle-Left Ceviche / Soup Bowl */}
              <div className="absolute top-28 sm:top-36 left-0 sm:left-4 w-32 sm:w-44 md:w-48 aspect-square rounded-full overflow-hidden shadow-xl border-4 border-white transition-transform duration-500 hover:scale-105 z-10">
                <img
                  src={HERO_IMAGES.cevicheSoup}
                  alt="Spécialité culinaire"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Dish 3: Bottom-Right Salmon Plate */}
              <div className="absolute bottom-2 right-8 sm:right-12 w-36 sm:w-48 md:w-52 aspect-square rounded-full overflow-hidden shadow-xl border-4 border-white transition-transform duration-500 hover:scale-105 z-30">
                <img
                  src={HERO_IMAGES.salmonBroccoli}
                  alt="Plat gourmand"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

