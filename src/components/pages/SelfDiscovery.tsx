import { Card } from '../ui/card';
import { Textarea } from '../ui/textarea';

interface SelfDiscoveryProps {
  day: number;
  userData: any;
  setUserData: (data: any) => void;
}

const dayContent = {
  1: {
    title: '¿Quién soy realmente?',
    reflection: 'Más allá de los roles que desempeñas (madre, padre, profesional, amigo/a), ¿quién eres en esencia? Describe tu verdadero yo.',
    prompt: 'Escribe aquí tu reflexión sobre quién eres realmente...'
  },
  2: {
    title: '¿Qué me hace feliz?',
    reflection: 'Identifica las actividades, personas y momentos que te llenan de alegría genuina. No lo que "debería" hacerte feliz, sino lo que realmente te hace sentir vivo/a.',
    prompt: 'Escribe aquí lo que verdaderamente te hace feliz...'
  },
  3: {
    title: '¿Cuáles son mis valores fundamentales?',
    reflection: 'Los valores son la brújula de nuestra vida. Identifica tus 5 valores más importantes (por ejemplo: honestidad, libertad, amor, creatividad, familia, aventura, etc.)',
    prompt: 'Escribe aquí tus valores fundamentales y por qué son importantes para ti...'
  }
};

export function SelfDiscovery({ day, userData, setUserData }: SelfDiscoveryProps) {
  const content = dayContent[day as keyof typeof dayContent];
  const key = `selfDiscovery${day}`;

  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <p className="text-sm text-pink-400">DÍA {day}</p>
          <h1 className="text-4xl text-pink-400">
            Reconexión con tu Poder Interior
          </h1>
          <h2 className="text-2xl text-gray-700">
            {content.title}
          </h2>
        </div>

        <div className="pt-6 space-y-6">
          <div className="bg-pink-50 p-6 rounded-lg">
            <p className="text-gray-700 leading-relaxed">
              {content.reflection}
            </p>
          </div>

          <div className="space-y-3">
            <label className="text-gray-600">Tu respuesta:</label>
            <Textarea
              placeholder={content.prompt}
              value={userData[key] || ''}
              onChange={(e) => setUserData({ ...userData, [key]: e.target.value })}
              className="min-h-[300px] resize-none border-pink-200 focus:border-pink-400"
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
