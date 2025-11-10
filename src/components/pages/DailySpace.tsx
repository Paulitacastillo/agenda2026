import { useState } from 'react';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Upload, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface DailySpaceProps {
  userData: any;
  setUserData: (data: any) => void;
}

const dailyQuotes = [
  "Hoy elijo la paz en cada momento.",
  "Merezco todo lo bueno que llega a mi vida.",
  "Cada día es una nueva oportunidad para brillar.",
  "Mi vida está llena de posibilidades infinitas.",
  "Confío en el proceso de la vida.",
  "Soy digno/a de amor y abundancia.",
  "Hoy atraigo bendiciones a mi vida.",
  "Mi energía crea mi realidad.",
  "Elijo pensamientos que me eleven.",
  "Soy el creador de mi destino.",
  "El universo conspira a mi favor.",
  "Hoy es un regalo, por eso se llama presente.",
  "Mi corazón está lleno de gratitud.",
  "Cada paso que doy me acerca a mis sueños.",
  "Soy amor, soy luz, soy paz.",
  "Hoy me permito ser feliz.",
  "Mi vida es un reflejo de mis pensamientos.",
  "Atraigo milagros todos los días.",
  "Soy suficiente tal como soy.",
  "La vida me ama y yo amo la vida."
];

export function DailySpace({ userData, setUserData }: DailySpaceProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  const dateKey = format(selectedDate, 'yyyy-MM-dd');
  const dayOfYear = Math.floor((selectedDate.getTime() - new Date(selectedDate.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  const dailyQuote = dailyQuotes[dayOfYear % dailyQuotes.length];

  const dayData = userData.dailyData?.[dateKey] || {
    intention: '',
    reflection: '',
    gratitude1: '',
    gratitude2: '',
    gratitude3: '',
    gratitude4: '',
    photo: null
  };

  const handleChange = (field: string, value: string) => {
    setUserData({
      ...userData,
      dailyData: {
        ...userData.dailyData,
        [dateKey]: {
          ...dayData,
          [field]: value
        }
      }
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('photo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl text-pink-400">
            Espacio Diario
          </h1>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="border-pink-200 hover:bg-pink-50"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(selectedDate, "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
              />
            </PopoverContent>
          </Popover>

          <p className="text-sm text-gray-500">DÍA: {format(selectedDate, 'd')}</p>
        </div>

        <div className="pt-6 space-y-6">
          {/* Intención del día */}
          <div className="space-y-3">
            <label className="text-gray-700">INTENCIÓN DEL DÍA: HOY ME ENFOCO EN...</label>
            <div className="space-y-2">
              <Input
                placeholder="Escribe tu intención principal..."
                value={dayData.intention}
                onChange={(e) => handleChange('intention', e.target.value)}
                className="border-pink-200 focus:border-pink-400"
              />
              <Input
                placeholder="Segunda intención..."
                className="border-pink-200 focus:border-pink-400 bg-pink-50"
                disabled
              />
              <Input
                placeholder="Tercera intención..."
                className="border-pink-200 focus:border-pink-400 bg-pink-50"
                disabled
              />
            </div>
          </div>

          {/* Reflexión */}
          <div className="space-y-3">
            <label className="text-gray-700">REFLEXIÓN:</label>
            <Textarea
              placeholder="Lo que aprendí hoy fue..."
              value={dayData.reflection}
              onChange={(e) => handleChange('reflection', e.target.value)}
              className="min-h-[120px] resize-none border-pink-200 focus:border-pink-400"
            />
          </div>

          {/* Gratitud */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="text-gray-700">GRATITUD: HOY AGRADEZCO POR...</label>
              <div className="space-y-2">
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-pink-200 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-pink-600">{num}</span>
                    </div>
                    <Input
                      placeholder={`Gratitud ${num}...`}
                      value={dayData[`gratitude${num}`]}
                      onChange={(e) => handleChange(`gratitude${num}`, e.target.value)}
                      className="border-pink-200 focus:border-pink-400"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Frase del día */}
            <div className="space-y-3">
              <label className="text-gray-700">FRASE DEL DÍA</label>
              <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-6 rounded-lg h-[180px] flex items-center justify-center">
                <p className="text-center text-gray-700 italic leading-relaxed">
                  "{dailyQuote}"
                </p>
              </div>
            </div>
          </div>

          {/* Foto del día */}
          <div className="space-y-3">
            <label className="text-gray-700">Foto del día</label>
            <div className="border-2 border-dashed border-pink-300 rounded-lg p-6 text-center min-h-[200px] flex flex-col items-center justify-center">
              {dayData.photo ? (
                <div className="space-y-4 w-full">
                  <ImageWithFallback
                    src={dayData.photo}
                    alt="Foto del día"
                    className="max-h-[180px] mx-auto rounded-lg object-contain"
                  />
                  <Button
                    onClick={() => handleChange('photo', '')}
                    variant="outline"
                    size="sm"
                    className="border-pink-300 hover:bg-pink-50"
                  >
                    Cambiar foto
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="w-12 h-12 text-pink-300 mx-auto" />
                  <p className="text-gray-500 text-sm">Sube una foto que capture este día especial</p>
                  <label htmlFor="daily-photo-upload">
                    <Button
                      type="button"
                      size="sm"
                      className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
                      onClick={() => document.getElementById('daily-photo-upload')?.click()}
                    >
                      Seleccionar foto
                    </Button>
                  </label>
                  <input
                    id="daily-photo-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
