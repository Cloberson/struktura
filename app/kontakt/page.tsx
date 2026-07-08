'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Skontaktuj się z nami</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Mamy pytania? Chętnie odpowiemy i udzielimy bezpłatnej wyceny
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Phone,
                title: 'Telefon',
                info: '+48 123 456 789',
                secondary: '+48 987 654 321',
              },
              {
                icon: Mail,
                title: 'Email',
                info: 'info@struktura.pl',
                secondary: 'oferta@struktura.pl',
              },
              {
                icon: MapPin,
                title: 'Adres',
                info: 'ul. Budowlana 10',
                secondary: '75-001 Koszalin',
              },
              {
                icon: Clock,
                title: 'Godziny pracy',
                info: 'Pn-Pt: 08:00 - 17:00',
                secondary: 'Sob: 09:00 - 14:00',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
                >
                  <Icon className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 font-semibold">{item.info}</p>
                  {item.secondary && (
                    <p className="text-gray-600 text-sm">{item.secondary}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Wyślij nam wiadomość
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-700 font-semibold">
                    ✓ Dziękujemy! Twoja wiadomość została wysłana. Skontaktujemy się
                    z Tobą w ciągu 24 godzin.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-gray-700 font-semibold mb-2"
                  >
                    Imię i Nazwisko
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    placeholder="Jan Kowalski"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-gray-700 font-semibold mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      placeholder="jan@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-gray-700 font-semibold mb-2"
                    >
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      placeholder="+48 123 456 789"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-gray-700 font-semibold mb-2"
                  >
                    Interesująca Usługa
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="">Wybierz usługę...</option>
                    <option value="budowa">Budowa domów</option>
                    <option value="remonty">Remonty mieszkań</option>
                    <option value="instalacje-elektryczne">
                      Instalacje elektryczne
                    </option>
                    <option value="instalacje-hydrauliczne">
                      Instalacje hydrauliczne
                    </option>
                    <option value="prace-wykonczen">Prace wykończeniowe</option>
                    <option value="wyburzenia">Wyburzenia</option>
                    <option value="inne">Inna usługa</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-gray-700 font-semibold mb-2"
                  >
                    Wiadomość
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 resize-none"
                    placeholder="Opisz szczegóły Twojego projektu..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>{loading ? 'Wysyłanie...' : 'Wyślij wiadomość'}</span>
                </button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Lokalizacja</h2>

              {/* Map Placeholder */}
              <div className="w-full h-96 bg-gray-200 rounded-lg shadow-lg flex items-center justify-center mb-8">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-700 font-semibold mb-2">
                    Struktura Budowlana
                  </p>
                  <p className="text-gray-600">
                    ul. Budowlana 10, 75-001 Koszalin
                  </p>
                </div>
              </div>

              {/* Quick Tips */}
              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Jak się z nami skontaktować?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-blue-600 font-bold mt-1">1.</span>
                    <span className="text-gray-700">
                      Zadzwoń do nas podczas godzin pracy
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-blue-600 font-bold mt-1">2.</span>
                    <span className="text-gray-700">
                      Wyślij wiadomość za pośrednictwem formularza
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-blue-600 font-bold mt-1">3.</span>
                    <span className="text-gray-700">
                      Odwiedź nas osobiście w naszej siedzibie
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Często Zadawane Pytania
          </h2>

          <div className="space-y-4">
            {[
              {
                q: 'Jak długo czeka się na wycenę?',
                a: 'Bezpłatną wycenę przygotowujemy w ciągu 24-48 godzin od złożenia zapytania.',
              },
              {
                q: 'Czy oferujecie gwarancję?',
                a: 'Tak, udzielamy 5-letniej gwarancji na wszystkie wykonane prace.',
              },
              {
                q: 'Czy pracujecie w Koszalinie?',
                a: 'Pracujemy w Koszalinie i w promieniu 30 km od miasta.',
              },
              {
                q: 'Jak mogę zamawiać usługi?',
                a: 'Możesz zadzwonić, wysłać email lub skontaktować się przez formularz na tej stronie.',
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="bg-white p-6 rounded-lg shadow-md cursor-pointer group"
              >
                <summary className="font-bold text-gray-900 group-open:text-blue-600">
                  {faq.q}
                </summary>
                <p className="text-gray-600 mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
