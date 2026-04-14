import React from 'react';
import logo from '../assets/logo-CDTA.png';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Colonne 1 : À propos */}
          <div className="space-y-6">
            <img src={logo} alt="CDTA Logo" className="h-14 brightness-0 invert" />
            <p className="text-gray-400 text-sm leading-relaxed">
                Le Centre de Développement des Technologies Avancées (CDTA) est un établissement
                public à caractère scientifique et technologique «EPST», sous la tutelle du Ministère
                de l'Enseignement Supérieur de la Recherche Scientifique «MESRS».
            </p>
          </div>

          {/* Colonne 2 : Navigation Rapide */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-blue-600 pl-3">Navigation</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#accueil" className="hover:text-blue-400 transition-colors">Accueil</a></li>
              <li><a href="#propos" className="hover:text-blue-400 transition-colors">À propos du Centre</a></li>
              <li><a href="#divisions" className="hover:text-blue-400 transition-colors">Divisions de recherche</a></li>
              <li><a href="#plateformes" className="hover:text-blue-400 transition-colors">Plateformes</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Contact Direct */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-blue-600 pl-3">Contact</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-blue-500">📍</span>
                Cité du 20 Août 1956, Baba Hassen, Alger
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-500">📞</span>
                +213(0) 23 35 22 60
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-500">📞</span>
                +213(0) 23 35 22 63
              </li>
              
              <li className="flex items-center gap-3">
                <span className="text-blue-500">✉️</span>
                contact@cdta.dz
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Réseaux Sociaux */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-blue-600 pl-3">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all">FB</a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all">LN</a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all">TW</a>
            </div>
          </div>

        </div>

        {/* Ligne de copyright */}
        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} CDTA - Centre de Développement des Technologies Avancées. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;