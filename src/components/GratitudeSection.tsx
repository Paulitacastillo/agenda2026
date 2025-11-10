import { Card } from './ui/card';
import { Input } from './ui/input';
import { Heart } from 'lucide-react';

interface GratitudeSectionProps {
  gratitudes: string[];
  onChange: (gratitudes: string[]) => void;
}

export function GratitudeSection({ gratitudes, onChange }: GratitudeSectionProps) {
  const handleGratitudeChange = (index: number, value: string) => {
    const newGratitudes = [...gratitudes];
    newGratitudes[index] = value;
    onChange(newGratitudes);
  };

  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="w-5 h-5 text-orange-600" />
        <h2>Gratitud</h2>
      </div>
      <p className="text-gray-600 mb-4">
        ¿Por qué tres cosas estás agradecido hoy?
      </p>
      <div className="space-y-3">
        {gratitudes.map((gratitude, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className="text-orange-500 flex-shrink-0">{index + 1}.</span>
            <Input
              placeholder="Escribe algo por lo que estás agradecido..."
              value={gratitude}
              onChange={(e) => handleGratitudeChange(index, e.target.value)}
              className="border-orange-200 focus:border-orange-400"
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
