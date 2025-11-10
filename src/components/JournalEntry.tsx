import { Card } from './ui/card';
import { Textarea } from './ui/textarea';
import { BookOpen } from 'lucide-react';

interface JournalEntryProps {
  value: string;
  onChange: (value: string) => void;
}

export function JournalEntry({ value, onChange }: JournalEntryProps) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-pink-600" />
        <h2>Reflexión del día</h2>
      </div>
      <Textarea
        placeholder="¿Cómo fue tu día? ¿Qué aprendiste? ¿Cómo te sientes?..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[150px] resize-none border-pink-200 focus:border-pink-400"
      />
    </Card>
  );
}
