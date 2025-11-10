import { Card } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';

export function MotivationalText() {
  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <ScrollArea className="h-[600px] pr-4">
        <div className="space-y-6">
          <h1 className="text-4xl text-center text-pink-400 mb-8">
            Reconecta con tu Poder Interior
          </h1>
          
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              En un mundo lleno de retos y posibilidades, es fundamental reconectar con nuestro poder interior. 
              Esta agenda ha sido creada para acompañarte en un viaje de autodescubrimiento, sanación y manifestación 
              consciente de tus sueños.
            </p>
            
            <p>
              Durante el próximo año, tendrás la oportunidad de explorar tu esencia más profunda, liberarte de bloqueos 
              emocionales y crear la vida que realmente deseas. No se trata solo de planificar tu tiempo, sino de 
              transformar tu realidad desde adentro.
            </p>
            
            <p>
              Cada página de esta agenda es una invitación a mirarte con amor, a agradecer lo que tienes y a visualizar 
              lo que quieres atraer. A través de ejercicios de reflexión, gratitud y manifestación, aprenderás a:
            </p>
            
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>Reconocer y honrar tus emociones</li>
              <li>Sanar heridas del pasado</li>
              <li>Establecer metas claras y alcanzables</li>
              <li>Practicar la gratitud diaria</li>
              <li>Manifestar tus deseos con intención</li>
              <li>Meditar y conectar con tu ser interior</li>
            </ul>
            
            <p>
              Recuerda que tú eres el creador de tu realidad. Cada pensamiento, cada palabra y cada acción son semillas 
              que plantas en el jardín de tu vida. Esta agenda es tu herramienta para cultivar conscientemente ese jardín.
            </p>
            
            <p>
              Permítete ser vulnerable, honesto y compasivo contigo mismo. No hay respuestas correctas o incorrectas, 
              solo tu verdad en este momento. Y esa verdad puede evolucionar, cambiar y transformarse.
            </p>
            
            <p className="text-pink-500 italic pt-4">
              Bienvenido a este viaje de transformación. Que este año sea tu mejor versión.
            </p>
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
}
