'use client';

import { useState } from 'react';
import { Building2, Eye } from 'lucide-react';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('Wszystkie');

  const projects = [
    {
      id: 1,
      title: 'Budowa domu jednorodzinnego - ul. Słoneczna',
      category: 'Budownictwo',
      description: 'Kompleksowa budowa domu jednorodzinnego 150m²',
      year: '2024',
      image: '🏠',
    },
    {
      id: 2,
      title: 'Remont mieszkania 100m² - centrum Koszalina',
      category: 'Remonty',
      description: 'Kompleksowy remont w tym wymiana instalacji',
      year: '2024',
      image: '🏢',
    },
    {
      id: 3,
      title: 'Instalacja systemu grzewczego',
      category: 'Instalacje',
      description: 'Montaż systemu grzewczego opartego na pompie ciepła',
      year: '2023',
      image: '🔧',
    },
    {
      id: 4,
      title: 'Przebudowa i rozbudowa garażu',
      category: 'Budownictwo',
      description: 'Rozbudowa garażu i utworzenie dodatkowego pomieszczenia',
      year: '2023',
      image: '🏗️',
    },
    {
      id: 5,
      title: 'Remont i modernizacja kuchni',
      category: 'Remonty',
      description: 'Całkowita modernizacja starej kuchni z nowymi meblami',
      year: '2023',
      image: '🏠',
    },
    {
      id: 6,
      title: 'Instalacja elektryczna w biurowcu',
      category: 'Instalacje',
      description: 'Kompleksowa modernizacja instalacji elektrycznej',
      year: '2023',
      image: '⚡',
    },
    {
      id: 7,
      title: 'Budowa domu z garażem - Koszalin',
      category: 'Budownictwo',
      description: 'Dom jednorodzinny z wbudowanym garażem',
      year: '2022',
      image: '🏠',
    },
    {
      id: 8,
      title: 'Remont łazienki ze zmianą układu',
      category: 'Remonty',
      description: 'Zmiana układu łazienki z nowymi instalacjami',
      year: '2022',
      image: '🚿',
    },
    {
      id: 9,
      title: 'Instalacja pomp ciepła',
      category: 'Instalacje',
      description: 'Montaż nowoczesnego systemu pompy ciepła',
      year: '2022',
      image: '🌡️',
    },
  ];

  const categories = [
    'Wszystkie',
    'Budownictwo',
    'Remonty',
    'Instalacje',
  ];

  const filteredProjects =
    selectedCategory === 'Wszystkie'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nasze Portfolio</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Galeria naszych zrealizowanych projektów budowlanych i remontowych
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Filtruj projekty
          </h2>
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center text-gray-500 py-12">
              <p>Brak projektów w wybranej kategorii</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                >
                  {/* Image/Icon Area */}
                  <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform overflow-hidden">
                    {project.image}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                        {project.category}
                      </span>
                      <span className="text-gray-500 text-sm">{project.year}</span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>

                    <p className="text-gray-600 mb-6 text-sm">
                      {project.description}
                    </p>

                    <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                      <Eye size={18} />
                      <span>Zobacz szczegóły</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Nasze Osiągnięcia
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Realizowanych projektów' },
              { number: '450+', label: 'Zadowolonych klientów' },
              { number: '15', label: 'Lat doświadczenia' },
              { number: '100%', label: 'Rekomendacji' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white p-8 rounded-lg shadow-md text-center">
                <p className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </p>
                <p className="text-gray-700">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Zainteresowany naszymi usługami?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Sprawdź naszą ostateczną ofertę
          </p>
          <a
            href="/kontakt"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            Skontaktuj się z nami
          </a>
        </div>
      </section>
    </div>
  );
}
