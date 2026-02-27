import React, { useEffect, useRef } from 'react';
import { useTypingStore } from '../store';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const TypingArea: React.FC = () => {
  const { targetText, userInput, updateInput, isFinished } = useTypingStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isFinished) {
      inputRef.current?.focus();
    }
  }, [isFinished, targetText]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      // Reset logic could go here
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isFinished) {
      updateInput(e.target.value);
    }
  };

  const renderChar = (char: string, index: number) => {
    const userChar = userInput[index];
    const isCurrent = index === userInput.length;
    
    let status: 'pending' | 'correct' | 'incorrect' = 'pending';
    if (userChar !== undefined) {
      status = userChar === char ? 'correct' : 'incorrect';
    }

    return (
      <span
        key={index}
        className={cn(
          "relative inline-block transition-all duration-75",
          status === 'pending' && "opacity-30",
          status === 'correct' && "text-cyber-cyan glow-cyan",
          status === 'incorrect' && "text-cyber-red glow-red glitch",
          isCurrent && "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyber-cyan after:animate-pulse"
        )}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    );
  };

  return (
    <div 
      className="relative w-full max-w-4xl p-8 bg-black/40 border border-cyber-cyan/20 rounded-lg backdrop-blur-sm cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        type="text"
        className="absolute inset-0 opacity-0 cursor-default"
        value={userInput}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        autoFocus
      />
      
      <div className="text-2xl md:text-3xl leading-relaxed tracking-wider select-none break-words">
        {targetText.split('').map((char, i) => renderChar(char, i))}
      </div>
      
      {!userInput && !isFinished && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-cyber-cyan/40 animate-pulse pointer-events-none uppercase tracking-[0.5em] text-sm">
          Initialize Data Stream...
        </div>
      )}
    </div>
  );
};
