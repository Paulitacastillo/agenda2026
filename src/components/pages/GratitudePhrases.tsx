import { Card } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';
import { Heart } from 'lucide-react';

const gratitudePhrases = [
  "La gratitud convierte lo que tenemos en suficiente.",
  "Agradece cada día, incluso por las pequeñas cosas.",
  "La gratitud es la llave que abre la puerta de la abundancia.",
  "Cuando agradeces, el universo te da más razones para agradecer.",
  "La gratitud transforma los días comunes en momentos especiales.",
  "Sé agradecido por lo que tienes y atraerás más bendiciones.",
  "La gratitud es la memoria del corazón.",
  "Agradecer es reconocer la belleza en tu vida.",
  "La gratitud eleva tu vibración y atrae más amor.",
  "Cada día tiene algo por lo que estar agradecido.",
  "La gratitud es el antídoto perfecto contra la negatividad.",
  "Cuando cambias tu enfoque hacia la gratitud, todo cambia.",
  "Agradecer es celebrar la vida en cada momento.",
  "La gratitud multiplica lo bueno que ya existe en tu vida.",
  "Un corazón agradecido es un imán de milagros.",
  "La gratitud no es solo un sentimiento, es una forma de vivir.",
  "Agradece el pasado, disfruta el presente, confía en el futuro.",
  "La gratitud es la música del alma.",
  "Cada respiración es un regalo, cada día una oportunidad.",
  "La gratitud te conecta con la abundancia del universo."
];

export function GratitudePhrases() {
  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <ScrollArea className="h-[600px] pr-4">
        <div className="space-y-6">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Heart className="w-12 h-12 text-pink-400 fill-pink-200" />
            </div>
            <h1 className="text-4xl text-pink-400">
              Frases de Gratitud
            </h1>
            <p className="text-gray-600">
              Reflexiones para cultivar un corazón agradecido
            </p>
          </div>

          <div className="pt-6 space-y-4">
            {gratitudePhrases.map((phrase, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-lg border-l-4 border-pink-300"
              >
                <p className="text-gray-700 leading-relaxed italic">
                  "{phrase}"
                </p>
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
