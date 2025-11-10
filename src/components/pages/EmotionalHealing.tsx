import { Card } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Heart, ScrollText } from 'lucide-react';

interface EmotionalHealingProps {
  page: number;
  userData: any;
  setUserData: (data: any) => void;
}

export function EmotionalHealing({ page, userData, setUserData }: EmotionalHealingProps) {
  if (page === 1) {
    return (
      <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
        <div className="space-y-6">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Heart className="w-12 h-12 text-pink-400" />
            </div>
            <h1 className="text-4xl text-pink-400">
              Sanación Emocional
            </h1>
            <h2 className="text-2xl text-purple-500">
              Liberando Bloqueos
            </h2>
            <p className="text-sm text-gray-500">Día 2</p>
          </div>

          <div className="pt-6 space-y-6">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg text-purple-600 mb-3">
                Ejercicio de liberación:
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Escribe una carta para despedirte de una emoción o situación negativa. Luego, si lo deseas, 
                rómpela o quémala como símbolo de liberación.
              </p>
              <p className="text-gray-600 italic text-sm">
                Por ejemplo: "Querido miedo al rechazo, hoy te dejo ir. Reconozco que me has protegido, 
                pero ya no te necesito. Elijo confiar en mí y en el proceso de la vida..."
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-gray-600">Tu carta de liberación:</label>
              <Textarea
                placeholder="Escribe tu carta de liberación aquí..."
                value={userData.liberationLetter || ''}
                onChange={(e) => setUserData({ ...userData, liberationLetter: e.target.value })}
                className="min-h-[350px] resize-none border-pink-200 focus:border-pink-400"
              />
            </div>
          </div>

          <div className="pt-4 text-center">
            <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <ScrollText className="w-12 h-12 text-pink-400" />
          </div>
          <h1 className="text-4xl text-pink-400">
            Sanación Emocional
          </h1>
          <h2 className="text-2xl text-purple-500">
            Diario de Gratitud Emocional
          </h2>
        </div>

        <div className="pt-6 space-y-6">
          <div className="bg-pink-50 p-6 rounded-lg">
            <p className="text-gray-700 leading-relaxed mb-4">
              Escribe sobre tus emociones con honestidad. La sanación comienza cuando reconocemos y aceptamos 
              lo que sentimos.
            </p>
            <p className="text-gray-600 italic">
              Reflexiona sobre:
            </p>
            <ul className="text-gray-600 mt-2 space-y-1">
              <li>• ¿Qué emociones he estado sintiendo últimamente?</li>
              <li>• ¿Qué situaciones las desencadenaron?</li>
              <li>• ¿Qué puedo aprender de estas emociones?</li>
              <li>• ¿Cómo puedo honrarlas y soltarlas con amor?</li>
            </ul>
          </div>

          <div className="space-y-3">
            <label className="text-gray-600">Tu diario emocional:</label>
            <Textarea
              placeholder="Escribe aquí tus reflexiones sobre tus emociones..."
              value={userData.emotionalDiary || ''}
              onChange={(e) => setUserData({ ...userData, emotionalDiary: e.target.value })}
              className="min-h-[350px] resize-none border-pink-200 focus:border-pink-400"
            />
          </div>
        </div>

        <div className="pt-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
