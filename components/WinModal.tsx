import React from 'react';
import { Trophy, RotateCcw } from 'lucide-react';

interface WinModalProps {
  winnerName?: string;
  onClose: () => void;
  onRestart: () => void;
}

export const WinModal: React.FC<WinModalProps> = ({ winnerName, onClose, onRestart }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-pop">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-slate-900 border border-bingo-accent/50 rounded-3xl p-8 w-full max-w-sm relative z-10 shadow-[0_0_50px_rgba(236,72,153,0.3)] text-center">
        
        <div className="w-20 h-20 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
            <Trophy className="w-10 h-10 text-white fill-white/20" />
        </div>

        <h2 className="text-4xl font-black text-white mb-2 tracking-tight uppercase italic">
            BINGO!
        </h2>
        <p className="text-slate-400 mb-8">
            <span className="text-bingo-secondary font-bold text-xl block mb-1">{winnerName || "Someone"}</span>
            spotted the weirdos first!
        </p>

        <div className="flex flex-col gap-3">
            <button 
                onClick={onClose}
                className="w-full py-3 rounded-xl font-bold bg-slate-700 hover:bg-slate-600 text-white transition-colors"
            >
                Keep Playing
            </button>
            <button 
                onClick={onRestart}
                className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-bingo-accent to-pink-600 text-white shadow-lg flex items-center justify-center gap-2"
            >
                <RotateCcw className="w-4 h-4" />
                New Game
            </button>
        </div>
      </div>
    </div>
  );
};