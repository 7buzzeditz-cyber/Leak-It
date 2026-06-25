import { Home, Search, Film, PlusCircle, User } from 'lucide-react';

interface BottomNavBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNavBar({ activeTab, onTabChange }: BottomNavBarProps) {
  const tabs = [
    { id: 'home', label: 'Feed', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'upload', label: 'Leak', icon: PlusCircle, isCenter: true },
    { id: 'video', label: 'Videos', icon: Film },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#121212]/95 backdrop-blur-md border-t border-dark-border px-4 pb-safe-bottom">
      <div className="max-w-md mx-auto flex items-center justify-between h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          if (tab.isCenter) {
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="relative -top-3 flex flex-col items-center justify-center w-14 h-14 bg-neon hover:bg-neon/90 text-black rounded-full shadow-lg shadow-neon/30 active:scale-95 transition-all duration-200 group border-4 border-[#121212]"
                aria-label="Upload leak"
              >
                <Icon className="w-7 h-7 stroke-[2.5]" />
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center justify-center flex-1 h-full py-1 text-center group active:scale-95 transition-transform"
            >
              <div className="relative flex flex-col items-center gap-1">
                <Icon 
                  className={`w-5 h-5 transition-all duration-200 ${
                    isActive 
                      ? 'text-neon scale-110 stroke-[2.5]' 
                      : 'text-gray-400 group-hover:text-white stroke-[2]'
                  }`} 
                />
                <span 
                  className={`text-[10px] font-medium tracking-wide transition-colors ${
                    isActive 
                      ? 'text-neon font-bold' 
                      : 'text-gray-400 group-hover:text-white'
                  }`}
                >
                  {tab.label}
                </span>
                {isActive && (
                  <span className="absolute -bottom-1 w-1 h-1 bg-neon rounded-full" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
