import { Card } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';

interface ManifestationMethodsProps {
  page: number;
}

const page1Methods = [
  {
    title: '1. Visualización Creativa',
    description: 'Cierra los ojos e imagina con todos tus sentidos lo que deseas manifestar. Siéntelo como si ya fuera real.',
    example: 'Ejemplo: Si deseas un nuevo trabajo, visualízate en la oficina, sintiendo la satisfacción, escuchando las conversaciones, oliendo el café de la mañana.'
  },
  {
    title: '2. Escritura de Intenciones',
    description: 'Escribe tus deseos en tiempo presente, como si ya los hubieras logrado. Sé específico y emocional.',
    example: 'Ejemplo: "Estoy agradecido/a por mi nuevo trabajo que me llena de propósito y abundancia económica."'
  },
  {
    title: '3. Método 55x5',
    description: 'Escribe tu afirmación o deseo 55 veces durante 5 días consecutivos.',
    example: 'Ejemplo: "Atraigo abundancia y prosperidad en todas las áreas de mi vida" - escrito 55 veces cada día.'
  }
];

const page2Methods = [
  {
    title: '4. Visual Boards (Tableros de Visión)',
    description: 'Crea un collage con imágenes que representen tus deseos. Colócalo donde puedas verlo diariamente.',
    example: 'Ejemplo: Recorta imágenes de revistas o imprime fotos que representen tu casa ideal, viajes, relaciones, etc.'
  },
  {
    title: '5. Ley del Mínimo Esfuerzo',
    description: 'Confía en que el universo trabajará a tu favor. Toma acción inspirada sin forzar ni resistir.',
    example: 'Ejemplo: En lugar de obsesionarte, da pasos pequeños con alegría y suelta el control del "cómo" y "cuándo".'
  },
  {
    title: '6. Gratitud Anticipada',
    description: 'Agradece por lo que deseas como si ya lo tuvieras. La gratitud es la frecuencia más alta de manifestación.',
    example: 'Ejemplo: "Gracias por mi salud perfecta, gracias por el amor que me rodea, gracias por la abundancia que fluye hacia mí."'
  },
  {
    title: '7. Afirmaciones Diarias',
    description: 'Repite afirmaciones positivas cada día, especialmente al despertar y antes de dormir.',
    example: 'Ejemplo: "Soy digno/a de todo lo bueno que llega a mi vida. El universo conspira a mi favor."'
  }
];

export function ManifestationMethods({ page }: ManifestationMethodsProps) {
  const methods = page === 1 ? page1Methods : page2Methods;

  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <ScrollArea className="h-[600px] pr-4">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-4xl text-pink-400 mb-2">
              Métodos de Manifestación
            </h1>
            <p className="text-gray-600">Página {page} de 2</p>
          </div>

          <div className="space-y-6">
            {methods.map((method, index) => (
              <div key={index} className="space-y-3">
                <h3 className="text-xl text-purple-500">
                  {method.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {method.description}
                </p>
                <div className="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-300">
                  <p className="text-sm text-gray-600 italic">
                    {method.example}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 text-center">
            <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
}
