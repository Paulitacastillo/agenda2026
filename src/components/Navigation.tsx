import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';

interface NavigationProps {
  pages: Array<{ title: string }>;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export function Navigation({ pages, currentPage, onPageChange }: NavigationProps) {
  return (
    <div className="p-4 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-pink-500 mb-1">Agenda 2026</h2>
        <p className="text-sm text-gray-600">Manifiesta, Visualiza y Sana</p>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="space-y-1">
          {pages.map((page, index) => (
            <Button
              key={index}
              variant={currentPage === index ? "default" : "ghost"}
              className={`w-full justify-start text-left ${
                currentPage === index 
                  ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white' 
                  : 'hover:bg-pink-50'
              }`}
              onClick={() => {
                onPageChange(index);
                window.scrollTo(0, 0);
              }}
            >
              <span className="text-xs mr-2">{index + 1}.</span>
              <span className="text-sm truncate">{page.title}</span>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
