import React, { useState } from 'react';
import SystemWindow from '../components/SystemWindow';
import NeonButton from '../components/NeonButton';
import { User, Activity, Clock, Scale, Calendar } from 'lucide-react';

export default function Assessment({ onComplete, initialName = '' }) {
  const [name, setName] = useState(initialName);
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [duration, setDuration] = useState('');
  const [condition, setCondition] = useState('Heavy');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !age || !weight || !duration) return;
    onComplete({ name, age, weight, smokingDuration: duration, condition });
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 z-10 relative">
      <SystemWindow title="PLAYER ASSESSMENT" className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
           <div>
             <label className="flex items-center text-xs uppercase tracking-widest text-system-blue/80 mb-2 font-bold drop-shadow-[0_0_2px_currentColor]">
                <User size={14} className="mr-2" /> Hunter Name
             </label>
             <input 
               type="text" 
               value={name}
               onChange={e => setName(e.target.value)}
               placeholder="Enter your moniker"
               className="w-full bg-black/60 border border-system-blue/30 rounded-sm px-4 py-3 text-white font-tech tracking-widest outline-none focus:border-system-blue focus:shadow-[0_0_15px_rgba(0,238,255,0.4)] transition-all uppercase"
               required
             />
           </div>

           <div className="flex gap-4">
             <div className="flex-1">
               <label className="flex items-center text-xs uppercase tracking-widest text-system-blue/80 mb-2 font-bold drop-shadow-[0_0_2px_currentColor]">
                  <Calendar size={14} className="mr-2" /> Age
               </label>
             <input 
               type="number" 
               value={age}
               onChange={e => setAge(e.target.value)}
               placeholder="Hunter Age"
               className="w-full bg-black/60 border border-system-blue/30 rounded-sm px-4 py-3 text-white font-tech tracking-widest outline-none focus:border-system-blue focus:shadow-[0_0_15px_rgba(0,238,255,0.4)] transition-all"
               required
               min="1"
             />
             </div>
             
             <div className="flex-1">
               <label className="flex items-center text-xs uppercase tracking-widest text-system-blue/80 mb-2 font-bold drop-shadow-[0_0_2px_currentColor]">
                  <Scale size={14} className="mr-2" /> Weight (KG)
               </label>
               <input 
                 type="number" 
                 value={weight}
                 onChange={e => setWeight(e.target.value)}
                 placeholder="e.g. 75"
                 className="w-full bg-black/60 border border-system-blue/30 rounded-sm px-4 py-3 text-white font-tech tracking-widest outline-none focus:border-system-blue focus:shadow-[0_0_15px_rgba(0,238,255,0.4)] transition-all"
                 required
                 min="20"
               />
             </div>
           </div>
           
           <div>
             <label className="flex items-center text-xs uppercase tracking-widest text-system-blue/80 mb-2 font-bold drop-shadow-[0_0_2px_currentColor]">
                <Clock size={14} className="mr-2" /> Smoking Duration (Years)
             </label>
             <input 
               type="number" 
               value={duration}
               onChange={e => setDuration(e.target.value)}
               placeholder="Years of exposure"
               className="w-full bg-black/60 border border-system-blue/30 rounded-sm px-4 py-3 text-white font-tech tracking-widest outline-none focus:border-system-blue focus:shadow-[0_0_15px_rgba(0,238,255,0.4)] transition-all"
               required
               min="0"
               step="0.1"
             />
           </div>

           <div>
             <label className="flex items-center text-xs uppercase tracking-widest text-system-blue/80 mb-2 font-bold drop-shadow-[0_0_2px_currentColor]">
                <Activity size={14} className="mr-2" /> Addiction Condition
             </label>
             <div className="relative">
               <select 
                 value={condition}
                 onChange={e => setCondition(e.target.value)}
                 className="w-full bg-black/60 border border-system-blue/30 rounded-sm px-4 py-3 text-white font-tech tracking-widest outline-none focus:border-system-blue focus:shadow-[0_0_15px_rgba(0,238,255,0.4)] transition-all appearance-none"
               >
                  <option value="Light">Light (1-5/day)</option>
                  <option value="Moderate">Moderate (6-15/day)</option>
                  <option value="Heavy">Heavy (15+/day)</option>
                  <option value="Severe">Severe (+1 Pack)</option>
               </select>
               <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                 <div className="w-2 h-2 border-r-2 border-b-2 border-system-blue rotate-45 mb-1" />
               </div>
             </div>
           </div>
           
           <div className="pt-4">
             <NeonButton variant="primary" pulse className="w-full" type="submit">
                EVALUATE AND PROCEED
             </NeonButton>
           </div>
        </form>
      </SystemWindow>
    </div>
  );
}
