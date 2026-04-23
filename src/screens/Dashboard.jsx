import React, { useState, useRef } from 'react';
import SystemWindow from '../components/SystemWindow';
import NeonButton from '../components/NeonButton';
import { Shield, ShieldAlert, Award, Camera, Plus, Edit2, Check, LogOut, User, Scale, History, Activity, Zap } from 'lucide-react';

export default function Dashboard({
  balance,
  strikes,
  points,
  currentHours,
  username,
  userPhoto,
  setUsername,
  onSetPhoto,
  userInfo,
  dailyTasks,
  onCompleteTask,
  onSimulateStrike,
  onClaimReward,
  onNavigate,
  onLogout
}) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(username || '');
  const fileInputRef = useRef(null);
  const maxHours = 72; // Mock maximum 

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onSetPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Raid party members
  const guardians = [
    { id: 1, name: "Jin-Woo", status: "active" },
    { id: 2, name: "Cha Hae-In", status: "active" },
    { id: 3, name: "Igris", status: "offline" },
  ];

  const progressPercent = Math.min((currentHours / maxHours) * 100, 100);

  return (
    <div className="w-full h-full flex flex-col p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto no-scrollbar z-10 relative">
      {/* Top Bar */}
      {/* Enhanced Hunter ID Card Header */}
      <SystemWindow className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 py-8 sm:py-10 border-system-blue/50 shadow-[0_0_25px_rgba(0,238,255,0.2)] bg-system-blue/10">
        <div className="flex items-center gap-6">
          {/* Larger User Profile Avatar with Neon Glow and Change Feature */}
          <div 
            className="relative w-20 h-20 flex-shrink-0 group cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handlePhotoChange}
              accept="image/*"
              className="hidden"
            />
            {userPhoto ? (
              <img
                src={userPhoto}
                alt="Hunter"
                className="w-full h-full rounded-sm object-cover border-2 border-system-blue shadow-[0_0_15px_rgba(0,238,255,0.6)]"
              />
            ) : (
              <div className="w-full h-full rounded-sm bg-black/50 border-2 border-system-blue/30 flex items-center justify-center">
                <Shield className="w-10 h-10 text-system-blue/50" />
              </div>
            )}
            {/* Camera Overlay on Hover */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-sm">
               <Camera className="text-white w-8 h-8 drop-shadow-[0_0_5px_#fff]" />
            </div>
            <div className="absolute inset-0 border border-white/20 rounded-sm pointer-events-none" />
            <div className="absolute -bottom-2 -right-2 bg-system-blue text-black text-[10px] font-bold px-2 py-0.5 rounded-sm shadow-[0_0_10px_#00EEFF]">S-RANK</div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {isEditingName ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="bg-black/60 border border-system-blue text-2xl font-bold text-system-blue tracking-widest px-3 py-1 rounded outline-none shadow-[0_0_15px_rgba(0,238,255,0.4)] w-48 sm:w-64 font-tech"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setUsername(tempName || 'PLAYER_01');
                        setIsEditingName(false);
                      }
                    }}
                  />
                  <button
                    onClick={() => { setUsername(tempName || 'PLAYER_01'); setIsEditingName(false); }}
                    className="text-system-blue hover:text-white transition-colors"
                  >
                    <Check size={24} />
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-[0.2em] drop-shadow-[0_0_8px_rgba(0,238,255,0.8)] uppercase">
                    {username}
                  </h2>
                  <button onClick={() => { setTempName(username); setIsEditingName(true); }} className="text-white/30 hover:text-system-blue transition-colors">
                    <Edit2 size={16} />
                  </button>
                </>
              )}
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
               <div className="bg-system-blue/20 border border-system-blue/50 px-3 py-1 rounded-sm flex items-center gap-2">
                  <span className="text-[10px] text-system-blue/70 font-bold uppercase">LVL</span>
                  <span className="text-sm font-bold text-system-blue">12</span>
               </div>
               <div className="bg-system-purple/20 border border-system-purple/50 px-3 py-1 rounded-sm flex items-center gap-2">
                  <span className="text-[10px] text-system-purple/70 font-bold uppercase">PTS</span>
                  <span className="text-sm font-bold text-system-purple">{points}</span>
               </div>
               <button
                onClick={onLogout}
                className="ml-auto sm:ml-4 p-2 text-red-500/40 hover:text-red-500 hover:bg-red-500/10 rounded transition-all group flex items-center gap-2"
                title="LOGOUT"
              >
                <LogOut size={16} className="group-hover:drop-shadow-[0_0_3px_currentColor]" />
                <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:block">Exit Terminal</span>
              </button>
            </div>
          </div>
        </div>

        <div className="text-right sm:border-l border-white/10 sm:pl-8 mt-6 sm:mt-0">
          <div className="flex items-center justify-end gap-2 mb-1">
             <Zap size={14} className="text-system-purple animate-pulse" />
             <p className="text-[10px] sm:text-xs text-system-purple/70 tracking-[0.3em] uppercase drop-shadow-[0_0_5px_currentColor]">Locked Mana</p>
          </div>
          <p className="text-3xl sm:text-4xl font-black text-white tracking-widest drop-shadow-[0_0_15px_rgba(138,43,226,0.6)] font-tech">
            {typeof balance === 'number' ? balance.toFixed(2) : balance}<span className="text-sm ml-1 text-system-purple/50">MP</span>
          </p>
        </div>
      </SystemWindow>

      {/* Hunter Bio Panel - Expanded & Organized */}
      {userInfo.age && (
        <SystemWindow className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-8 px-6 border-system-purple/40 shadow-[0_0_20px_rgba(138,43,226,0.15)] bg-system-purple/5">
          <div className="flex flex-col items-center text-center gap-2 border-r border-white/5">
            <User size={18} className="text-system-purple/70" />
            <div>
              <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase mb-0.5">Assessment Age</p>
              <p className="text-xl text-system-purple font-bold font-tech tracking-wider">{userInfo.age}</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-2 sm:border-r border-white/5">
            <Scale size={18} className="text-system-purple/70" />
            <div>
              <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase mb-0.5">Physical Weight</p>
              <p className="text-xl text-system-purple font-bold font-tech tracking-wider">{userInfo.weight}<span className="text-xs ml-1 opacity-50">KG</span></p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-2 border-r border-white/5">
            <History size={18} className="text-system-purple/70" />
            <div>
              <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase mb-0.5">Toxin Exposure</p>
              <p className="text-xl text-system-purple font-bold font-tech tracking-wider">{userInfo.smokingDuration}<span className="text-xs ml-1 opacity-50">YRS</span></p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <Activity size={18} className="text-system-purple/70" />
            <div>
              <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase mb-0.5">Hunter Status</p>
              <p className="text-xl text-system-purple font-bold font-tech tracking-wider">{userInfo.condition}</p>
            </div>
          </div>
        </SystemWindow>
      )}

      {/* Main Quest Area */}
      <SystemWindow title="DAILY QUEST" className="relative group hover:border-system-blue/80 transition-colors">
        <div className="mb-4">
          <div className="flex justify-between items-end mb-3">
            <span className="text-sm sm:text-base tracking-widest text-white/90 font-bold uppercase drop-shadow-[0_0_2px_#fff]">Survive: Smoke-Free</span>
            <span className="text-sm sm:text-base text-system-blue font-bold drop-shadow-[0_0_5px_currentColor]">{currentHours} / {maxHours} HRS</span>
          </div>
          <div className="w-full h-4 bg-black/50 rounded-sm overflow-hidden border border-system-blue/30 relative">
            <div
              className="h-full bg-system-blue shadow-[0_0_10px_#00EEFF] transition-all duration-1000 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
            {/* Gloss overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
          </div>
        </div>
      </SystemWindow>

      {/* Daily Objectives Area */}
      <SystemWindow title="DAILY OBJECTIVES" className="relative group hover:border-system-blue/50 transition-colors">
        <div className="flex flex-col gap-3">
          {dailyTasks.map(task => (
            <div
              key={task.id}
              className={`flex items-center justify-between p-3 sm:p-4 border rounded-sm transition-all duration-300 ${task.completed
                  ? 'bg-system-blue/10 border-system-blue text-system-blue shadow-[0_0_10px_rgba(0,238,255,0.2)]'
                  : 'bg-black/40 border-white/10 hover:border-system-blue/50 hover:bg-black/60 cursor-pointer'
                }`}
              onClick={() => !task.completed && onCompleteTask(task.id)}
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 border rounded-sm flex items-center justify-center transition-colors ${task.completed ? 'border-system-blue bg-system-blue text-system-black shadow-[0_0_8px_currentColor]' : 'border-white/30'
                  }`}>
                  {task.completed && <Check size={16} strokeWidth={3} />}
                </div>
                <span className={`text-sm sm:text-base tracking-wider font-bold ${task.completed ? 'opacity-50 line-through' : 'text-white/90 drop-shadow-[0_0_2px_#fff]'}`}>
                  {task.title}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-tech font-bold tracking-widest text-system-purple drop-shadow-[0_0_5px_currentColor]">
                +{task.reward} PTS
              </div>
            </div>
          ))}
        </div>
      </SystemWindow>

      {/* Raid Party Slot Area */}
      <SystemWindow title="RAID PARTY" className="mt-4">
        <div className="flex justify-between gap-2 overflow-x-auto pb-2">
          {Array.from({ length: 5 }).map((_, i) => {
            const member = guardians[i];
            return (
              <div
                key={i}
                className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 border border-system-blue/40 flex flex-col items-center justify-center bg-black/50 relative group transition-all hover:bg-system-blue/10 hover:border-system-blue hover:shadow-[0_0_15px_rgba(0,238,255,0.3)] shadow-[inset_0_0_10px_rgba(0,238,255,0.1)] rounded-sm"
              >
                {member ? (
                  <>
                    <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-system-blue opacity-80 group-hover:drop-shadow-[0_0_8px_currentColor]" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 border border-black rounded-full bg-black flex items-center justify-center">
                      <div className={`w-2 h-2 rounded-full ${member.status === 'active' ? 'bg-system-blue shadow-[0_0_5px_#00EEFF]' : 'bg-gray-500'}`} />
                    </div>
                  </>
                ) : (
                  <Plus className="w-6 h-6 text-white/20 group-hover:text-system-blue transition-colors cursor-pointer drop-shadow-[0_0_5px_currentColor]" />
                )}
              </div>
            );
          })}
        </div>
      </SystemWindow>

      {/* Penalty / Redemption MVP Mock Logic Controls */}
      <SystemWindow title="DEBUG / MOCK LOGIC" className="mt-8 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)] group-hover:border-red-500 transition-colors">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between text-xs text-red-400 mb-2 uppercase tracking-widest font-bold">
            <span className="drop-shadow-[0_0_5px_currentColor]">Current Strikes: {strikes}</span>
          </div>
          <NeonButton variant="danger" onClick={onSimulateStrike} className="w-full text-xs sm:text-sm py-3">
            <ShieldAlert size={18} className="inline mr-2" />
            SIMULATE STRIKE
          </NeonButton>
          <NeonButton variant="secondary" onClick={onClaimReward} className="w-full text-xs sm:text-sm py-3">
            CLAIM 7-DAY REWARD (+$2.50)
          </NeonButton>
        </div>
      </SystemWindow>
    </div>
  );
}
