'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Share2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                S
              </div>
              <span className="font-bold text-white text-lg">Struktura</span>
            </div>
            <p className="text-sm mb-4">
              Profesjonalne usługi budowlane i remontowe w Koszalinie i okolicach.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Share2 size={20} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Share2 size={20} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Share2 size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Nawigacja</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">
                  Strona główna
                </Link>
              </li>
              <li>
                <Link href="/uslugi" className="hover:text-blue-400 transition-colors">
                  Usługi
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-blue-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/o-nas" className="hover:text-blue-400 transition-colors">
                  O nas
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4">Usługi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Remonty mieszkań
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Budowa domów
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Prace instalacyjne
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Projekty architektoniczne
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Kontakt</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <Phone size={18} className="flex-shrink-0 mt-0.5" />
                <div>
                  <p>+48 123 456 789</p>
                  <p>+48 987 654 321</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={18} className="flex-shrink-0 mt-0.5" />
                <p>info@struktura.pl</p>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <p>ul. Budowlana 10<br />75-001 Koszalin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm">
            <p>&copy; {currentYear} Struktura Budowlana. Wszelkie prawa zastrzeżone.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <Link href="#" className="hover:text-blue-400 transition-colors">
                Polityka prywatności
              </Link>
              <Link href="#" className="hover:text-blue-400 transition-colors">
                Warunki użytkowania
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
