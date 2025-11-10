import { Card } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Target } from 'lucide-react';

interface AnnualGoalsProps {
  userData: any;
  setUserData: (data: any) => void;
}

export function AnnualGoals({ userData, setUserData }: AnnualGoalsProps) {
  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Target className="w-12 h-12 text-pink-400" />
          </div>
          <h1 className="text-4xl text-pink-400">
            Mis Metas Anuales 2026
          </h1>
          <p className="text-gray-600">
            Define tus principales objetivos para este año
          </p>
        </div>

        <div className="pt-6 space-y-4">
          <div className="bg-purple-50 p-6 rounded-lg">
            <p className="text-gray-700 leading-relaxed">
              Escribe tus metas más importantes para el 2026. Sé específico/a y asegúrate de que estén alineadas 
              con tus valores. Piensa en diferentes áreas: salud, relaciones, carrera, finanzas, desarrollo personal, etc.
            </p>
          </div>

          <Textarea
            placeholder="Ejemplo:
• Salud: Meditar 10 minutos diarios y hacer ejercicio 3 veces por semana
• Carrera: Conseguir un ascenso o iniciar mi propio negocio
• Relaciones: Dedicar tiempo de calidad a mi familia cada semana
• Finanzas: Ahorrar el 20% de mis ingresos mensuales
• Personal: Leer 24 libros durante el año (2 por mes)"
            value={userData.annualGoals || ''}
            onChange={(e) => setUserData({ ...userData, annualGoals: e.target.value })}
            className="min-h-[400px] resize-none border-pink-200 focus:border-pink-400"
          />
        </div>

        <div className="pt-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
