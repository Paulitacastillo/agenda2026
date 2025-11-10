import { Card } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';
import { BookOpen } from 'lucide-react';

export function ReadingPage() {
  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <ScrollArea className="h-[600px] pr-4">
        <div className="space-y-6">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <BookOpen className="w-12 h-12 text-pink-400" />
            </div>
            <h1 className="text-4xl text-pink-400">
              Lectura
            </h1>
            <p className="text-gray-600">Louise L. Hay</p>
          </div>

          <div className="pt-6 space-y-6 text-gray-700 leading-relaxed">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
              <h2 className="text-2xl text-purple-500 mb-4">
                El Poder del Pensamiento
              </h2>
              
              <p className="mb-4">
                "Los pensamientos que eliges pensar crean las experiencias que tienes. Si quieres cambiar tu vida, 
                debes cambiar tu forma de pensar. Cada pensamiento que piensas está creando tu futuro."
              </p>

              <p className="mb-4">
                "Tus creencias limitantes son solo pensamientos que has pensado muchas veces. No son la verdad 
                de quién eres. Puedes elegir nuevos pensamientos en cualquier momento."
              </p>

              <p className="mb-4">
                "Cuando te amas a ti mismo, cuando te apruebas a ti mismo, cuando te aceptas totalmente tal 
                como eres en este momento, entonces todo en tu vida funciona. Es como si pequeños milagros 
                estuvieran en cada esquina."
              </p>

              <p className="mb-4">
                "El perdón es la llave que abre la puerta del resentimiento y las esposas del odio. Es un poder 
                que rompe las cadenas de la amargura y los grilletes del egoísmo."
              </p>

              <p className="mb-4">
                "Tu punto de poder está siempre en el momento presente. No importa cuánto tiempo has tenido 
                un patrón negativo. El momento de cambio es ahora, en este mismo instante."
              </p>

              <p className="mb-4 italic text-purple-600">
                "Merezco lo mejor y acepto lo mejor ahora. Me amo y me apruebo. Creo un futuro maravilloso."
              </p>

              <h3 className="text-xl text-purple-500 mt-6 mb-3">
                Afirmaciones Diarias de Louise Hay:
              </h3>

              <ul className="space-y-2 pl-4">
                <li>• "Estoy dispuesto/a a cambiar."</li>
                <li>• "Libero el pasado con amor y decido crear un nuevo futuro."</li>
                <li>• "Me amo y me acepto exactamente como soy."</li>
                <li>• "La vida me ama y yo estoy a salvo."</li>
                <li>• "Merezco todo lo bueno."</li>
                <li>• "Perdono a todos y me libero."</li>
                <li>• "Confío en el proceso de la vida."</li>
                <li>• "Solo pensamientos de amor fluyen de mí."</li>
              </ul>

              <p className="mt-6">
                "Recuerda: cada día es una nueva oportunidad. Cada mañana al despertar, di: 
                'Este es un nuevo día. Nunca antes he visto este día. Estoy abierto/a y receptivo/a 
                a toda la bondad y abundancia que viene hacia mí ahora.'"
              </p>
            </div>
          </div>

          <div className="pt-4 text-center">
            <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
}
