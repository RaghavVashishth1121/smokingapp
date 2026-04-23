import React from 'react';

export default function NeonButton({ children, onClick, pulse = false, variant = 'primary', className = "", disabled = false, type = "button" }) {
  const baseStyles = "relative px-6 py-3 font-tech font-bold uppercase tracking-[0.1em] transition-all duration-300 rounded-sm overflow-hidden group border";
  
  const variants = {
    primary: "bg-system-blue/10 text-system-blue border-system-blue hover:bg-system-blue/30 hover:shadow-[0_0_20px_rgba(0,238,255,0.6)]",
    danger: "bg-red-500/10 text-red-500 border-red-500 hover:bg-red-500/30 hover:shadow-[0_0_20px_rgba(239,68,68,0.6)]",
    secondary: "bg-system-purple/10 text-system-purple border-system-purple hover:bg-system-purple/30 hover:shadow-[0_0_20px_rgba(138,43,226,0.6)]"
  };

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer";

  return (
    <button 
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${disabledStyles} ${pulse ? 'animate-pulseNeon' : ''} ${className}`}
    >
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out" />
      
      <div className="absolute left-0 top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-current to-transparent opacity-50" />
      <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-current to-transparent opacity-50" />
      
      <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-[0_0_5px_currentColor]">
        {children}
      </span>
    </button>
  );
}
