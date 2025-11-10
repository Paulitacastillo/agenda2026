import { useState } from 'react';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface WeeklySpaceProps {
  userData: any;
  setUserData: (data: any) => void;
}

export function WeeklySpace({ userData, setUserData }: WeeklySpaceProps) {
  const [currentWeek, setCurrentWeek] = useState(1);

  const weekData = userData.weeklyData?.[currentWeek] || {
    focus: '',
    monthPhrase: '',
    week1Proud: '',
    week1Challenge: '',
    week1Learned: '',
    week2Proud: '',
    week2Challenge: '',
    week2Learned: '',
    week3Proud: '',
    week3Challenge: '',
    week3Learned: '',
    week4Proud: '',
    week4Challenge: '',
    week4Learned: ''
  };

  const handleChange = (field: string, value: string) => {
    setUserData({
      ...userData,
      weeklyData: {
        ...userData.weeklyData,
        [currentWeek]: {
          ...weekData,
          [field]: value
        }
      }
    });
  };

  return (
    <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl text-pink-400">
            Espacio Semanal
          </h1>
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))}
              disabled={currentWeek === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <p className="text-gray-600 min-w-[120px] text-center">
              Semana {currentWeek}
            </p>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentWeek(currentWeek + 1)}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="pt-6 space-y-6">
          {/* Enfoque semanal */}
          <div className="space-y-3">
            <label className="text-gray-700">Enfoque semanal:</label>
            <Input
              placeholder="¿En qué te vas a enfocar esta semana?"
              value={weekData.focus}
              onChange={(e) => handleChange('focus', e.target.value)}
              className="border-pink-200 focus:border-pink-400"
            />
          </div>

          {/* Frase del mes */}
          <div className="space-y-3">
            <label className="text-gray-700">Frase del mes:</label>
            <Input
              placeholder="Tu frase inspiradora del mes..."
              value={weekData.monthPhrase}
              onChange={(e) => handleChange('monthPhrase', e.target.value)}
              className="border-pink-200 focus:border-pink-400"
            />
          </div>

          {/* Semanas 1-4 */}
          {[1, 2, 3, 4].map((week) => (
            <div key={week} className="bg-pink-50 p-6 rounded-lg space-y-4">
              <h3 className="text-lg text-purple-500">Semana {week}</h3>
              
              <div className="space-y-3">
                <label className="text-sm text-gray-600">Estoy orgullosa de...</label>
                <Textarea
                  placeholder="¿De qué estás orgulloso/a esta semana?"
                  value={weekData[`week${week}Proud`]}
                  onChange={(e) => handleChange(`week${week}Proud`, e.target.value)}
                  className="min-h-[80px] resize-none border-pink-200 focus:border-pink-400 bg-white"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm text-gray-600">Mi reto fue...</label>
                <Textarea
                  placeholder="¿Cuál fue tu principal reto?"
                  value={weekData[`week${week}Challenge`]}
                  onChange={(e) => handleChange(`week${week}Challenge`, e.target.value)}
                  className="min-h-[80px] resize-none border-pink-200 focus:border-pink-400 bg-white"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm text-gray-600">Y aprendí...</label>
                <Textarea
                  placeholder="¿Qué aprendiste de esta experiencia?"
                  value={weekData[`week${week}Learned`]}
                  onChange={(e) => handleChange(`week${week}Learned`, e.target.value)}
                  className="min-h-[80px] resize-none border-pink-200 focus:border-pink-400 bg-white"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
