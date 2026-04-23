import React, { useRef, useEffect, useState } from 'react';
import SystemWindow from '../components/SystemWindow';
import NeonButton from '../components/NeonButton';
import { Camera, ArrowLeft, Target, AlertCircle, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

export default function CameraReport({ onNavigate }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [hasCameraError, setHasCameraError] = useState(false);
  const [streamActive, setStreamActive] = useState(false);

  const [capturedImage, setCapturedImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  useEffect(() => {
    let activeStream = null;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        activeStream = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setStreamActive(true);
      } catch (err) {
        console.error("Camera access denied or failed:", err);
        setHasCameraError(true);
      }
    };

    startCamera();

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    if (videoRef.current) {
       const video = videoRef.current;
       const canvas = canvasRef.current;
       canvas.width = video.videoWidth;
       canvas.height = video.videoHeight;
       const ctx = canvas.getContext('2d');
       ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
       setCapturedImage(canvas.toDataURL('image/jpeg'));
    }
  };

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
       setIsScanning(false);
       setScanResult(Math.random() > 0.2 ? 'clean' : 'violation');
    }, 2500);
  };

  const handleReset = () => {
    setCapturedImage(null);
    setScanResult(null);
    setIsScanning(false);
  };

  return (
    <div className="w-full h-full flex flex-col p-4 space-y-4 z-10 relative">
      <div className="flex justify-start">
        <button onClick={() => onNavigate('dashboard')} className="text-system-blue flex items-center gap-2 hover:text-white transition-colors">
          <ArrowLeft size={20} /> <span className="uppercase tracking-widest text-xs">Back</span>
        </button>
      </div>
      
      <SystemWindow title="HUNTER CALIBRATION" className="flex-1 flex flex-col relative overflow-hidden">
        {/* Viewfinder */}
        <div className="flex-1 bg-black/80 rounded-sm border border-system-blue/30 relative flex items-center justify-center overflow-hidden group">
          
          {hasCameraError && !capturedImage && (
             <div className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black/90 text-center px-6">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4 animate-pulse drop-shadow-[0_0_8px_currentColor]" />
                <p className="text-red-500 font-bold uppercase tracking-widest text-sm drop-shadow-[0_0_2px_currentColor]">Sensor Disconnected</p>
                <p className="text-white/50 text-xs mt-2 uppercase tracking-wide">Please grant camera permissions to initialize the scanner.</p>
             </div>
          )}

          {!capturedImage ? (
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-1000 ${streamActive ? 'opacity-50 sm:opacity-80' : 'opacity-0'}`}
            />
          ) : (
            <img src={capturedImage} className="absolute inset-0 w-full h-full object-cover z-0 opacity-80 filter contrast-125 saturate-150" alt="Scanned Target" />
          )}

          {/* Hidden Canvas for capture */}
          <canvas ref={canvasRef} className="hidden" />

          {isScanning && (
            <div className="absolute inset-0 bg-system-blue/20 z-15 mix-blend-screen animate-pulse pointer-events-none" />
          )}

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.9)_100%)] pointer-events-none z-10" />
          
          {/* Scanning line animation */}
          {(!capturedImage || isScanning) && !scanResult && (
            <div className="absolute left-0 w-full h-[2px] bg-system-blue shadow-[0_0_15px_#00EEFF] z-20 scale-y-150 animate-[pulseNeon_1s_infinite]"
                 style={{ animation: isScanning ? 'scan 0.5s ease-in-out infinite alternate' : 'scan 2.5s ease-in-out infinite alternate' }} />
          )}

          {!scanResult ? (
            <Target className={`w-24 h-24 text-system-blue/30 pointer-events-none transition-all duration-1000 z-10 ${isScanning ? 'text-system-blue/80 scale-125 animate-spin drop-shadow-[0_0_15px_currentColor]' : 'animate-pulse group-hover:text-system-blue/60'}`} />
          ) : (
            <div className={`z-20 flex flex-col items-center justify-center p-6 border-2 backdrop-blur-md rounded-sm ${scanResult === 'clean' ? 'bg-system-blue/20 border-system-blue text-system-blue shadow-[inset_0_0_20px_rgba(0,238,255,0.4)]' : 'bg-red-900/60 border-red-500 text-red-500 shadow-[inset_0_0_30px_rgba(239,68,68,0.7)]'}`}>
               {scanResult === 'clean' ? <CheckCircle className="w-16 h-16 mb-2 drop-shadow-[0_0_8px_currentColor]" /> : <XCircle className="w-16 h-16 mb-2 animate-bounce drop-shadow-[0_0_8px_currentColor]" />}
               <p className="font-bold tracking-widest uppercase text-center mt-2 drop-shadow-[0_0_5px_currentColor]">
                 {scanResult === 'clean' ? 'Target Verified: CLEAR' : 'VIOLATION DETECTED'}
               </p>
            </div>
          )}
          
          {/* Corner brackets for viewfinder */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-system-blue/50 z-20" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-system-blue/50 z-20" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-system-blue/50 z-20" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-system-blue/50 z-20" />

          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-system-blue text-xs tracking-[0.2em] font-bold uppercase drop-shadow-[0_0_5px_currentColor] z-20" style={{ animation: 'blink 1.5s step-end infinite' }}>
            Scanning Target...
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 relative z-20">
          {!capturedImage ? (
            <NeonButton onClick={handleCapture} disabled={!streamActive || hasCameraError} className="w-full py-4 text-sm sm:text-base">
              <Camera size={20} className="inline mr-2" />
              CAPTURE TARGET IMAGE
            </NeonButton>
          ) : !scanResult && !isScanning ? (
            <NeonButton variant="primary" pulse onClick={handleScan} className="w-full py-4 text-sm sm:text-base">
              <Target size={20} className="inline mr-2" />
              INITIATE BIOMETRIC SCAN
            </NeonButton>
          ) : isScanning ? (
             <div className="w-full py-4 text-center border border-system-blue border-dashed text-system-blue uppercase tracking-widest text-sm sm:text-base bg-system-blue/10 animate-pulse">
               ANALYZING SIGNATURE...
             </div>
          ) : (
            <NeonButton variant="secondary" onClick={handleReset} className="w-full py-4 text-sm sm:text-base">
              <RefreshCw size={20} className="inline mr-2" />
              RESET SCANNER
            </NeonButton>
          )}
        </div>
      </SystemWindow>

      <style>{`
        @keyframes scan {
          0% { top: 5%; opacity: 0.1; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 95%; opacity: 0.1; }
        }
        @keyframes blink { 
          0%, 100% { opacity: 1; } 
          50% { opacity: 0; } 
        }
      `}</style>
    </div>
  );
}
