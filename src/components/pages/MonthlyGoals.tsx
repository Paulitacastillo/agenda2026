import { Card } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { Calendar } from 'lucide-react';

interface MonthlyGoalsProps {
  userData: any;
  setUserData: (data: any) => void;
}

const months = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export function MonthlyGoals({ userData, setUserData }: MonthlyGoalsProps) {
  const handleMonthGoalChange = (month: number, value: string) => {
    setUserData({
      ...userData,
      monthlyGoals: {
        ...userData.monthlyGoals,
        [month]: value
      }
    });
  };

  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Calendar className="w-12 h-12 text-pink-400" />
          </div>
          <h1 className="text-4xl text-pink-400">
            Metas del Mes
          </h1>
          <p className="text-gray-600">
            Define tus objetivos para cada mes del año
          </p>
        </div>

        <Tabs defaultValue="0" className="pt-6">
          <ScrollArea className="w-full">
            <TabsList className="grid grid-cols-6 lg:grid-cols-12 w-full bg-pink-50">
              {months.map((month, index) => (
                <TabsTrigger
                  key={index}
                  value={index.toString()}
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
                >
                  {month.substring(0, 3)}
                </TabsTrigger>
              ))}
            </TabsList>
          </ScrollArea>

          {months.map((month, index) => (
            <TabsContent key={index} value={index.toString()} className="space-y-4 mt-6">
              <h3 className="text-2xl text-purple-500 text-center">{month} 2026</h3>
              <Textarea
                placeholder={`Metas para ${month}:
• Personal: 
• Profesional: 
• Salud: 
• Relaciones: 
• Finanzas: 
• Desarrollo: `}
                value={userData.monthlyGoals[index] || ''}
                onChange={(e) => handleMonthGoalChange(index, e.target.value)}
                className="min-h-[300px] resize-none border-pink-200 focus:border-pink-400"
              />
            </TabsContent>
          ))}
        </Tabs>

        <div className="pt-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
