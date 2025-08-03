import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, Maximize, Wifi, ExternalLink, Calendar, Clock, Radio, Video, Facebook } from 'lucide-react';

const LiveStream = () => {
  const [isLive, setIsLive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(75);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [streamStatus, setStreamStatus] = useState<'checking' | 'live' | 'offline'>('checking');
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simular verificación del estado de transmisión
    const checkStreamStatus = () => {
      // En una implementación real, aquí harías una llamada a la API de Facebook
      // para verificar si hay una transmisión en vivo
      const isCurrentlyLive = Math.random() > 0.7; // Simulación
      
      setTimeout(() => {
        setIsLive(isCurrentlyLive);
        setStreamStatus(isCurrentlyLive ? 'live' : 'offline');
      }, 2000);
    };

    checkStreamStatus();

    // Verificar cada 30 segundos si hay cambios en el estado
    const interval = setInterval(checkStreamStatus, 30000);

    // Simular tiempo de transmisión/reproducción
    let seconds = 0;
    const timeInterval = setInterval(() => {
      if (isPlaying) {
        seconds += 1;
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        if (hours > 0) {
          setCurrentTime(`${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`);
        } else {
          setCurrentTime(`${minutes}:${secs.toString().padStart(2, '0')}`);
        }
      }
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(timeInterval);
    };
  }, [isPlaying]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseInt(e.target.value));
  };

  const getStreamTitle = () => {
    if (streamStatus === 'checking') return 'Verificando transmisión...';
    if (isLive) return 'Servicio en Vivo';
    return 'Última Transmisión';
  };

  const getStreamDescription = () => {
    if (streamStatus === 'checking') return 'Conectando con Facebook Live...';
    if (isLive) return 'Únete a nuestra transmisión en vivo desde Facebook. Experimenta la adoración, la comunión y la palabra de Dios en tiempo real.';
    return 'Revive nuestro último servicio. Aunque no estemos transmitiendo en vivo, puedes disfrutar de la palabra de Dios y la adoración.';
  };

  const getStatusIndicator = () => {
    if (streamStatus === 'checking') {
      return (
        <div className="flex items-center space-x-3">
          <div className="w-4 h-4 bg-yellow-500 rounded-full animate-pulse"></div>
          <span className="font-bold text-lg">VERIFICANDO ESTADO</span>
          <Radio className="w-5 h-5 animate-pulse" />
        </div>
      );
    }
    
    if (isLive) {
      return (
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 w-4 h-4 bg-red-500 rounded-full animate-ping opacity-75"></div>
          </div>
          <span className="font-bold text-lg">TRANSMISIÓN EN VIVO</span>
          <Radio className="w-5 h-5 animate-pulse" />
        </div>
      );
    }
    
    return (
      <div className="flex items-center space-x-3">
        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
        <span className="font-bold text-lg">ÚLTIMA TRANSMISIÓN</span>
        <Video className="w-5 h-5" />
      </div>
    );
  };

  const getGradientColor = () => {
    if (streamStatus === 'checking') return 'from-yellow-600 via-orange-600 to-red-600';
    if (isLive) return 'from-red-600 via-purple-600 to-green-600';
    return 'from-blue-600 via-purple-600 to-indigo-600';
  };

  return (
    <section id="transmision" className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {isLive ? (
              <>Transmisión <span className="bg-gradient-to-r from-red-400 to-green-400 bg-clip-text text-transparent">En Vivo</span></>
            ) : (
              <>Transmisiones <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Pasadas</span></>
            )}
          </h2>
          <p className="text-xl text-gray-300">
            {isLive ? 'Únete a nuestros servicios desde cualquier lugar del mundo' : 'Revive nuestros servicios anteriores'}
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Enhanced Live Status Banner */}
          <div className={`bg-gradient-to-r ${getGradientColor()} rounded-t-3xl p-6 text-white shadow-2xl`}>
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-6">
                {getStatusIndicator()}
              </div>
              <div className="flex items-center space-x-4 text-sm">
                {streamStatus !== 'checking' && (
                  <>
                    <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
                      <Clock className="w-4 h-4" />
                      <span>{isLive ? `En vivo: ${currentTime}` : `Duración: ${currentTime}`}</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-green-500/30 px-3 py-1 rounded-full">
                      <Wifi className="w-4 h-4" />
                      <span>HD</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="bg-black rounded-b-3xl overflow-hidden shadow-2xl">
            {/* Enhanced Video Player */}
            <div 
              ref={videoRef}
              className="relative aspect-video bg-gradient-to-br from-gray-800 via-purple-900 to-gray-900 group cursor-pointer overflow-hidden"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${
                  isLive ? 'from-red-500/20 to-green-500/20' : 'from-purple-500/20 to-blue-500/20'
                }`}></div>
                <div className={`absolute top-10 left-10 w-32 h-32 ${
                  isLive ? 'bg-red-500/10' : 'bg-purple-500/10'
                } rounded-full blur-xl animate-pulse`}></div>
                <div className={`absolute bottom-10 right-10 w-40 h-40 ${
                  isLive ? 'bg-green-500/10' : 'bg-blue-500/10'
                } rounded-full blur-xl animate-pulse delay-1000`}></div>
              </div>

              {/* Loading State */}
              {streamStatus === 'checking' && (
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="text-center text-white">
                    <div className="animate-spin w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-xl">Verificando estado de transmisión...</p>
                  </div>
                </div>
              )}

              {/* Main Content */}
              {streamStatus !== 'checking' && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="text-center text-white max-w-2xl mx-auto px-6">
                    <div className="relative mb-8">
                      <div className={`bg-gradient-to-r ${
                        isLive ? 'from-red-600 via-purple-600 to-green-600' : 'from-blue-600 via-purple-600 to-indigo-600'
                      } w-32 h-32 rounded-full flex items-center justify-center mb-6 mx-auto shadow-2xl transform hover:scale-110 transition-transform duration-300`}>
                        {isPlaying ? (
                          <Pause className="w-16 h-16" />
                        ) : (
                          <Play className="w-16 h-16 ml-2" />
                        )}
                      </div>
                      <div className={`absolute -top-2 -right-2 w-8 h-8 ${
                        isLive ? 'bg-red-500' : 'bg-blue-500'
                      } rounded-full flex items-center justify-center animate-pulse`}>
                        {isLive ? <Radio className="w-4 h-4" /> : <Video className="w-4 h-4" />}
                      </div>
                    </div>
                    
                    <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-green-200 bg-clip-text text-transparent">
                      {getStreamTitle()}
                    </h3>
                    <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                      {getStreamDescription()}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                      <a
                        href="https://www.facebook.com/LaVinadeArequipa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`bg-gradient-to-r ${
                          isLive ? 'from-red-600 to-red-700 hover:from-red-700 hover:to-red-800' : 'from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
                        } text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-3 shadow-lg hover:shadow-xl`}
                      >
                        <Facebook className="w-5 h-5" />
                        <span>{isLive ? 'Ver Transmisión en Vivo' : 'Ver en Facebook'}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFullscreen();
                        }}
                        className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 inline-flex items-center space-x-3 border border-white/30 hover:border-white/50"
                      >
                        <Maximize className="w-5 h-5" />
                        <span>Pantalla Completa</span>
                      </button>
                    </div>

                    <div className="text-sm text-gray-400">
                      <p>{isLive ? '🔴 Transmisión directa desde nuestro templo en Arequipa' : '📹 Contenido grabado desde nuestro templo en Arequipa'}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Controls Overlay */}
              {streamStatus !== 'checking' && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-8 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div className="flex items-center space-x-4 text-white text-sm">
                      <span className="font-mono">{currentTime}</span>
                      <div className="flex-1 bg-white/20 rounded-full h-2 overflow-hidden">
                        <div className={`bg-gradient-to-r ${
                          isLive ? 'from-red-500 via-purple-500 to-green-500' : 'from-blue-500 via-purple-500 to-indigo-500'
                        } h-2 rounded-full w-1/3 animate-pulse`}></div>
                      </div>
                      <span className="text-white/60">{isLive ? 'EN VIVO' : 'GRABADO'}</span>
                    </div>
                    
                    {/* Control Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <button 
                          className="text-white hover:text-green-400 transition-colors p-2 rounded-full hover:bg-white/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsPlaying(!isPlaying);
                          }}
                        >
                          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7" />}
                        </button>
                        
                        <div className="flex items-center space-x-3">
                          <button className="text-white hover:text-green-400 transition-colors">
                            <Volume2 className="w-6 h-6" />
                          </button>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={volume}
                            onChange={handleVolumeChange}
                            className="w-24 h-2 bg-white/20 rounded-full appearance-none cursor-pointer"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <span className="text-xs text-white/80 font-mono w-8">{volume}%</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className={`flex items-center space-x-2 text-sm ${
                          isLive ? 'bg-red-500/20' : 'bg-blue-500/20'
                        } px-3 py-1 rounded-full`}>
                          <div className={`w-2 h-2 ${
                            isLive ? 'bg-red-400' : 'bg-blue-400'
                          } rounded-full ${isLive ? 'animate-pulse' : ''}`}></div>
                          <span>{isLive ? 'LIVE' : 'REC'}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFullscreen();
                          }}
                          className="text-white hover:text-green-400 transition-colors p-2 rounded-full hover:bg-white/10"
                        >
                          <Maximize className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Enhanced Schedule and Info Grid */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {/* Schedule */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-purple-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-3 text-purple-600" />
                Horarios de Servicio
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border-l-4 border-purple-500">
                  <div>
                    <h4 className="font-semibold text-gray-800">Servicio Matutino</h4>
                    <p className="text-gray-600 text-sm">Domingos</p>
                  </div>
                  <span className="text-purple-600 font-bold text-lg">10:00 AM</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border-l-4 border-green-500">
                  <div>
                    <h4 className="font-semibold text-gray-800">Servicio Vespertino</h4>
                    <p className="text-gray-600 text-sm">Domingos</p>
                  </div>
                  <span className="text-green-600 font-bold text-lg">6:00 PM</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border-l-4 border-blue-500">
                  <div>
                    <h4 className="font-semibold text-gray-800">Estudio Bíblico</h4>
                    <p className="text-gray-600 text-sm">Miércoles</p>
                  </div>
                  <span className="text-blue-600 font-bold text-lg">7:00 PM</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-br from-purple-600 via-blue-600 to-green-600 rounded-2xl p-8 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Síguenos en Redes</h3>
              <p className="mb-6 text-purple-100 leading-relaxed">
                Mantente conectado con nuestra comunidad y no te pierdas ninguna transmisión o evento especial.
              </p>
              <div className="space-y-4">
                <a
                  href="https://www.facebook.com/LaVinadeArequipa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white/20 hover:bg-white/30 rounded-xl p-4 transition-all duration-300 transform hover:scale-105 border border-white/20 hover:border-white/40"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Facebook className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Facebook</h4>
                      <p className="text-sm text-purple-100">@LaVinadeArequipa</p>
                      <p className="text-xs text-purple-200">Transmisiones en vivo</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Stream Status Info */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-green-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Video className="w-6 h-6 mr-3 text-green-600" />
                Estado de Transmisión
              </h3>
              <div className="space-y-4">
                <div className={`border-l-4 ${
                  isLive ? 'border-red-500 bg-red-50' : 'border-blue-500 bg-blue-50'
                } pl-4 py-3 rounded-r-lg`}>
                  <h4 className="font-semibold text-gray-800">Estado Actual</h4>
                  <p className={`${
                    isLive ? 'text-red-600' : 'text-blue-600'
                  } text-sm font-medium`}>
                    {isLive ? '🔴 Transmitiendo en vivo' : '📹 Fuera del aire'}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {isLive ? 'Únete ahora al servicio' : 'Próximo servicio: Domingo 10:00 AM'}
                  </p>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-4 py-3 bg-purple-50 rounded-r-lg">
                  <h4 className="font-semibold text-gray-800">Calidad de Video</h4>
                  <p className="text-purple-600 text-sm font-medium">HD 1080p</p>
                  <p className="text-gray-500 text-sm">Transmisión de alta calidad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveStream;