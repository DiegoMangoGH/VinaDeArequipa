import React from 'react';
import { ArrowDown, Grape } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay inspired by La Viña colors */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-800 to-green-800">
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Animated background elements with La Viña colors */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <div className="animate-fade-in-up">
          {/* Logo Integration */}
          <div className="flex items-center justify-center mb-8">
            <img 
              src="src/assets/image copy.png" 
              alt="La Viña de Arequipa Logo" 
              className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-2xl"
            />
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-green-200 bg-clip-text text-transparent leading-tight">
            La Viña de Arequipa
          </h1>
          
          <div className="flex items-center justify-center mb-8">
            <div className="h-1 w-16 bg-gradient-to-r from-purple-500 to-green-500 rounded-full"></div>
            <Grape className="w-8 h-8 mx-4 text-purple-300" />
            <div className="h-1 w-16 bg-gradient-to-r from-green-500 to-purple-500 rounded-full"></div>
          </div>
          
          <p className="text-xl md:text-2xl lg:text-3xl mb-10 text-gray-200 leading-relaxed max-w-4xl mx-auto font-light">
            Existe para adorar a Dios, siendo fieles a su voluntad, evangelizando y edificando 
            a los creyentes de toda lengua, tribu y nación desde Arequipa hasta lo último de la tierra.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#nosotros"
              className="group bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 hover:from-purple-700 hover:via-blue-700 hover:to-green-700 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl relative overflow-hidden"
            >
              <span className="relative z-10">Conoce Más</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>
            <a
              href="#transmision"
              className="group border-2 border-white/40 hover:border-white text-white hover:bg-white/10 px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 backdrop-blur-sm hover:backdrop-blur-md relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Ver Transmisión</span>
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </span>
            </a>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-purple-200 text-sm mb-2">Únete a nuestra comunidad de fe</p>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-300">
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Servicios Dominicales</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>Transmisión en Vivo</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Devocional Diario</span>
              </span>
            </div>
          </div>
        </div>

        {/* Enhanced scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center space-y-2">
            <ArrowDown className="w-6 h-6 text-white/70" />
            <div className="w-1 h-8 bg-gradient-to-b from-white/70 to-transparent rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;