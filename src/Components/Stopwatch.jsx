import React, { useState, useEffect, useRef } from 'react';

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);

    return (
      <div className="flex justify-center items-baseline font-mono tabular-nums">
        <span className="text-6xl md:text-8xl font-thin tracking-tight">
          {minutes.toString().padStart(2, '0')}:
          {seconds.toString().padStart(2, '0')}
        </span>
        <span className="text-3xl md:text-4xl font-light text-cyan-500/80 ml-2">
          {centiseconds.toString().padStart(2, '0')}
        </span>
      </div>
    );
  };

  const handleReset = () => {
    setTime(0);
    setLaps([]);
    setIsRunning(false);
  };

  const handleLap = () => {
    setLaps([{ id: Date.now(), timestamp: time }, ...laps]);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-4 text-slate-100 selection:bg-cyan-500/30">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-md z-10">
        {/* Main Card */}
        <div className="bg-slate-900/40 backdrop-blur-2xl border border-white/5 rounded-[3rem] p-10 shadow-2xl shadow-black/50">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-500">Precision Timer</span>
            <div className={`h-2 w-2 rounded-full ${isRunning ? 'bg-cyan-500 animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.8)]' : 'bg-slate-700'}`} />
          </div>

          {/* Time Display */}
          <div className={`transition-all duration-500 transform ${isRunning ? 'scale-110' : 'scale-100'} mb-16`}>
            {formatTime(time)}
          </div>

          {/* Controls */}
          <div className="grid grid-cols-3 gap-6 items-center">
            <button
              onClick={handleReset}
              className="group flex flex-col items-center gap-2 outline-none"
            >
              <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center group-hover:bg-slate-700 transition-colors border border-white/5">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Reset</span>
            </button>

            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`h-20 w-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl border-4 ${
                isRunning 
                ? "bg-transparent border-red-500/20 text-red-500 hover:bg-red-500/10" 
                : "bg-cyan-500 border-cyan-400 text-slate-950 hover:shadow-cyan-500/20 hover:scale-105"
              }`}
            >
              {isRunning ? (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
              ) : (
                <svg className="w-8 h-8 translate-xl-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>

            <button
              onClick={handleLap}
              disabled={!isRunning && time === 0}
              className="group flex flex-col items-center gap-2 outline-none disabled:opacity-20 transition-opacity"
            >
              <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center group-hover:bg-slate-700 transition-colors border border-white/5">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Lap</span>
            </button>
          </div>
        </div>

        {/* Laps Section */}
        <div className="mt-8 px-4 h-56 overflow-y-auto scrollbar-hide">
          {laps.length > 0 ? (
            <div className="space-y-2">
              {laps.map((lap, index) => (
                <div 
                  key={lap.id} 
                  className="flex justify-between items-center p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] animate-in fade-in slide-in-from-top-4 duration-300"
                >
                  <span className="text-xs font-bold text-slate-500 tracking-tighter uppercase">Lap {laps.length - index}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-slate-200">{Math.floor(lap.timestamp / 60000).toString().padStart(2, '0')}:{Math.floor((lap.timestamp % 60000) / 1000).toString().padStart(2, '0')}</span>
                    <span className="font-mono text-xs text-cyan-500">.{Math.floor((lap.timestamp % 1000) / 10).toString().padStart(2, '0')}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-2">
              <div className="w-8 h-[1px] bg-slate-800" />
              <span className="text-[10px] uppercase tracking-widest font-medium">Ready to record</span>
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Stopwatch;