import React from 'react';
import { Home, LineChart, Scan, Trophy, Wallet } from 'lucide-react';

export default function BottomNav({ currentScreen, onNavigate }) {
  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'progress', icon: LineChart, label: 'Progress' },
    { id: 'camera', icon: Scan, label: 'Scan', isAction: true },
    { id: 'fame', icon: Trophy, label: 'Fame' },
    { id: 'wallet', icon: Wallet, label: 'Mana' }
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 bg-black/80 backdrop-blur-md border-t border-system-blue/30 flex items-center justify-between px-2 sm:px-6 z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentScreen === tab.id;

        if (tab.isAction) {
          return (
            <div key={tab.id} className="relative -top-6 flex flex-col items-center">
              <button
                onClick={() => onNavigate(tab.id)}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all ${isActive
                    ? 'bg-system-blue shadow-[0_0_20px_#00EEFF] border border-white'
                    : 'bg-black border-2 border-system-blue text-system-blue shadow-[0_0_10px_rgba(0,238,255,0.3)] hover:shadow-[0_0_15px_rgba(0,238,255,0.5)]'
                  }`}
              >
                <Icon size={28} className={isActive ? 'text-black' : 'text-system-blue'} />
              </button>
            </div>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex flex-col items-center justify-center w-14 transition-colors ${isActive
                ? 'text-system-blue drop-shadow-[0_0_5px_currentColor]'
                : 'text-white/40 hover:text-system-blue/70'
              }`}
          >
            <Icon size={20} className="mb-1" />
            <span className="text-[10px] uppercase tracking-wider font-tech font-bold">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
