import React from 'react';

export const HowItWorks: React.FC = () => {
  const features = [
    {
      id: 'easy-order',
      title: 'Commande Facile',
      description: 'Sélectionnez vos plats et validez votre commande en quelques clics',
      // SVG Illustration representing hand holding smartphone with green checkmark
      icon: (
        <div className="relative w-36 h-36 flex items-center justify-center">
          {/* Hand & Phone Vector */}
          <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Hand skin tone base */}
            <path d="M40 85C40 85 45 70 50 68C55 66 65 70 70 80L80 100H20L30 88L40 85Z" fill="#F3A889" />
            {/* Mobile Phone body */}
            <rect x="52" y="20" width="44" height="76" rx="8" fill="#5C2494" />
            <rect x="55" y="25" width="38" height="66" rx="5" fill="#FF8D6B" />
            {/* Food items on phone screen */}
            <rect x="60" y="32" width="28" height="8" rx="2" fill="#FFC244" />
            <rect x="60" y="44" width="28" height="8" rx="2" fill="#FFC244" />
            <rect x="60" y="56" width="28" height="8" rx="2" fill="#FFC244" />
            {/* Green Checkmark Badge */}
            <circle cx="70" cy="88" r="16" fill="#10B981" />
            <path d="M64 88L68 92L76 84" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ),
    },
    {
      id: 'fastest-delivery',
      title: 'Livraison Rapide',
      description: 'Vos repas livrés rapidement chez vous ou au bureau à Cotonou',
      // Scooter Vector
      icon: (
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Delivery Box */}
            <rect x="25" y="45" width="28" height="28" rx="3" fill="#E11D48" />
            <path d="M25 55H53" stroke="white" strokeWidth="2" />
            {/* Red Scooter Body */}
            <path d="M45 75H85C88 75 92 70 90 65L82 45H70" fill="#E11D48" />
            <circle cx="45" cy="82" r="10" fill="#334155" />
            <circle cx="45" cy="82" r="4" fill="#94A3B8" />
            <circle cx="85" cy="82" r="10" fill="#334155" />
            <circle cx="85" cy="82" r="4" fill="#94A3B8" />
            {/* Scooter Driver */}
            <circle cx="72" cy="30" r="8" fill="#F3A889" />
            <path d="M68 22H78V28H68V22Z" fill="#E11D48" />
            <path d="M62 42C62 42 70 38 78 42L82 52H62V42Z" fill="#E11D48" />
          </svg>
        </div>
      ),
    },
    {
      id: 'best-quality',
      title: 'Qualité Supérieure',
      description: 'Des ingrédients frais et d\'exception sélectionnés par nos cuisiniers',
      // Delivery Person with Box Vector
      icon: (
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Person Face & Cap */}
            <circle cx="60" cy="35" r="12" fill="#F3A889" />
            <path d="M50 26C50 26 60 20 74 26L76 30H48L50 26Z" fill="#FF7A00" />
            {/* Body Shirt */}
            <path d="M40 55C40 55 50 48 60 48C70 48 80 55 80 55V80H40V55Z" fill="#FF7A00" />
            {/* Brown Parcel Box */}
            <rect x="70" y="52" width="30" height="26" rx="2" fill="#D97706" />
            <path d="M85 52V78" stroke="#B45309" strokeWidth="2" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-[#FFC244] font-bold text-sm sm:text-base tracking-wide uppercase">
            Comment ça marche
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F1F1F] tracking-tight">
            Nos Engagements de Service
          </h2>
          <p className="text-gray-500 text-sm sm:text-base font-medium leading-relaxed pt-1">
            La qualité de nos produits est notre priorité. Nous vous garantissons des repas frais, sains et savoureux livrés avec soin.
          </p>
        </div>

        {/* 3 Feature Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex flex-col items-center text-center p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white border border-gray-100/80 group"
            >
              <div className="mb-4 transform transition-transform duration-300 group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1F1F1F] mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm sm:text-base max-w-xs font-medium">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
