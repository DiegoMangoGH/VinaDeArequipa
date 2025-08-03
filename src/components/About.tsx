import React from 'react';
import { Heart, Users, Globe, BookOpen, Grape } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Adoración",
      description: "Adoramos a Dios con todo nuestro corazón, alma y mente, reconociendo Su grandeza y amor infinito.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: BookOpen,
      title: "Fidelidad",
      description: "Permanecemos fieles a la Palabra de Dios y a Su voluntad, siendo obedientes a Sus enseñanzas.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Users,
      title: "Evangelización",
      description: "Compartimos el amor de Cristo con nuestra comunidad y más allá, llevando esperanza a todos.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Globe,
      title: "Edificación",
      description: "Edificamos a los creyentes de toda lengua, tribu y nación, fortaleciendo la fe en comunidad.",
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section id="nosotros" className="py-20 bg-gradient-to-br from-gray-50 via-purple-50/30 to-green-50/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <img 
              src="src/assets/image copy.png" 
              alt="La Viña Logo" 
              className="w-16 h-16 object-contain mr-4"
            />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              Nuestra <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent">Comunidad</span>
            </h2>
          </div>
          <div className="flex items-center justify-center mb-6">
            <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-green-500 rounded-full"></div>
            <Grape className="w-6 h-6 mx-4 text-purple-600" />
            <div className="h-1 w-20 bg-gradient-to-r from-green-500 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Somos una iglesia comprometida con la misión de Dios, sirviendo a nuestra comunidad 
            en Arequipa y extendiendo Su amor hasta los confines de la tierra.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 relative overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100/50 to-green-100/50 rounded-full blur-2xl -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className={`bg-gradient-to-br ${value.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-purple-700 transition-colors">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
              
              {/* Hover effect line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl translate-x-40 translate-y-40"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="flex items-center justify-center mb-6">
              <Grape className="w-12 h-12 text-white/80" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Nuestro Propósito</h3>
            <blockquote className="text-xl md:text-2xl leading-relaxed mb-8 italic font-light">
              "La Viña de Arequipa existe para adorar a Dios, siendo fieles a su voluntad, 
              evangelizando y edificando a los creyentes de toda lengua, tribu y nación 
              desde Arequipa hasta lo último de la tierra."
            </blockquote>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="#contacto"
                className="group bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl relative overflow-hidden"
              >
                <span className="relative z-10">Únete a Nosotros</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-green-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </a>
              <a
                href="#devocional"
                className="group border-2 border-white/40 hover:border-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm"
              >
                <span className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>Devocional Diario</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;