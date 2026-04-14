import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Divisions from './components/Divisions';
import Plateformes from './components/Plateformes';
import Actualites from './components/Actualites';
import Footer from './components/Footer';
import Partenaires from './components/Partenaires';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-20">
        <Hero />
        <Stats />
        <Divisions />
        <Plateformes />
        <Partenaires />
        <Actualites />
        <Footer />
      </main>
    </div>
  );
}

export default App;