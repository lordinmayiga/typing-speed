import React from 'react';
import { useTypingStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Activity, Target, Zap } from 'lucide-react';
import { generateText } from '../constants';

export const StatsModal: React.FC = () => {
  const { 
    isFinished, 
    wpm, 
    accuracy, 
    stumbledKeys, 
    startTest, 
    selectedStreams 
  } = useTypingStore();

  if (!isFinished) return null;

  const handleRestart = () => {
    const newText = generateText(selectedStreams);
    startTest(newText);
  };

  const sortedStumbles = Object.entries(stumbledKeys)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="w-full max-w-2xl bg-black border-2 border-cyber-cyan p-8 relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-cyber-cyan/30" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-cyber-cyan/30" />
          
          <h2 className="text-4xl font-vt text-cyber-cyan mb-8 uppercase tracking-tighter glow-cyan">
            Mission Report: Success
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-4 border border-cyber-cyan/30 bg-cyber-cyan/5">
              <div className="flex items-center gap-2 text-cyber-cyan/60 text-xs uppercase mb-1">
                <Zap size={14} /> Velocity
              </div>
              <div className="text-4xl font-vt text-cyber-cyan">
                {wpm} <span className="text-sm">WPM</span>
              </div>
            </div>

            <div className="p-4 border border-cyber-cyan/30 bg-cyber-cyan/5">
              <div className="flex items-center gap-2 text-cyber-cyan/60 text-xs uppercase mb-1">
                <Target size={14} /> Precision
              </div>
              <div className="text-4xl font-vt text-cyber-cyan">
                {Math.round(accuracy)}%
              </div>
            </div>

            <div className="p-4 border border-cyber-cyan/30 bg-cyber-cyan/5">
              <div className="flex items-center gap-2 text-cyber-cyan/60 text-xs uppercase mb-1">
                <Activity size={14} /> Status
              </div>
              <div className="text-4xl font-vt text-cyber-cyan">
                OPTIMAL
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-cyber-cyan/60 text-xs uppercase mb-4 tracking-widest">
              Interference Heatmap (Top Stumbles)
            </h3>
            <div className="flex flex-wrap gap-4">
              {sortedStumbles.length > 0 ? (
                sortedStumbles.map(([key, count]) => (
                  <div key={key} className="flex flex-col items-center">
                    <div className="w-12 h-12 border border-cyber-red/50 bg-cyber-red/10 flex items-center justify-center text-cyber-red glow-red text-xl mb-1">
                      {key === ' ' ? '␣' : key}
                    </div>
                    <span className="text-[10px] text-cyber-red/60">{count}x</span>
                  </div>
                ))
              ) : (
                <div className="text-cyber-green/60 text-sm italic">
                  No interference detected. Perfect execution.
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="w-full py-4 bg-cyber-cyan text-black font-bold uppercase tracking-[0.3em] hover:bg-white transition-colors flex items-center justify-center gap-3 group"
          >
            <RefreshCw className="group-hover:rotate-180 transition-transform duration-500" />
            Re-Initialize Uplink
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
