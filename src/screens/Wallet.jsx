import React from 'react';
import SystemWindow from '../components/SystemWindow';
import NeonButton from '../components/NeonButton';
import { ArrowLeft, Wallet as WalletIcon } from 'lucide-react';

export default function Wallet({ balance, onNavigate }) {
  return (
    <div className="w-full h-full flex flex-col p-4 sm:p-6 space-y-4 sm:space-y-6 z-10 relative">
      <div className="flex justify-start">
        <button onClick={() => onNavigate('dashboard')} className="text-system-blue flex items-center gap-2 hover:text-white transition-colors drop-shadow-[0_0_5px_currentColor]">
          <ArrowLeft size={20} /> <span className="uppercase tracking-widest text-xs font-bold">Return</span>
        </button>
      </div>

      <SystemWindow title="MANA WITHDRAWAL" className="flex-1 overflow-visible">
        <div className="flex flex-col items-center mb-8 mt-4">
          <WalletIcon className="w-16 h-16 sm:w-20 sm:h-20 text-system-blue opacity-80 mb-4 drop-shadow-[0_0_10px_currentColor] animate-[pulseNeon_3s_infinite]" />
          <p className="text-sm font-bold text-white/50 tracking-[0.2em] uppercase">Available Mana</p>
          <div className="text-5xl sm:text-6xl font-tech font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] mt-2">
            ${balance.toFixed(2)}
          </div>
        </div>

        <div className="space-y-4">
           {/* Bank Mock Form */}
           <div>
             <label className="block text-xs uppercase tracking-widest text-system-blue/80 mb-2 font-bold drop-shadow-[0_0_2px_currentColor]">Account Number</label>
             <input 
               type="text" 
               placeholder="xxxx-xxxx-xxxx-xxxx"
               className="w-full bg-black/60 border border-system-blue/30 rounded-sm px-4 py-3 sm:py-4 text-white font-tech tracking-widest outline-none focus:border-system-blue focus:shadow-[0_0_15px_rgba(0,238,255,0.4)] transition-all"
             />
           </div>
           <div>
             <label className="block text-xs uppercase tracking-widest text-system-blue/80 mb-2 font-bold drop-shadow-[0_0_2px_currentColor]">Routing Number</label>
             <input 
               type="text" 
               placeholder="xxxxxxxxx"
               className="w-full bg-black/60 border border-system-blue/30 rounded-sm px-4 py-3 sm:py-4 text-white font-tech tracking-widest outline-none focus:border-system-blue focus:shadow-[0_0_15px_rgba(0,238,255,0.4)] transition-all"
             />
           </div>
           <div>
             <label className="block text-xs uppercase tracking-widest text-system-blue/80 mb-2 font-bold drop-shadow-[0_0_2px_currentColor]">Amount to Withdraw</label>
             <input 
               type="number" 
               placeholder="0.00"
               max={balance}
               className="w-full bg-black/60 border border-system-blue/30 rounded-sm px-4 py-3 sm:py-4 text-white font-tech tracking-widest outline-none focus:border-system-blue focus:shadow-[0_0_15px_rgba(0,238,255,0.4)] transition-all"
               defaultValue={balance.toFixed(2)}
             />
           </div>

           <div className="pt-8">
              <NeonButton variant="primary" className="w-full py-4 text-sm sm:text-base" onClick={() => alert("Withdrawal requested!")}>
                 INITIATE TRANSFER
              </NeonButton>
           </div>
        </div>
      </SystemWindow>
    </div>
  );
}
