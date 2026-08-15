import React from 'react';
import { Sparkles, UtensilsCrossed, Truck, CheckCircle2 } from 'lucide-react';
import { CUSTOMER_COLLAGE, ADVANTAGES } from '../data/mockData';

export const Testimonials: React.FC = () => {
  const advantageIcons = [
    <Sparkles className="w-5 h-5 text-[#FFC244]" />,
    <UtensilsCrossed className="w-5 h-5 text-[#FFC244]" />,
    <Truck className="w-5 h-5 text-[#FFC244]" />,
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-3 mb-12">
          <span className="text-[#FFC244] font-bold text-sm sm:text-base tracking-wide uppercase">
            Pourquoi nous choisir
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F1F1F] tracking-tight max-w-xl">
            Nos Atouts & Engagements Culinaires
          </h2>
          <p className="text-gray-500 text-sm sm:text-base font-medium max-w-xl">
            Découvrez ce qui fait de Let'sFood votre restaurant de choix pour savourer des repas d'exception à Cotonou.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Collage Grid */}
          <div className="lg:col-span-6 space-y-4">
            {/* Top Wide Image */}
            <div className="w-full h-52 sm:h-64 rounded-2xl overflow-hidden shadow-md">
              <img
                src={CUSTOMER_COLLAGE[0]}
                alt="Sélection de plats gourmands"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Bottom 2 Side-by-Side Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="h-40 sm:h-48 rounded-2xl overflow-hidden shadow-md">
                <img
                  src={CUSTOMER_COLLAGE[1]}
                  alt="Plat de ramen savoureux"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="h-40 sm:h-48 rounded-2xl overflow-hidden shadow-md">
                <img
                  src={CUSTOMER_COLLAGE[2]}
                  alt="Grillades et spécialités"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Right Advantages Cards */}
          <div className="lg:col-span-6 space-y-4">
            {ADVANTAGES.map((advantage, idx) => (
              <div
                key={advantage.id}
                id={`advantage-card-${advantage.id}`}
                className="p-6 rounded-2xl bg-[#F8F8F9] hover:bg-[#FAF5EC] border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0 border border-gray-100 group-hover:border-[#FFC244]/50 transition-colors">
                    {advantageIcons[idx % advantageIcons.length]}
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h3 className="font-extrabold text-base sm:text-lg text-[#1F1F1F]">
                        {advantage.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100/70 px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-amber-600" />
                        {advantage.tag}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm font-medium leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
