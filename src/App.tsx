import React, { useEffect } from 'react';
import { useTypingStore } from './store';
import { generateText } from './constants';
import { TypingArea } from './components/TypingArea';
import { DataStreamSelector } from './components/DataStreamSelector';
import { StatsModal } from './components/StatsModal';
import { Activity, Cpu, Shield, Wifi } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const { 
    startTest, 
    selectedStreams, 
    wpm, 
    accuracy, 
    isActive, 
    isFinished 
  } = useTypingStore();

  useEffect(() => {
    const initialText = generateText(selectedStreams);
    startTest(initialText);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* CRT Effects */}
      <div className="crt-overlay" />
      <div className="scanline" />
      <div className="vignette" />

      {/* Header / Mission Control */}
      <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-start z-40">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-vt tracking-tighter text-cyber-cyan glow-cyan flex items-center gap-2">
            <Cpu size={20} className="animate-pulse" />
            CYBER-KEY <span className="text-xs opacity-50 font-mono">v2.0.77</span>
          </h1>
          <div className="flex gap-4 text-[10px] text-cyber-cyan/40 uppercase tracking-widest">
            <span className="flex items-center gap-1"><Wifi size={10} /> Uplink: Active</span>
            <span className="flex items-center gap-1"><Shield size={10} /> Encryption: AES-256</span>
          </div>
        </div>

        <div className="flex gap-8">
          <div className="text-right">
            <div className="text-[10px] text-cyber-cyan/40 uppercase tracking-widest mb-1">Velocity</div>
            <div className="text-3xl font-vt text-cyber-cyan glow-cyan leading-none">
              {wpm} <span className="text-xs">WPM</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-cyber-cyan/40 uppercase tracking-widest mb-1">Precision</div>
            <div className="text-3xl font-vt text-cyber-cyan glow-cyan leading-none">
              {Math.round(accuracy)}%
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <DataStreamSelector />
          <div className="flex justify-center">
            <TypingArea />
          </div>
        </motion.div>

        {/* Footer Info */}
        <div className="mt-12 flex gap-12 text-[10px] text-cyber-cyan/30 uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <Activity size={12} />
            System Load: {(Math.random() * 10 + 2).toFixed(1)}%
          </div>
          <div>
            Status: {isActive ? 'TRANSMITTING' : isFinished ? 'COMPLETED' : 'IDLE'}
          </div>
          <div className="hidden md:block">
            Location: Sector 7G
          </div>
        </div>
      </main>

      {/* Stats Modal */}
      <StatsModal />

      {/* Decorative Side Rails */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 opacity-20">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="w-1 h-8 bg-cyber-cyan" />
        ))}
      </div>
      <div className="fixed right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 opacity-20">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="w-1 h-8 bg-cyber-cyan" />
        ))}
      </div>
    </div>
  );
}
