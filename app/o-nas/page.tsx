'use client';

import { CheckCircle, Users, Award, Building2 } from 'lucide-react';

export default function AboutUs() {
  const team = [
    {
      name: 'Marek Kowalski',
      role: 'Kierownik Projektu',
      experience: '20 lat',
      bio: 'Doświadczony kierownik z specjalizacją w budowie domów jednorodzinnych',
    },
    {
      name: 'Andrzej Nowak',
      role: 'Główny Elektryk',
      experience: '18 lat',
      bio: 'Certyfikowany elektryk specjalizujący się w instalacjach oświetleniowych',
    },
    {
      name: 'Jan Lewandowski',
      role: 'Hydraulik Główny',
      experience: '16 lat',
      bio: 'Mistrz hydraulik z doświadczeniem w systemach grzewczych',
    },
    {
      name: 'Piotr Wojcik',
      role: 'Majster Budowy',
      experience: '15 lat',
      bio: 'Doświadczony majster nadzorujący prace na budowach',
    },
  ];

  const values = [
    {
      icon: CheckCircle,
      title: 'Jakość',
      description: 'Nie idziemy na kompromisy w kwestii jakości naszych prac',
    },
    {
      icon: Users,
      title: 'Zespół',
      description: 'Doświadczony i zmotywowany zespół profesjonalistów',
    },
    {
      icon: Award,
      title: 'Doświadczenie',
      description: '15+ lat działalności na rynku budowlanym',
    },
    {
      icon: Building2,
      title: 'Wiarygodność',
      description: 'Dotrzymujemy obietnic i terminów realizacji',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">O Nas</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Poznaj firmę, która od 15 lat buduje marzenia na terenie Koszalina i okolic
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Historia Naszej Firmy
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Struktura Budowlana została założona w 2009 roku z prostą misją:
                dostarczanie najwyższej jakości usług budowlanych mieszkańcom
                Koszalina i okolic. Od tamtych czasów, gdy zaczynaliśmy od małych
                remontów, wzrosliśmy do renomowanej firmy budowlanej.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Nasze sukcesy zawdzięczamy naszemu zespołowi doświadczonych
                specjalistów, którzy codziennie pracują na najwyższym poziomie.
                Każdy projekt to dla nas okazja do pokazania naszych umiejętności
                i zaangażowania.
              </p>
              <p className="text-gray-600 leading-relaxed">
                W ciągu 15 lat wykonaliśmy ponad 500 projektów budowlanych,
                od małych remontów po kompleksowe budowy domów jednorodzinnych.
                Nasza reputacja jest naszym największym atutem.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg h-64 flex items-center justify-center text-6xl">
              🏢
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nasze Wartości
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Wartości, na których opiera się nasza działalność
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
                >
                  <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nasz Zespół</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Poznaj zespół doświadczonych specjalistów, którzy wykonują nasze
              projekty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-6xl">
                  👨‍💼
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600 mb-3">
                    Doświadczenie: {member.experience}
                  </p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Nasze Osiągnięcia
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Projektów ukończonych' },
              { number: '450+', label: 'Zadowolonych klientów' },
              { number: '15', label: 'Lat doświadczenia' },
              { number: '100%', label: 'Rekomendacji klientów' },
            ].map((achievement) => (
              <div key={achievement.label}>
                <p className="text-5xl font-bold mb-2">{achievement.number}</p>
                <p className="text-blue-100">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Standards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Certyfikaty i Standardy
            </h2>
            <p className="text-lg text-gray-600">
              Działamy zgodnie z najwyższymi standardami branżowymi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              'ISO 9001:2015 - System zarządzania jakością',
              'Certifikacja branżowa - Budownictwo',
              'PN-EN 13154 - Normy bezpieczeństwa',
              'Gwarancja na wykonane prace - 5 lat',
              'Ubezpieczenie odpowiedzialności cywilnej',
              'Zgodność z przepisami BHP',
            ].map((cert) => (
              <div
                key={cert}
                className="flex items-start space-x-4 bg-gray-50 p-6 rounded-lg"
              >
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <span className="text-gray-700 font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Gotów do współpracy z Strukturą?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Skontaktuj się z nami, aby dowiedzieć się więcej o naszych usługach
          </p>
          <a
            href="/kontakt"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            Skontaktuj się dzisiaj
          </a>
        </div>
      </section>
    </div>
  );
}
