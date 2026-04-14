import React from 'react';

const Plateformes = () => {
  const plateformes = [
    {
      title: "Salle Blanche (Micro-fabrication)",
      desc: "Un environnement contrôlé de classe 100 et 1000 dédié à la conception de composants microélectroniques et de capteurs MEMS. Unique en son genre, elle permet le dépôt de couches minces et la photolithographie.",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=800",
      tags: ["Nanotech", "Salles Blanches", "Recherche"]
    },
    {
      title: "Plateforme Robotique Mobile",
      desc: "Espace dédié aux tests de robots autonomes, drones et systèmes multi-agents. Équipée de systèmes de capture de mouvement haute précision pour l'analyse des trajectoires.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800",
      tags: ["IA", "Drones", "Autonomie"]
    }
  ];

  return (
    <section className="py-24 bg-white" id="plateformes">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        
        <div className="text-center mb-20">
          <h2 className="text-blue-600 text-sm font-bold uppercase tracking-[0.2em] mb-4">Infrastructures de pointe</h2>
          <p className="text-4xl md:text-5xl font-extrabold text-slate-900">Plateformes Technologiques</p>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Le CDTA met à disposition des chercheurs et des partenaires industriels des équipements de classe mondiale.
          </p>
        </div>

        <div className="space-y-24">
          {plateformes.map((plt, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
            >
              {/* Image avec effet de cadre */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute -inset-4 bg-blue-50 rounded-2xl -z-10 transition-transform group-hover:scale-105"></div>
                <img 
                  src={plt.image} 
                  alt={plt.title} 
                  className="w-full h-100 object-cover rounded-xl shadow-lg"
                />
              </div>

              {/* Texte */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="flex gap-2">
                  {plt.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-bold text-slate-900">{plt.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {plt.desc}
                </p>
                <button className="group flex items-center gap-3 font-bold text-blue-900 hover:text-blue-600 transition-colors">
                  Fiche technique complète
                  <span className="w-8 h-0.5 bg-blue-900 group-hover:bg-blue-600 group-hover:w-12 transition-all"></span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plateformes;