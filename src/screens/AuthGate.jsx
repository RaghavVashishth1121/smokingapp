import React, { useState } from 'react';
import { signInWithRedirect } from 'firebase/auth';
import { auth, googleProvider, isConfigMissing } from '../firebase';
import SystemWindow from '../components/SystemWindow';
import NeonButton from '../components/NeonButton';
import GoogleLogo from '../components/GoogleLogo';
import { ShieldAlert, Cpu, Sparkles, Mail, Lock, User } from 'lucide-react';

export default function AuthGate({ onSandboxLogin, onManualLogin }) {
  const [authMode, setAuthMode] = useState('google'); // google or manual
  const [loading, setLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(isConfigMissing ? "STRICT: FIREBASE CONFIGURATION REQUIRED" : null);

  const handleManualLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("STRICT: INVALID TERMINAL ID OR ACCESS KEY");
      return;
    }
    setLoading(true);
    // Mimic the advanced scan for manual login too for consistency
    setIsRedirecting(true);
    for (let i = 0; i <= 100; i += 5) {
      setScanProgress(i);
      await new Promise(r => setTimeout(r, 30));
    }
    
    // Direct to information page (Assessment) after scan
    setTimeout(() => {
      onManualLogin(email);
    }, 500);
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    
    // Advanced Biometric Scan Sequence
    setIsRedirecting(true);
    for (let i = 0; i <= 100; i += 5) {
      setScanProgress(i);
      await new Promise(r => setTimeout(r, 60));
    }
    
    try {
      if (!auth) {
        throw new Error("FIREBASE NOT CONFIGURED. PLS CHECK .ENV");
      }
      await signInWithRedirect(auth, googleProvider);
    } catch (err) {
      console.error("Login Error:", err);
      setError("AUTHENTICATION FAILED. PLEASE TRY AGAIN.");
      setLoading(false);
      setIsRedirecting(false);
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4 relative z-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-system-blue/10 rounded-full blur-[100px] pointer-events-none" />
      
      <SystemWindow className="text-center w-full max-w-sm flex flex-col items-center py-12 relative overflow-hidden backdrop-blur-xl bg-black/80">
        <h1 className={`text-4xl font-bold tracking-[0.2em] text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mb-2 z-10 transition-all duration-300 ${isRedirecting ? 'animate-glitch text-system-blue scale-110' : ''}`}>
          THE SYSTEM
        </h1>
        <p className="text-system-blue tracking-widest text-sm mb-12 drop-shadow-[0_0_5px_currentColor] z-10">INITIALIZATION</p>
        
        {error && (
          <p className="text-red-500 text-[10px] uppercase tracking-tighter mb-4 animate-pulse z-10">{error}</p>
        )}

        {/* Tab Toggle */}
        {!isRedirecting && (
          <div className="flex w-full mb-8 bg-black/40 p-1 border border-white/5 rounded-sm z-10">
            <button 
              onClick={() => setAuthMode('google')}
              className={`flex-1 py-2 text-[10px] uppercase tracking-widest font-bold transition-all ${authMode === 'google' ? 'bg-system-blue/20 text-system-blue shadow-[0_0_10px_rgba(0,238,255,0.2)] border border-system-blue/40' : 'text-white/30 hover:text-white/60'}`}
            >
              Neural Link
            </button>
            <button 
              onClick={() => setAuthMode('manual')}
              className={`flex-1 py-2 text-[10px] uppercase tracking-widest font-bold transition-all ${authMode === 'manual' ? 'bg-system-blue/20 text-system-blue shadow-[0_0_10px_rgba(0,238,255,0.2)] border border-system-blue/40' : 'text-white/30 hover:text-white/60'}`}
            >
              Manual Entry
            </button>
          </div>
        )}
        
        {isRedirecting ? (
          <div className="w-full space-y-4 animate-fadeIn z-10 py-4">
             <div className="flex justify-between text-[10px] text-system-blue uppercase tracking-widest font-bold mb-1">
                <span className="animate-pulse">
                  {authMode === 'google' ? 'Neural Link Initialization' : 'Terminal ID Verification'}
                </span>
                <span>{scanProgress}%</span>
             </div>
             <div className="h-1 w-full bg-black/40 rounded-full border border-system-blue/20 overflow-hidden shadow-[0_0_10px_rgba(0,238,255,0.1)]">
                <div 
                  className="h-full bg-system-blue shadow-[0_0_15px_#00EEFF] transition-all duration-300 ease-out"
                  style={{ width: `${scanProgress}%` }}
                />
             </div>
             <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] text-center animate-pulse">
                Establishing communication with center terminal...
             </p>
          </div>
        ) : authMode === 'google' ? (
          <>
            <button 
              onClick={handleGoogleLogin} 
              disabled={loading}
              className={`group relative w-full h-14 bg-white hover:bg-gray-50 text-gray-700 font-bold rounded-sm transition-all duration-300 flex items-center justify-center gap-4 overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] disabled:opacity-50 z-10`}
            >
              {loading ? (
                 <div className="w-6 h-6 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
              ) : (
                <>
                  <GoogleLogo className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  <span className="uppercase tracking-widest text-xs">Sign in with Google</span>
                  {/* Premium hover effect line */}
                  <div className="absolute bottom-0 left-0 h-[2px] bg-blue-500 transition-all duration-500 w-0 group-hover:w-full" />
                </>
              )}
            </button>

            <button 
              onClick={onSandboxLogin}
              className="mt-12 text-[10px] text-white/40 hover:text-system-blue uppercase tracking-[0.2em] transition-colors z-10 border-b border-transparent hover:border-system-blue"
            >
              Enter as Guest Hunter
            </button>
          </>
        ) : (
          <form onSubmit={handleManualLogin} className="w-full space-y-4 z-10 animate-fadeIn">
             <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-system-blue/50 group-focus-within:text-system-blue transition-colors">
                   <Mail size={16} />
                </div>
                <input 
                  type="email" 
                  placeholder="TERMINAL ID (EMAIL)" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 focus:border-system-blue focus:shadow-[0_0_10px_rgba(0,238,255,0.2)] p-4 pl-10 text-xs font-tech text-white uppercase outline-none transition-all placeholder:text-white/20"
                />
             </div>
             <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-system-blue/50 group-focus-within:text-system-blue transition-colors">
                   <Lock size={16} />
                </div>
                <input 
                  type="password" 
                  placeholder="ACCESS KEY (PASSWORD)" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 focus:border-system-blue focus:shadow-[0_0_10px_rgba(0,238,255,0.2)] p-4 pl-10 text-xs font-tech text-white uppercase outline-none transition-all placeholder:text-white/20"
                />
             </div>

             <button 
               type="submit" 
               disabled={loading}
               className="w-full h-12 bg-system-blue text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all shadow-[0_0_15px_rgba(0,238,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]"
             >
               Initialize Session
             </button>

             <p className="mt-4 text-[9px] text-white/30 uppercase tracking-[0.1em] text-center">
                New User Attempt? <span className="text-system-blue cursor-pointer hover:underline">Link Terminal</span>
             </p>

             <button 
                type="button"
                onClick={onSandboxLogin}
                className="block mx-auto mt-4 text-[10px] text-white/40 hover:text-system-blue uppercase tracking-[0.2em] transition-colors border-b border-transparent hover:border-system-blue"
              >
                Enter as Guest Hunter
              </button>
          </form>
        )}

        {/* Animated grid background for auth screen */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,238,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,238,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-50" />
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-system-blue rounded-full animate-float opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`
              }}
            />
          ))}
        </div>
      </SystemWindow>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(-100px) translateX(20px); opacity: 0; }
        }
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        .animate-float {
          animation: float linear infinite;
        }
        .animate-glitch {
          animation: glitch 0.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
