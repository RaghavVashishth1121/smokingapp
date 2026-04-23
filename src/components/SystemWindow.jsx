import React from 'react';

export default function SystemWindow({ children, className = "", title }) {
  return (
    <div className={`relative bg-system-black/60 backdrop-blur-[10px] border border-system-blue/60 shadow-[0_0_15px_rgba(0,238,255,0.15)] rounded-sm p-6 ${className}`}>
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-system-blue" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-system-blue" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-system-blue" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-system-blue" />
      
      {title && (
        <div className="mb-4 border-b border-system-blue/30 pb-2">
          <h2 className="text-system-blue tracking-[0.2em] uppercase font-bold text-xl drop-shadow-[0_0_8px_rgba(0,238,255,0.8)]">
            {title}
          </h2>
        </div>
      )}
      {children}
    </div>
  );
}
