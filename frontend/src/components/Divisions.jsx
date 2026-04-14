import React from 'react';

const Divisions = () => {
  const divisions = [
    {
      title: "Milieux Ionisés & Lasers",
      desc: "Étude des plasmas, sources de rayonnement et applications laser pour l'industrie et la santé.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Architecture des Systèmes",
      desc: "Conception de systèmes complexes, traitement de l'information et calcul haute performance.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      title: "Robotique & Productique",
      desc: "Développement de systèmes robotiques autonomes et automatisation des processus industriels.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      title: "Microélectronique & Nano",
      desc: "Recherche en nanotechnologies, capteurs intelligents et composants électroniques avancés.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-white" id="divisions">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        
        {/* En-tête de section */}
        <div className="mb-16 text-left">
          <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-3">Nos domaines d'expertise</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-gray-900">Divisions de Recherche</p>
          <div className="w-20 h-1.5 bg-blue-600 mt-6 rounded-full"></div>
        </div>

        {/* Grille des divisions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {divisions.map((div, index) => (
            <div 
              key={index} 
              className="group p-8 bg-gray-50 rounded-2xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-blue-900 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {div.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{div.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {div.desc}
              </p>
              <a href="#" className="text-blue-600 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                En savoir plus 
                <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Divisions;