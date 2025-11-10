import { Input } from '../ui/input';
import { Card } from '../ui/card';

interface WelcomePageProps {
  userData: any;
  setUserData: (data: any) => void;
}

export function WelcomePage({ userData, setUserData }: WelcomePageProps) {
  return (
    <Card className="p-12 bg-white/80 backdrop-blur-sm shadow-xl">
      <div className="space-y-8 text-center">
        <h1 className="text-5xl text-pink-400">
          Mi agenda de organización y bienestar
        </h1>
        
        <div className="pt-8 space-y-4 max-w-md mx-auto">
          <p className="text-gray-600">
            Esta agenda pertenece a:
          </p>
          <Input
            placeholder="Escribe tu nombre aquí..."
            value={userData.userName}
            onChange={(e) => setUserData({ ...userData, userName: e.target.value })}
            className="text-center text-xl border-pink-200 focus:border-pink-400 py-6"
          />
        </div>

        <div className="pt-8">
          <div className="w-32 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
      </div>
    </Card>
  );
}
