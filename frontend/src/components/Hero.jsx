import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[85vh] flex items-center overflow-hidden bg-slate-900">
      
      {/* Background avec overlay sombre */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply z-10" />
        <img 
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070" 
          alt="Technologie CDTA" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Contenu */}
      <div className="max-w-350 mx-auto px-6 lg:px-12 relative z-20 w-full">
        <div className="max-w-3xl">
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            L'innovation au service de la recherche
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed">
            Le CDTA est un acteur majeur dans le développement des technologies avancées en Algérie.
          </p>

          <div className="flex gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-lg hover:shadow-blue-500/20">
              Découvrir nos divisions
            </button>

            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg font-bold transition-all">
              En savoir plus
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;