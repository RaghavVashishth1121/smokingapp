import React from 'react';
import SystemWindow from '../components/SystemWindow';
import NeonButton from '../components/NeonButton';
import { ArrowLeft, Trophy } from 'lucide-react';

export default function HallOfFame({ username, points, onNavigate }) {
  const players = [
    { name: "Sung Jin-Woo", class: "S-Rank: Mage", score: 9999 },
    { name: "Ryuji Goto", class: "S-Rank: Assassin", score: 8450 },
    { name: "Liu Zhigang", class: "S-Rank: Fighter", score: 8200 },
    { name: "Thomas Andre", class: "S-Rank: Tanker", score: 7900 },
    { name: "Christopher Reed", class: "S-Rank: Fighter", score: 7100 },
    { name: "Baek Yoon-Ho", class: "S-Rank: Fighter", score: 6800 },
    { name: "Choi Jong-In", class: "S-Rank: Mage", score: 6500 },
    { name: username || "PLAYER_01", class: "A-Rank: Novice", score: points, isUser: true },
  ].sort((a, b) => b.score - a.score).map((p, index) => ({ ...p, rank: index + 1 }));

  return (
    <div className="w-full h-full flex flex-col p-4 space-y-4 z-10 relative">
      <div className="flex justify-start">
        <button onClick={() => onNavigate('dashboard')} className="text-system-blue flex items-center gap-2 hover:text-white transition-colors drop-shadow-[0_0_5px_currentColor]">
          <ArrowLeft size={20} /> <span className="uppercase tracking-widest text-xs font-bold">Return</span>
        </button>
      </div>

      <SystemWindow title="GLOBAL HALL OF FAME" className="flex-1 overflow-hidden flex flex-col border-system-purple/50 shadow-[0_0_15px_rgba(138,43,226,0.15)]">
        <div className="flex items-center justify-center mb-6">
          <Trophy className="w-12 h-12 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
          {players.map((player) => (
            <div 
              key={player.rank} 
              className={`flex items-center justify-between p-3 rounded-sm border ${
                player.isUser 
                  ? 'bg-system-blue/20 border-system-blue shadow-[inset_0_0_10px_rgba(0,238,255,0.2)]' 
                  : 'bg-black/40 border-white/5 hover:border-system-purple/50 hover:bg-system-purple/10'
              } transition-colors`}
            >
              <div className="flex items-center gap-4">
                <div className={`text-xl font-bold italic w-6 text-center ${player.rank <= 3 ? 'text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]' : 'text-white/50'}`}>
                  #{player.rank}
                </div>
                <div>
                  <div className="text-sm font-bold text-white tracking-wider">{player.name}</div>
                  <div className={`text-xs ${player.rank <= 3 ? 'text-system-purple' : 'text-white/40'} tracking-widest uppercase`}>{player.class}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-tech text-system-blue drop-shadow-[0_0_5px_currentColor]">{player.score.toLocaleString()}</div>
                <div className="text-[10px] text-white/30 tracking-widest uppercase mt-1">Points</div>
              </div>
            </div>
          ))}
        </div>
      </SystemWindow>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.5); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(138,43,226,0.5); border-radius: 2px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(138,43,226,1); }
      `}</style>
    </div>
  );
}
