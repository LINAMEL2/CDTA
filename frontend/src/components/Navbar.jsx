import React, { useState } from 'react';
import logo from '../assets/logo-CDTA.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Accueil", href: '#accueil' },
    { name: "À propos", href: '#a-propos' },
    { name: "Divisions", href: '#divisions', hasDropdown: true },
    { name: "Plateformes", href: '#plateformes' },
    { name: "Publications", href: '#publications' },
    { name: "Actualités", href: '#actualites' },
    { name: "Contact", href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-100 bg-white border-b border-gray-100 shadow-sm font-sans">

      <div className="flex justify-between items-center h-20 flex-nowrap overflow-hidden px-4">

        {/* LOGO */}
        <div className="shrink-0 flex items-center pr-2">
          <a href="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Logo CDTA"
              className="h-10 xl:h-12 w-auto object-contain"
            />

            <div className="hidden xl:flex flex-col border-l border-gray-300 pl-2">
              <span className="text-[8px] text-gray-500 uppercase leading-tight font-bold">
                Centre de Développement des <br /> Technologies Avancées
              </span>
            </div>
          </a>
        </div>

        {/* MENU DESKTOP */}
        <div className="hidden lg:flex items-center space-x-4 xl:space-x-8 rtl:space-x-reverse">

          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              <a
                href={link.href}
                className="text-gray-600 hover:text-blue-900 font-semibold text-[12px] xl:text-sm whitespace-nowrap flex items-center gap-1"
              >
                {link.name}

                {link.hasDropdown && (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </a>
            </div>
          ))}

        </div>

        {/* SEARCH */}
        <div className="hidden lg:flex items-center border-l pl-6 ml-2">

          <input
            type="text"
            placeholder="Rechercher..."
            className="bg-transparent text-xs ml-2 outline-none w-24 focus:w-44 transition-all duration-300 text-gray-700 placeholder-gray-400 border-b border-gray-300"
          />

        </div>

        {/* MOBILE BUTTON */}
        <div className="lg:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-blue-900 p-2">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen
                ? <path d="M6 18L18 6M6 6l12 12" />
                : <path d="M4 6h16M4 12h16m-7 6h7" />}
            </svg>
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;