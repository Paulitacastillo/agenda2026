import { Card } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Sparkles } from 'lucide-react';

interface MeditatePageProps {
  userData: any;
  setUserData: (data: any) => void;
}

export function MeditatePage({ userData, setUserData }: MeditatePageProps) {
  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Sparkles className="w-12 h-12 text-pink-400" />
          </div>
          <h1 className="text-4xl text-pink-400">
            Medita
          </h1>
        </div>

        <div className="pt-6 space-y-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <p className="text-gray-700 leading-relaxed mb-4">
              La meditación es un puente hacia tu paz interior. Dedica unos minutos cada día para:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>• Sentarte en silencio y respirar profundamente</li>
              <li>• Observar tus pensamientos sin juzgarlos</li>
              <li>• Conectar con tu cuerpo y sensaciones</li>
              <li>• Agradecer por el momento presente</li>
              <li>• Visualizar tu día ideal</li>
            </ul>
          </div>

          <div className="space-y-3">
            <label className="text-gray-600">
              Después de meditar, describe cómo te sientes:
            </label>
            <Textarea
              placeholder="¿Qué sensaciones experimentaste durante la meditación?
¿Qué pensamientos surgieron?
¿Cómo te sientes ahora en comparación con antes de meditar?
¿Qué insights o revelaciones tuviste?

Ejemplo:
'Me siento más tranquilo/a y centrado/a. Durante la meditación noté tensión en mis hombros, pero al respirar profundamente logré relajarme. Me di cuenta de que tengo que soltar el control y confiar más en el proceso...'"
              value={userData.meditationNotes || ''}
              onChange={(e) => setUserData({ ...userData, meditationNotes: e.target.value })}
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
