'use client';

import Link from 'next/link';
import { CheckCircle, Building2, Wrench, Home } from 'lucide-react';

export default function HomePage() {
  const services = [
    {
      icon: Building2,
      title: 'Budowa domów',
      description: 'Kompleksowe usługi budowy domów od projektu do końca.',
    },
    {
      icon: Home,
      title: 'Remonty mieszkań',
      description: 'Profesjonalne remonty mieszkań i biur z najwyższą jakością.',
    },
    {
      icon: Wrench,
      title: 'Prace instalacyjne',
      description: 'Instalacje elektryczne, hydrauliczne i wentylacyjne.',
    },
    {
      icon: CheckCircle,
      title: 'Wyburzenia',
      description: 'Bezpieczne i profesjonalne usługi wyburzenia.',
    },
  ];

  const portfolio = [
    { id: 1, title: 'Budowa domu jednorodzinnego', category: 'Budownictwo' },
    { id: 2, title: 'Remont mieszkania 120m²', category: 'Remonty' },
    { id: 3, title: 'Instalacja gazu', category: 'Instalacje' },
    { id: 4, title: 'Przebudowa garażu', category: 'Budownictwo' },
    { id: 5, title: 'Remont kuchni', category: 'Remonty' },
    { id: 6, title: 'Instalacja elektryczna', category: 'Instalacje' },
  ];

  const testimonials = [
    {
      name: 'Jan Kowalski',
      content:
        'Firma wykonała remont naszego domu na najwyższym poziomie. Profesjonalizm i terminowość godne pochwały!',
      role: 'Właściciel domu',
    },
    {
      name: 'Maria Nowak',
      content:
        'Bardzo zadowolona z pracy zespołu. Wymiana okien przebiegła sprawnie i bez żadnych problemów.',
      role: 'Właścicielka mieszkania',
    },
    {
      name: 'Piotr Lewandowski',
      content:
        'Całkowity remont kuchni. Polecam serdecznie! Bardzo profesjonalny zespół, przemiła obsługa.',
      role: 'Inwestor',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Kompleksowe Usługi Budowlane
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Profesjonalna firma budowlana w Koszalinie. Remonty, budowa, instalacje.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/kontakt"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block"
              >
                Bezpłatna Wycena
              </Link>
              <Link
                href="/uslugi"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors inline-block"
              >
                Nasze Usługi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nasze Usługi</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferujemy kompleksowe usługi budowlane dostosowane do Twoich potrzeb
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  <Icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Dlaczego wybrać nas?
              </h2>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg text-gray-700">
                    15+ lat doświadczenia
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg text-gray-700">
                    Doświadczony zespół
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg text-gray-700">
                    Najwyższa jakość pracy
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg text-gray-700">
                    Konkurencyjne ceny
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg text-gray-700">
                    Pełna gwarancja
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-blue-600 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Statystyka</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-4xl font-bold">500+</p>
                  <p className="text-blue-100">Realizowanych projektów</p>
                </div>
                <div>
                  <p className="text-4xl font-bold">450+</p>
                  <p className="text-blue-100">Zadowolonych klientów</p>
                </div>
                <div>
                  <p className="text-4xl font-bold">15</p>
                  <p className="text-blue-100">Lat działalności</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nasze Realizacje
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Zobaczcie wybrańie z naszych wykonanych projektów
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((project) => (
              <div
                key={project.id}
                className="bg-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-64 relative group"
              >
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white">
                  <div className="text-center">
                    <Building2 size={48} className="mx-auto mb-4" />
                    <p className="font-semibold">{project.title}</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              Zobacz wszystkie realizacje
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Co mówią nasi klienci
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white p-8 rounded-lg shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Gotowy do rozpoczęcia projektu?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Skontaktuj się z nami dziś i otrzymaj bezpłatną wycenę
          </p>
          <Link
            href="/kontakt"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            Zapytaj o wycenę
          </Link>
        </div>
      </section>
    </div>
  );
}
