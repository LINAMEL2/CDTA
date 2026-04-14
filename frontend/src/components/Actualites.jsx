import React from 'react';

const Actualites = () => {
  const articles = [
    {
      id: 1,
      date: "12 Mars 2024",
      title: "Participation au Salon International de la Cybersécurité",
      excerpt: "Le CDTA a présenté ses dernières solutions en matière de protection des données et d'IA...",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800",
      category: "Événement"
    },
    {
      id: 2,
      date: "05 Mars 2024",
      title: "Nouveau brevet déposé en robotique médicale",
      excerpt: "Une avancée majeure réalisée par la division Robotique pour l'assistance aux chirurgies complexes.",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=800",
      category: "Innovation"
    },
    {
      id: 3,
      date: "28 Février 2024",
      title: "Signature d'une convention avec l'Université d'Alger",
      excerpt: "Ce partenariat vise à renforcer les échanges académiques et la recherche appliquée.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800",
      category: "Partenariat"
    }
  ];

  return (
    <section className="py-24 bg-gray-50" id="actualites">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        
        {/* En-tête avec bouton "Tout voir" */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="text-left">
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-3">Restez informé</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-gray-900">Dernières Actualités</p>
          </div>
          <a href="#" className="hidden md:block text-blue-600 font-bold border-b-2 border-blue-600 pb-1 hover:text-blue-800 hover:border-blue-800 transition-all">
            Voir toute l'actualité
          </a>
        </div>

        {/* Grille d'actualités */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art) => (
            <div key={art.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              {/* Image avec Overlay de catégorie */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={art.image} 
                  alt={art.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    {art.category}
                  </span>
                </div>
              </div>

              {/* Contenu de la carte */}
              <div className="p-6">
                <span className="text-gray-400 text-xs font-medium">{art.date}</span>
                <h3 className="text-lg font-bold text-gray-900 mt-2 mb-3 group-hover:text-blue-600 transition-colors">
                  {art.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {art.excerpt}
                </p>
                <button className="text-sm font-bold text-blue-900 flex items-center gap-2">
                  Lire la suite <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bouton mobile uniquement */}
        <div className="mt-10 md:hidden text-center">
            <button className="bg-blue-900 text-white px-8 py-3 rounded-lg font-bold w-full">
              Toutes les actualités
            </button>
        </div>
      </div>
    </section>
  );
};

export default Actualites;