import { Card } from './ui/card';
import { Calendar as CalendarComponent } from './ui/calendar';
import { CalendarDays } from 'lucide-react';

interface CalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export function Calendar({ selectedDate, onDateSelect }: CalendarProps) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <CalendarDays className="w-5 h-5 text-purple-600" />
        <h2>Calendario</h2>
      </div>
      <CalendarComponent
        mode="single"
        selected={selectedDate}
        onSelect={(date) => date && onDateSelect(date)}
        className="rounded-md"
      />
    </Card>
  );
}
