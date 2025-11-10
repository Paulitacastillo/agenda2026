import { useState } from 'react';
import { Cover } from './components/pages/Cover';
import { WelcomePage } from './components/pages/WelcomePage';
import { MotivationalText } from './components/pages/MotivationalText';
import { SelfDiscovery } from './components/pages/SelfDiscovery';
import { ManifestationMethods } from './components/pages/ManifestationMethods';
import { AnnualGoals } from './components/pages/AnnualGoals';
import { VisionBoard } from './components/pages/VisionBoard';
import { GratitudePhrases } from './components/pages/GratitudePhrases';
import { GratitudePage } from './components/pages/GratitudePage';
import { MeditatePage } from './components/pages/MeditatePage';
import { EmotionalHealing } from './components/pages/EmotionalHealing';
import { ReadingPage } from './components/pages/ReadingPage';
import { MonthlyGoals } from './components/pages/MonthlyGoals';
import { MonthlyVisionBoard } from './components/pages/MonthlyVisionBoard';
import { WeeklySpace } from './components/pages/WeeklySpace';
import { DailySpace } from './components/pages/DailySpace';
import { Navigation } from './components/Navigation';
import { ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import { Button } from './components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './components/ui/sheet';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [userData, setUserData] = useState({
    userName: '',
    annualGoals: '',
    visionBoardImage: null as string | null,
    gratitudeText: '',
    meditationNotes: '',
    liberationLetter: '',
    emotionalDiary: '',
    monthlyGoals: {} as Record<number, string>,
    monthlyVisionBoards: {} as Record<number, string | null>,
    weeklyData: {} as Record<number, any>,
    dailyData: {} as Record<string, any>
  });

  const pages = [
    { title: 'Portada', component: Cover },
    { title: 'Bienvenida', component: WelcomePage },
    { title: 'Texto Motivador', component: MotivationalText },
    { title: 'Día 1 - Autoconocimiento', component: SelfDiscovery, props: { day: 1 } },
    { title: 'Día 2 - Autoconocimiento', component: SelfDiscovery, props: { day: 2 } },
    { title: 'Día 3 - Autoconocimiento', component: SelfDiscovery, props: { day: 3 } },
    { title: 'Métodos de Manifestación (1)', component: ManifestationMethods, props: { page: 1 } },
    { title: 'Métodos de Manifestación (2)', component: ManifestationMethods, props: { page: 2 } },
    { title: 'Mis Metas Anuales', component: AnnualGoals },
    { title: 'Tablero de Visión Anual', component: VisionBoard },
    { title: 'Frases de Gratitud', component: GratitudePhrases },
    { title: 'Gratitud', component: GratitudePage },
    { title: 'Medita', component: MeditatePage },
    { title: 'Sanación Emocional (1)', component: EmotionalHealing, props: { page: 1 } },
    { title: 'Sanación Emocional (2)', component: EmotionalHealing, props: { page: 2 } },
    { title: 'Lectura', component: ReadingPage },
    { title: 'Metas del Mes', component: MonthlyGoals },
    { title: 'Tablero de Visión Mensual', component: MonthlyVisionBoard },
    { title: 'Espacio Semanal', component: WeeklySpace },
    { title: 'Espacio Diario', component: DailySpace }
  ];

  const CurrentComponent = pages[currentPage].component;
  const currentProps = pages[currentPage].props || {};

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50">
      {/* Mobile Menu */}
      <div className="fixed top-4 left-4 z-50 lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="bg-white/80 backdrop-blur-sm">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] overflow-y-auto">
            <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
            <SheetDescription className="sr-only">
              Navega entre las diferentes páginas de la agenda
            </SheetDescription>
            <Navigation 
              pages={pages} 
              currentPage={currentPage} 
              onPageChange={setCurrentPage}
            />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 h-screen w-64 bg-white/80 backdrop-blur-sm shadow-lg overflow-y-auto">
        <Navigation 
          pages={pages} 
          currentPage={currentPage} 
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4 md:p-8">
          <div className="w-full max-w-4xl">
            <CurrentComponent 
              userData={userData}
              setUserData={setUserData}
              {...currentProps}
            />
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="sticky bottom-0 bg-white/80 backdrop-blur-sm border-t border-pink-200 p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button
              onClick={prevPage}
              disabled={currentPage === 0}
              variant="outline"
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </Button>
            
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Página {currentPage + 1} de {pages.length}
              </p>
            </div>

            <Button
              onClick={nextPage}
              disabled={currentPage === pages.length - 1}
              className="gap-2 bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}