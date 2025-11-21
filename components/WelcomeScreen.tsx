import React from 'react';
import { Play } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center space-y-12 animate-pop">
      <div className="space-y-4">
        <div className="inline-block p-4 rounded-3xl bg-slate-800 border border-slate-700 shadow-2xl mb-4 transform -rotate-6">
            <div className="grid grid-cols-2 gap-1">
                <div className="w-6 h-6 bg-bingo-accent rounded-md"></div>
                <div className="w-6 h-6 bg-bingo-secondary rounded-md"></div>
                <div className="w-6 h-6 bg-bingo-highlight rounded-md"></div>
                <div className="w-6 h-6 bg-slate-600 rounded-md"></div>
            </div>
        </div>
        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-bingo-accent via-purple-500 to-bingo-secondary tracking-tighter">
          STREET<br/>BINGO
        </h1>
        <p className="text-slate-400 text-lg max-w-xs mx-auto font-medium">
          The ultimate people-watching game for you and your friends.
        </p>
      </div>

      <button 
        onClick={onStart}
        className="group relative flex items-center justify-center gap-3 bg-white text-bingo-dark px-10 py-5 rounded-full font-black text-xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)]"
      >
        <Play className="w-6 h-6 fill-bingo-dark" />
        START GAME
      </button>
      
      <div className="text-slate-600 text-xs font-mono uppercase tracking-widest">
        v1.0 • No Account Required
      </div>
    </div>
  );
};