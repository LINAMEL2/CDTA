import React from 'react';

const Partenaires = () => {
  // Liste fictive de partenaires (à remplacer par les vrais logos)
  const partenaires = [
    { name: "Sonatrach", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Sonatrach_Logo.svg/1200px-Sonatrach_Logo.svg.png" },
    { name: "Sonelgaz", logo: "https://upload.wikimedia.org/wikipedia/fr/4/4c/Sonelgaz_logo.svg" },
    { name: "Algérie Télécom", logo: "https://upload.wikimedia.org/wikipedia/fr/thumb/a/a2/Logo_Algerie_Telecom.svg/1200px-Logo_Algerie_Telecom.svg.png" },
    { name: "USTHB", logo: "https://upload.wikimedia.org/wikipedia/fr/5/52/USTHB_Logo.png" },
    { name: "Djezzy", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Djezzy_logo.svg/2560px-Djezzy_logo.svg.png" }
  ];

  return (
    <section className="py-20 bg-white border-t border-gray-50">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <h3 className="text-gray-400 text-sm font-bold uppercase tracking-[0.3em]">Ils nous font confiance</h3>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:opacity-100 transition-all duration-500">
          {partenaires.map((p, index) => (
            <img 
              key={index} 
              src={p.logo} 
              alt={p.name} 
              className="h-10 md:h-12 w-auto object-contain hover:grayscale-0 transition-all duration-300 transform hover:scale-110"
              title={p.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partenaires;