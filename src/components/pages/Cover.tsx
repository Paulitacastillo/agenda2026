import { Sparkles, Heart, Calendar } from 'lucide-react';
import coverImage from 'figma:asset/cd30ed66b57e5124938703879625c580a0786e87.png';

export function Cover() {
  return (
    <div className="min-h-[600px] flex items-center justify-center p-8 relative">
      {/* Imagen de fondo */}
      <div className="absolute inset-0 z-0">
        <img
          src={coverImage}
          alt="Background"
          className="w-full h-full object-cover opacity-20 blur-sm"
        />
      </div>
      
      {/* Contenido superpuesto */}
      <div className="relative z-10 text-center space-y-8 bg-white/80 backdrop-blur-sm p-12 rounded-3xl shadow-2xl max-w-2xl">
        <div className="flex justify-center gap-4 mb-4">
          <Sparkles className="w-8 h-8 text-pink-400 animate-pulse" />
          <Calendar className="w-8 h-8 text-purple-400" />
          <Heart className="w-8 h-8 text-pink-400 animate-pulse" />
        </div>
        
        <h1 className="text-6xl md:text-7xl bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Agenda 2026
        </h1>
        
        <div className="space-y-2">
          <p className="text-3xl md:text-4xl text-gray-700">
            Manifiesta
          </p>
          <p className="text-3xl md:text-4xl text-gray-700">
            Visualiza
          </p>
          <p className="text-3xl md:text-4xl text-gray-700">
            Sana
          </p>
        </div>

        <div className="pt-8">
          <div className="w-32 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        <p className="text-gray-500 italic pt-4">
          Tu espacio para crecer, reflexionar y manifestar tus sueños
        </p>
      </div>
    </div>
  );
}