import React from 'react';

const Stats = () => {
  const stats = [
    { label: "Chercheurs & Ingénieurs", value: "300+" },
    { label: "Brevets déposés", value: "45+" },
    { label: "Divisions de recherche", value: "04" },
    { label: "Années d'innovation", value: "35+" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="text-4xl md:text-5xl font-black text-blue-900 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500 font-bold uppercase tracking-widest text-[10px] md:text-xs">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;