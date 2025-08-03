import React, { useState, useEffect } from 'react';
import { Calendar, BookOpen, Heart, RefreshCw } from 'lucide-react';

interface DevotionalContent {
  date: string;
  title: string;
  verse: string;
  reference: string;
  reflection: string;
  prayer: string;
}

const Devotional = () => {
  const [currentDevotional, setCurrentDevotional] = useState<DevotionalContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Devocionales predefinidos que se rotan diariamente
  const devotionals: DevotionalContent[] = [
    {
      date: "2025-01-01",
      title: "Nuevo Comienzo en Cristo",
      verse: "Por tanto, si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.",
      reference: "2 Corintios 5:17",
      reflection: "Cada día es una oportunidad para experimentar la renovación que Cristo ofrece. En este nuevo año, recordemos que en Él somos nuevas criaturas, con la capacidad de dejar atrás lo que nos limita y caminar en la libertad que nos ha dado.",
      prayer: "Señor, gracias por hacer todas las cosas nuevas en mi vida. Ayúdame a caminar en la novedad de vida que me has dado y a ser testimonio de tu amor transformador."
    },
    {
      date: "2025-01-02",
      title: "La Fidelidad de Dios",
      verse: "Fiel es Dios, por el cual fuisteis llamados a la comunión con su Hijo Jesucristo nuestro Señor.",
      reference: "1 Corintios 1:9",
      reflection: "La fidelidad de Dios es inquebrantable. Aún cuando nosotros fallamos, Él permanece fiel. Esta verdad nos da seguridad y esperanza, sabiendo que podemos confiar completamente en Sus promesas.",
      prayer: "Padre celestial, gracias por tu fidelidad constante. Ayúdame a ser fiel a ti como tú lo eres conmigo, y a confiar en tus promesas en todo momento."
    },
    {
      date: "2025-01-03",
      title: "Amor Sin Límites",
      verse: "Mas Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros.",
      reference: "Romanos 5:8",
      reflection: "El amor de Dios no depende de nuestro desempeño o perfección. Él nos amó primero, cuando aún éramos pecadores. Este amor incondicional debe motivarnos a amar a otros de la misma manera.",
      prayer: "Señor, gracias por tu amor incondicional. Ayúdame a amar a otros como tú me has amado, sin condiciones ni límites."
    },
    {
      date: "2025-01-04",
      title: "Fortaleza en la Debilidad",
      verse: "Y me ha dicho: Bástate mi gracia; porque mi poder se perfecciona en la debilidad.",
      reference: "2 Corintios 12:9",
      reflection: "Nuestras debilidades no son obstáculos para Dios, sino oportunidades para que Su poder se manifieste. Cuando reconocemos nuestra necesidad, Él muestra Su suficiencia.",
      prayer: "Dios todopoderoso, reconozco mi debilidad y mi necesidad de ti. Que tu poder se perfeccione en mí y que tu gracia sea suficiente para cada día."
    },
    {
      date: "2025-01-05",
      title: "Paz en la Tormenta",
      verse: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.",
      reference: "Juan 14:27",
      reflection: "La paz que Cristo nos da es diferente a la paz temporal del mundo. Es una paz que permanece aún en medio de las dificultades, una paz que sobrepasa todo entendimiento.",
      prayer: "Príncipe de Paz, gracias por la paz que me das. Ayúdame a descansar en tu paz en medio de las tormentas de la vida."
    },
    {
      date: "2025-01-06",
      title: "Esperanza Viva",
      verse: "Bendito el Dios y Padre de nuestro Señor Jesucristo, que según su grande misericordia nos hizo renacer para una esperanza viva.",
      reference: "1 Pedro 1:3",
      reflection: "Nuestra esperanza no está basada en circunstancias temporales, sino en la resurrección de Cristo. Es una esperanza viva que nos sostiene y nos da propósito cada día.",
      prayer: "Padre de esperanza, gracias por la esperanza viva que tengo en Cristo. Que esta esperanza ilumine mi camino y sea testimonio para otros."
    },
    {
      date: "2025-01-07",
      title: "Llamados a Servir",
      verse: "Porque el Hijo del Hombre no vino para ser servido, sino para servir, y para dar su vida en rescate por muchos.",
      reference: "Marcos 10:45",
      reflection: "Jesús nos mostró el camino del servicio. Como Sus seguidores, estamos llamados a servir a otros con humildad y amor, siguiendo Su ejemplo de entrega y sacrificio.",
      prayer: "Señor Jesús, ayúdame a tener un corazón de siervo como el tuyo. Que pueda servir a otros con amor y humildad, reflejando tu carácter en mi vida."
    }
  ];

  useEffect(() => {
    const loadDevotional = () => {
      setIsLoading(true);
      // Obtener el día del año para rotar los devocionales
      const today = new Date();
      const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
      const devotionalIndex = dayOfYear % devotionals.length;
      
      // Simular carga
      setTimeout(() => {
        const devotional = { ...devotionals[devotionalIndex] };
        devotional.date = today.toLocaleDateString('es-ES', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        });
        setCurrentDevotional(devotional);
        setIsLoading(false);
      }, 1000);
    };

    loadDevotional();
  }, []);

  const refreshDevotional = () => {
    const randomIndex = Math.floor(Math.random() * devotionals.length);
    setIsLoading(true);
    setTimeout(() => {
      const devotional = { ...devotionals[randomIndex] };
      devotional.date = new Date().toLocaleDateString('es-ES', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      setCurrentDevotional(devotional);
      setIsLoading(false);
    }, 800);
  };

  if (isLoading) {
    return (
      <section id="devocional" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Devocional <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Diario</span>
              </h2>
            </div>
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded-lg mb-6"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-32 bg-gray-200 rounded-lg mb-6"></div>
                <div className="h-24 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="devocional" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Devocional <span className="bg-gradient-to-r from-purple-600 to-green-600 bg-clip-text text-transparent">Diario</span>
            </h2>
            <p className="text-xl text-gray-600">
              Alimenta tu alma con la Palabra de Dios cada día
            </p>
          </div>

          {currentDevotional && (
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-green-600 p-8 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-6 h-6" />
                    <span className="text-lg font-medium">{currentDevotional.date}</span>
                  </div>
                  <button
                    onClick={refreshDevotional}
                    className="p-2 rounded-full hover:bg-white/20 transition-colors"
                    title="Actualizar devocional"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold">{currentDevotional.title}</h3>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12">
                {/* Verse */}
                <div className="mb-8">
                  <div className="flex items-center space-x-2 mb-4">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    <span className="font-semibold text-purple-600">Versículo del Día</span>
                  </div>
                  <blockquote className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-4 pl-6 border-l-4 border-purple-300">
                    "{currentDevotional.verse}"
                  </blockquote>
                  <p className="text-right text-purple-600 font-semibold">
                    - {currentDevotional.reference}
                  </p>
                </div>

                {/* Reflection */}
                <div className="mb-8">
                  <div className="flex items-center space-x-2 mb-4">
                    <Heart className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-600">Reflexión</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {currentDevotional.reflection}
                  </p>
                </div>

                {/* Prayer */}
                <div className="bg-gradient-to-r from-purple-50 to-green-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-800 mb-3 text-lg">Oración del Día</h4>
                  <p className="text-gray-700 leading-relaxed italic">
                    {currentDevotional.prayer}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Devotional;