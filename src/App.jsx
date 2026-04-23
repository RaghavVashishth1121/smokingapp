import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut, getRedirectResult } from 'firebase/auth';
import { auth } from './firebase';
import AuthGate from './screens/AuthGate';
import Dashboard from './screens/Dashboard';
import CameraReport from './screens/CameraReport';
import HallOfFame from './screens/HallOfFame';
import Wallet from './screens/Wallet';
import Assessment from './screens/Assessment';
import Progress from './screens/Progress';
import BottomNav from './components/BottomNav';
import { AlertTriangle } from 'lucide-react';

function App() {
  const [user, setUser] = useState(null);
  const [userPhoto, setUserPhoto] = useState(() => {
    // Priority: Local Storage (Custom Upload) > State
    return localStorage.getItem('custom_hunter_photo') || null;
  });
  const [loading, setLoading] = useState(true);
  const [currentScreen, setCurrentScreen] = useState('auth'); // auth, assessment, dashboard, camera, fame, wallet
  const [balance, setBalance] = useState(100.00);
  const [strikes, setStrikes] = useState(0);
  const [username, setUsername] = useState('PLAYER_01');
  const [points, setPoints] = useState(1250);
  const [currentHours, setCurrentHours] = useState(68);
  const [userInfo, setUserInfo] = useState(() => {
    const saved = localStorage.getItem('player_assessment_data');
    return saved ? JSON.parse(saved) : { age: '', smokingDuration: '', condition: '', weight: '' };
  });
  
  const handleSandboxLogin = () => {
    setUser({ displayName: 'Guest Hunter', email: 'sandbox@system.com' });
    setUsername('GUEST_HUNTER');
    setUserPhoto(null);
    if (localStorage.getItem('player_assessment_data')) {
      setCurrentScreen('dashboard');
    } else {
      setCurrentScreen('assessment');
    }
  };

  const handleManualLogin = (manualEmail) => {
    setUser({ displayName: manualEmail.split('@')[0].toUpperCase(), email: manualEmail });
    setUsername(manualEmail.split('@')[0].toUpperCase());
    setUserPhoto(null);
    // Direct manual entry to assessment (information page)
    setCurrentScreen('assessment');
  };

  const handleSetPhoto = (photoUrl) => {
    setUserPhoto(photoUrl);
    localStorage.setItem('custom_hunter_photo', photoUrl);
  };

  // Handle Auth State Changes
  useEffect(() => {
    if (!auth) {
      setLoading(false);
      // Let it stay on auth screen for sandbox check
      return;
    }

    // Handle Redirect Result
    getRedirectResult(auth).catch(err => {
      console.error("Redirect Login Error:", err);
    });

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setUsername(firebaseUser.displayName || 'PLAYER_01');
        setUserPhoto(firebaseUser.photoURL || null);
        
        // If user is logged in, check if they need assessment
        // Persistence: Check localStorage or the already filled userInfo
        if (userInfo.age === '') {
          setCurrentScreen('assessment');
        } else {
          setCurrentScreen('dashboard');
        }
      } else if (!user) { // Only force auth screen if not already in sandbox session
        setUser(null);
        setUserPhoto(null);
        setCurrentScreen('auth');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userInfo.age, user]); // Added user dependency to track sandbox state transitions

  const handleLogout = async () => {
    if (!auth) {
      setUser(null);
      setCurrentScreen('auth');
      return;
    }
    
    try {
      await signOut(auth);
      localStorage.removeItem('player_assessment_data'); // Optional: reset on logout or keep? Let's keep for session but reset on logout for real testing
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };
  
  const [dailyTasks, setDailyTasks] = useState([
    { id: 1, title: 'Drink 2 Liters of Water', reward: 50, completed: false },
    { id: 2, title: 'Morning Run (3km)', reward: 100, completed: false },
    { id: 3, title: 'Wake up at 6:00 AM', reward: 50, completed: false },
    { id: 4, title: 'Swimming Session (30 mins)', reward: 80, completed: false },
    { id: 5, title: 'Cycling (10km Trail)', reward: 120, completed: false },
    { id: 6, title: 'Yoga: Cobra, Bridge & Fish Poses', reward: 75, completed: false }
  ]);
  // Animation states
  const [isShaking, setIsShaking] = useState(false);
  const [showDanger, setShowDanger] = useState(false);

  const handleAuthenticate = () => {
    // This is now handled by the Firebase onAuthStateChanged listener
    // Triggered when AuthGate completes signInWithPopup
  };

  const handleAssessmentComplete = (info) => {
    setUserInfo({ age: info.age, smokingDuration: info.smokingDuration, condition: info.condition, weight: info.weight });
    if (info.name) setUsername(info.name);
    setCurrentScreen('dashboard');
  };

  const handleSimulateStrike = () => {
    let penalty = 0;
    if (strikes === 0) {
      penalty = 0; // Strike 1 Warning
    } else if (strikes === 1) {
      penalty = 2.50; // Strike 2
    } else {
      penalty = 5.00; // Strike 3+
    }

    setIsShaking(true);
    setShowDanger(true);

    setTimeout(() => setIsShaking(false), 500);
    setTimeout(() => setShowDanger(false), 2000);

    setStrikes(prev => prev + 1);
    setBalance(prev => Math.max(0, prev - penalty));
    setPoints(prev => Math.max(0, prev - 150)); // Penalty loses points
  };

  const handleClaimReward = () => {
    setBalance(prev => prev + 2.50);
    setPoints(prev => prev + 500); // Reward gives points
  };

  const handleCompleteTask = (taskId) => {
    setDailyTasks(prevTasks => prevTasks.map(task => {
      if (task.id === taskId && !task.completed) {
        setPoints(p => p + task.reward);
        return { ...task, completed: true };
      }
      return task;
    }));
  };

  return (
    <div className={`relative w-full h-[100dvh] bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center overflow-hidden font-tech ${isShaking ? 'animate-shake' : ''}`}>
      <div className="absolute inset-0 bg-system-black/95 backdrop-blur-3xl z-0" />
      
      {/* Dynamic Background Noise / Particles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,238,255,0.08),transparent_70%),radial-gradient(ellipse_at_bottom_left,rgba(138,43,226,0.08),transparent_70%)] pointer-events-none z-0" />
      {/* Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_4px,rgba(255,255,255,0.02)_4px,rgba(255,255,255,0.02)_5px)] mix-blend-screen opacity-50 z-0" />

      {/* Main Mobile Frame Router */}
      <div className="absolute inset-0 max-w-md mx-auto w-full h-full sm:shadow-[0_0_50px_rgba(0,0,0,0.8)] sm:border-x border-system-blue/20 bg-black/40 backdrop-blur-sm flex flex-col z-10">
        
        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-[100] flex flex-col items-center justify-center">
            <div className="w-12 h-12 border-4 border-system-blue/20 border-t-system-blue rounded-full animate-spin mb-4" />
            <p className="text-system-blue font-tech tracking-widest animate-pulse">SYNCHRONIZING...</p>
          </div>
        )}

        {/* Scrollable Screen Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
          {currentScreen === 'auth' && !user && (
            <AuthGate 
              onSandboxLogin={handleSandboxLogin} 
              onManualLogin={handleManualLogin}
            />
          )}
          {currentScreen === 'assessment' && <Assessment onComplete={handleAssessmentComplete} initialName={username} />}
          {currentScreen === 'dashboard' && (
          <Dashboard 
            balance={points / 100} 
            strikes={strikes} 
            points={points}
            currentHours={currentHours}
            username={username}
            userPhoto={userPhoto}
            onSetPhoto={handleSetPhoto}
            setUsername={setUsername}
            userInfo={userInfo}
            dailyTasks={dailyTasks}
            onCompleteTask={handleCompleteTask}
            onSimulateStrike={handleSimulateStrike}
            onClaimReward={handleClaimReward}
            onNavigate={setCurrentScreen}
            onLogout={handleLogout}
          />
          )}
          {currentScreen === 'camera' && <CameraReport onNavigate={setCurrentScreen} />}
          {currentScreen === 'progress' && <Progress currentHours={currentHours} onNavigate={setCurrentScreen} />}
          {currentScreen === 'fame' && <HallOfFame username={username} points={points} onNavigate={setCurrentScreen} />}
          {currentScreen === 'wallet' && <Wallet balance={balance} onNavigate={setCurrentScreen} />}
        </div>
        
        {/* Persistent Bottom Mobile Navigation Area */}
        {currentScreen !== 'auth' && currentScreen !== 'assessment' && (
          <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
        )}
      </div>

      {/* Global DANGER Overlay */}
      <div className={`absolute inset-0 z-50 pointer-events-none flex flex-col items-center justify-center transition-all duration-300 ${showDanger ? 'opacity-100 backdrop-grayscale-[0.8] bg-red-900/30' : 'opacity-0'}`}>
         {/* Warning Borders */}
         {showDanger && (
           <div className="absolute inset-0 border-[8px] sm:border-[16px] border-red-600/60 shadow-[inset_0_0_150px_rgba(239,68,68,0.9)] mix-blend-screen" />
         )}
         
         <div className={`bg-red-900/90 backdrop-blur-md border-2 border-red-500 p-8 rounded-sm shadow-[0_0_100px_rgba(239,68,68,1)] flex flex-col items-center transition-transform duration-100 ${showDanger ? 'scale-100 animate-pulseNeon border-red-500' : 'scale-90'}`}>
            <AlertTriangle className="w-16 h-16 sm:w-24 sm:h-24 text-white mb-4 animate-bounce drop-shadow-[0_0_10px_currentColor]" />
            <h1 className="text-4xl sm:text-6xl font-bold font-tech text-white uppercase tracking-[0.3em] drop-shadow-[0_0_15px_rgba(0,0,0,1)] text-center">
              PENALTY
            </h1>
            <p className="text-white font-bold uppercase tracking-widest text-sm sm:text-lg mt-2 drop-shadow-[0_0_5px_currentColor]">
              Violation Detected
            </p>
         </div>
      </div>
    </div>
  );
}

export default App;
