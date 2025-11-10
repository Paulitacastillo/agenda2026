import { Card } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Heart } from 'lucide-react';

interface GratitudePageProps {
  userData: any;
  setUserData: (data: any) => void;
}

export function GratitudePage({ userData, setUserData }: GratitudePageProps) {
  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Heart className="w-12 h-12 text-pink-400 fill-pink-200" />
          </div>
          <h1 className="text-4xl text-pink-400">
            Gratitud
          </h1>
          <p className="text-gray-600 italic">
            Ahora escribe porque estás agradecida.
          </p>
        </div>

        <div className="pt-6">
          <Textarea
            placeholder="Estoy agradecido/a por...

• Mi familia y amigos que me apoyan
• Mi salud y bienestar
• Las oportunidades que se presentan cada día
• Los aprendizajes de cada experiencia
• La belleza que me rodea
• Mi hogar y mis comodidades
• Las pequeñas alegrías de cada día
..."
            value={userData.gratitudeText || ''}
            onChange={(e) => setUserData({ ...userData, gratitudeText: e.target.value })}
            className="min-h-[450px] resize-none border-pink-200 focus:border-pink-400"
          />
        </div>

        <div className="pt-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
