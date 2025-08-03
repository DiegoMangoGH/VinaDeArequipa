import React from 'react';
import { Heart, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Mission */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="src/assets/image copy.png" 
                alt="La Viña de Arequipa Logo" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="text-xl font-bold">La Viña de Arequipa</h3>
                <p className="text-gray-400 text-sm">Iglesia Cristiana</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Existe para adorar a Dios, siendo fieles a su voluntad, evangelizando y edificando 
              a los creyentes de toda lengua, tribu y nación desde Arequipa hasta lo último de la tierra.
            </p>
            <div className="flex items-center space-x-2 text-purple-400">
              <Heart className="w-4 h-4 text-green-400" />
              <span className="text-sm">Sirviendo con amor desde 1995</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-gray-300 hover:text-green-400 transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#nosotros" className="text-gray-300 hover:text-green-400 transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#devocional" className="text-gray-300 hover:text-green-400 transition-colors">
                  Devocional
                </a>
              </li>
              <li>
                <a href="#transmision" className="text-gray-300 hover:text-green-400 transition-colors">
                  Transmisión
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-gray-300 hover:text-green-400 transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Av. Principal 123<br />
                  Arequipa, Perú
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+51 54 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">contacto@lavinaarequipa.org</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h5 className="font-semibold mb-3">Síguenos</h5>
              <a
                href="https://www.facebook.com/LaVinadeArequipa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
              >
                <Facebook className="w-4 h-4" />
                <span className="text-sm">Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 La Viña de Arequipa. Todos los derechos reservados.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Hecho con <Heart className="w-4 h-4 text-red-500 inline mx-1" /> para la gloria de Dios
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;