'use client';

import { CheckCircle, Hammer, Zap, Droplets, Home, Building2, PaintBucket } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 1,
      icon: Building2,
      title: 'Budowa domów',
      description:
        'Kompleksowa budowa domów jednorodzinnych i wielorodzinnych od projektu do oddania pod klucz.',
      features: [
        'Projekty architektoniczne',
        'Przygotowanie terenu',
        'Budowa fundamentów',
        'Podniesionych ścian',
        'Roboty murarskie',
        'Pokrycie dachu',
      ],
    },
    {
      id: 2,
      icon: Home,
      title: 'Remonty mieszkań',
      description:
        'Profesjonalne remonty kompleksowe i częściowe dla Twojego domu czy mieszkania.',
      features: [
        'Remonty kompleksowe',
        'Wyburzanie ścian',
        'Malowanie ścian',
        'Wymiana płytek',
        'Instalacja podłóg',
        'Zakończenie wnętrz',
      ],
    },
    {
      id: 3,
      icon: Zap,
      title: 'Instalacje elektryczne',
      description:
        'Montaż, rozbudowa i modernizacja instalacji elektrycznych w zgodzie z przepisami.',
      features: [
        'Nowe instalacje',
        'Modernizacja sieci',
        'Montaż rozdzielnic',
        'Instalacja oświetlenia',
        'Gniazda i wyłączniki',
        'Systemy bezpieczeństwa',
      ],
    },
    {
      id: 4,
      icon: Droplets,
      title: 'Instalacje hydrauliczne',
      description:
        'Profesjonalny montaż systemów wodociągowych, sanitarnych i grzewczych.',
      features: [
        'Systemy wodociągowe',
        'Instalacje sanitarne',
        'Systemy grzewcze',
        'Kolektory słoneczne',
        'Pompy ciepła',
        'Serwis i naprawa',
      ],
    },
    {
      id: 5,
      icon: PaintBucket,
      title: 'Prace wykończeniowe',
      description:
        'Wszystkie prace związane z ostatecznym finitaszem i wykończeniem wnętrz.',
      features: [
        'Malowanie ścian',
        'Tynkowanie',
        'Docieplanie budynków',
        'Montaż mebli',
        'Instalacja sufitów',
        'Prace dekoracyjne',
      ],
    },
    {
      id: 6,
      icon: Hammer,
      title: 'Wyburzenia',
      description:
        'Bezpieczne i profesjonalne usługi wyburzania budynków i fragmentów konstrukcji.',
      features: [
        'Wyburzanie budynków',
        'Rozebranie ścian',
        'Demontaż stropów',
        'Przywóz gruzów',
        'Utylizacja odpadów',
        'Przygotowanie terenu',
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nasze Usługi</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Pełna gama profesjonalnych usług budowlanych i remontowych dostosowanych
              do Twoich potrzeb
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8"
                >
                  <Icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>

                  <div className="space-y-3">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Zapytaj o wycenę
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Jak przebiega nasz proces?
            </h2>
            <p className="text-lg text-gray-600">
              Od konsultacji do końcowego rozliczenia - wszystko przejrzyste i profesjonalne
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Konsultacja',
                description:
                  'Bezpłatna konsultacja i ocena zakresu prac',
              },
              {
                step: '2',
                title: 'Wycena',
                description:
                  'Detailowana wycena bez ukrytych kosztów',
              },
              {
                step: '3',
                title: 'Planowanie',
                description:
                  'Opracowanie harmonogramu i szczegółów',
              },
              {
                step: '4',
                title: 'Realizacja',
                description:
                  'Profesjonalna realizacja z gwarancją',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Dlaczego warto pracować z nami?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Doświadczenie',
                description:
                  '15+ lat na rynku usług budowlanych w Koszalinie i okolicach',
              },
              {
                title: 'Profesjonalizm',
                description:
                  'Doświadczony zespół specjalistów z certyfikatami',
              },
              {
                title: 'Konkurencyjne ceny',
                description:
                  'Najlepsze ceny bez poświęcania jakości pracy',
              },
              {
                title: 'Gwarancja',
                description:
                  'Pełna gwarancja na wszystkie wykonane prace',
              },
              {
                title: 'Terminowość',
                description:
                  'Dotrzymujemy umówionych terminów realizacji',
              },
              {
                title: 'Transparentność',
                description:
                  'Przejrzyste wyceny i brak ukrytych kosztów',
              },
            ].map((benefit) => (
              <div
                key={benefit.title}
                className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-md"
              >
                <CheckCircle className="w-8 h-8 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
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
            Potrzebujesz naszych usług?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Skontaktuj się z nami, aby otrzymać bezpłatną wycenę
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
