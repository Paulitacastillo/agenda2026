import { useEffect, useState } from 'react';
import { Card } from './ui/card';
import { Sparkles } from 'lucide-react';

const quotes = [
  "Cada día es una nueva oportunidad para crecer y ser mejor.",
  "La gratitud transforma lo que tenemos en suficiente.",
  "Pequeños pasos cada día conducen a grandes cambios.",
  "Tu única limitación es la que te pones a ti mismo.",
  "La felicidad no es una meta, es un estilo de vida.",
  "Hoy es el día perfecto para comenzar algo nuevo.",
  "Cree en ti mismo y todo será posible.",
  "La vida es 10% lo que nos pasa y 90% cómo reaccionamos.",
  "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
  "No cuentes los días, haz que los días cuenten."
];

export function MotivationalQuote() {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    // Select a quote based on the day of the year for consistency
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    setQuote(quotes[dayOfYear % quotes.length]);
  }, []);

  return (
    <Card className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg">
      <div className="flex items-start gap-3">
        <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
        <div>
          <h2 className="mb-2 text-white">Frase del día</h2>
          <p className="text-lg italic">{quote}</p>
        </div>
      </div>
    </Card>
  );
}
