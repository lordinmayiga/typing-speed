import React from 'react';
import { useTypingStore, DataStream } from '../store';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Terminal, Hash, Code, Type } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const DataStreamSelector: React.FC = () => {
  const { selectedStreams, toggleStream, isFinished, startTest } = useTypingStore();

  const streams: { id: DataStream; label: string; icon: React.ReactNode }[] = [
    { id: 'lowercase', label: 'Alpha', icon: <Type size={16} /> },
    { id: 'mixed', label: 'Mixed', icon: <Terminal size={16} /> },
    { id: 'code', label: 'Code', icon: <Code size={16} /> },
    { id: 'numeric', label: 'Numeric', icon: <Hash size={16} /> },
  ];

  return (
    <div className="flex flex-wrap gap-4 justify-center mb-8">
      {streams.map((stream) => (
        <button
          key={stream.id}
          onClick={() => toggleStream(stream.id)}
          disabled={isFinished}
          className={cn(
            "flex items-center gap-2 px-4 py-2 border transition-all duration-200 uppercase text-xs tracking-widest",
            selectedStreams.includes(stream.id)
              ? "bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)]"
              : "bg-transparent border-cyber-cyan/30 text-cyber-cyan/50 hover:border-cyber-cyan/60 hover:text-cyber-cyan/80"
          )}
        >
          {stream.icon}
          {stream.label}
        </button>
      ))}
    </div>
  );
};
