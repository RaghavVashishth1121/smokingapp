import React from 'react';
import SystemWindow from '../components/SystemWindow';
import { ArrowLeft, CheckCircle2, CircleDashed } from 'lucide-react';

export default function Progress({ currentHours = 68, onNavigate }) {
  const milestones = [
    { target: 0.33, label: "Heart rate normalizes", desc: "20 Minutes" },
    { target: 12, label: "Carbon monoxide drops", desc: "12 Hours" },
    { target: 24, label: "Heart attack risk decreases", desc: "24 Hours" },
    { target: 48, label: "Nerve endings heal", desc: "48 Hours" },
    { target: 72, label: "Bronchial tubes relax", desc: "72 Hours" },
    { target: 336, label: "Lung function boosts", desc: "14 Days" },
  ];

  return (
    <div className="w-full h-full flex flex-col p-4 sm:p-6 space-y-4 sm:space-y-6 z-10 relative">
      <div className="flex justify-start">
        <button onClick={() => onNavigate('dashboard')} className="text-system-blue flex items-center gap-2 hover:text-white transition-colors drop-shadow-[0_0_5px_currentColor]">
          <ArrowLeft size={20} /> <span className="uppercase tracking-widest text-xs font-bold">Return</span>
        </button>
      </div>

      <SystemWindow title="SYSTEM RECOVERY PROGRESS" className="flex-1 overflow-hidden flex flex-col">
        <div className="mb-6">
          <p className="text-white/50 text-xs tracking-widest uppercase mb-2">Total Time Cleared</p>
          <div className="text-4xl font-tech text-system-blue drop-shadow-[0_0_10px_currentColor] mb-2 font-bold">
            {currentHours} <span className="text-xl text-white/50">HRS</span>
          </div>
          <div className="w-full h-2 bg-black/50 overflow-hidden rounded-full border border-system-blue/30">
             <div className="h-full bg-system-blue shadow-[0_0_10px_#00EEFF]" style={{ width: `${Math.min((currentHours / 336) * 100, 100)}%` }} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar pb-6">
          <h3 className="text-system-purple tracking-widest font-bold text-sm mb-4 drop-shadow-[0_0_5px_currentColor]">HEALTH MILESTONES</h3>
          
          <div className="relative border-l border-system-blue/20 ml-3 pl-6 space-y-6">
            {milestones.map((ms, i) => {
              const isAchieved = currentHours >= ms.target;
              const progress = Math.min((currentHours / ms.target) * 100, 100);
              
              return (
                <div key={i} className="relative">
                  <div className={`absolute -left-[33px] bg-black rounded-full ${isAchieved ? 'text-system-blue shadow-[0_0_10px_#00EEFF]' : 'text-white/20'}`}>
                    {isAchieved ? <CheckCircle2 size={18} /> : <CircleDashed size={18} />}
                  </div>
                  
                  <div>
                    <h4 className={`text-sm font-bold uppercase tracking-wider ${isAchieved ? 'text-white' : 'text-white/40'}`}>
                      {ms.label}
                    </h4>
                    <span className="text-xs text-white/40 font-tech">{ms.desc}</span>
                    
                    {!isAchieved && (
                      <div className="mt-2 w-full h-1 bg-black/60 rounded-full border border-white/5">
                        <div className="h-full bg-white/20" style={{ width: `${progress}%` }} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SystemWindow>
    </div>
  );
}
