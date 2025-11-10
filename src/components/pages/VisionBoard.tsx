import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface VisionBoardProps {
  userData: any;
  setUserData: (data: any) => void;
}

export function VisionBoard({ userData, setUserData }: VisionBoardProps) {
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData({ ...userData, visionBoardImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <ImageIcon className="w-12 h-12 text-pink-400" />
          </div>
          <h1 className="text-4xl text-pink-400">
            Tablero de Visión Anual
          </h1>
          <p className="text-gray-600">
            Sube una imagen que represente tus sueños y metas para 2026
          </p>
        </div>

        <div className="pt-6">
          <div className="bg-purple-50 p-6 rounded-lg mb-6">
            <p className="text-gray-700 leading-relaxed">
              Un tablero de visión es una representación visual de tus metas y sueños. Puede ser un collage 
              de imágenes que representen lo que deseas manifestar: tu hogar ideal, viajes, relaciones, 
              logros profesionales, etc.
            </p>
          </div>

          <div className="border-2 border-dashed border-pink-300 rounded-lg p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
            {userData.visionBoardImage ? (
              <div className="space-y-4 w-full">
                <ImageWithFallback
                  src={userData.visionBoardImage}
                  alt="Vision Board"
                  className="max-h-[350px] mx-auto rounded-lg object-contain"
                />
                <Button
                  onClick={() => setUserData({ ...userData, visionBoardImage: null })}
                  variant="outline"
                  className="border-pink-300 hover:bg-pink-50"
                >
                  Cambiar imagen
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="w-16 h-16 text-pink-300 mx-auto" />
                <p className="text-gray-500">Sube tu tablero de visión</p>
                <label htmlFor="vision-upload">
                  <Button
                    type="button"
                    className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
                    onClick={() => document.getElementById('vision-upload')?.click()}
                  >
                    Seleccionar imagen
                  </Button>
                </label>
                <input
                  id="vision-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            )}
          </div>
        </div>

        <div className="pt-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
