import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MonthlyVisionBoardProps {
  userData: any;
  setUserData: (data: any) => void;
}

const months = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export function MonthlyVisionBoard({ userData, setUserData }: MonthlyVisionBoardProps) {
  const handleImageUpload = (month: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData({
          ...userData,
          monthlyVisionBoards: {
            ...userData.monthlyVisionBoards,
            [month]: reader.result as string
          }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (month: number) => {
    setUserData({
      ...userData,
      monthlyVisionBoards: {
        ...userData.monthlyVisionBoards,
        [month]: null
      }
    });
  };

  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <ImageIcon className="w-12 h-12 text-pink-400" />
          </div>
          <h1 className="text-4xl text-pink-400">
            Tablero de Visión Mensual
          </h1>
          <p className="text-gray-600">
            Sube una imagen que represente tu enfoque para cada mes
          </p>
        </div>

        <Tabs defaultValue="0" className="pt-6">
          <ScrollArea className="w-full">
            <TabsList className="grid grid-cols-6 lg:grid-cols-12 w-full bg-pink-50">
              {months.map((month, index) => (
                <TabsTrigger
                  key={index}
                  value={index.toString()}
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
                >
                  {month.substring(0, 3)}
                </TabsTrigger>
              ))}
            </TabsList>
          </ScrollArea>

          {months.map((month, index) => (
            <TabsContent key={index} value={index.toString()} className="space-y-4 mt-6">
              <h3 className="text-2xl text-purple-500 text-center mb-4">{month} 2026</h3>
              
              <div className="border-2 border-dashed border-pink-300 rounded-lg p-8 text-center min-h-[350px] flex flex-col items-center justify-center">
                {userData.monthlyVisionBoards[index] ? (
                  <div className="space-y-4 w-full">
                    <ImageWithFallback
                      src={userData.monthlyVisionBoards[index]}
                      alt={`Vision Board ${month}`}
                      className="max-h-[300px] mx-auto rounded-lg object-contain"
                    />
                    <Button
                      onClick={() => removeImage(index)}
                      variant="outline"
                      className="border-pink-300 hover:bg-pink-50"
                    >
                      Cambiar imagen
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="w-16 h-16 text-pink-300 mx-auto" />
                    <p className="text-gray-500">Sube tu tablero de visión para {month}</p>
                    <label htmlFor={`vision-upload-${index}`}>
                      <Button
                        type="button"
                        className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
                        onClick={() => document.getElementById(`vision-upload-${index}`)?.click()}
                      >
                        Seleccionar imagen
                      </Button>
                    </label>
                    <input
                      id={`vision-upload-${index}`}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(index, e)}
                      className="hidden"
                    />
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="pt-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
