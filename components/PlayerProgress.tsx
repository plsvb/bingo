import React from 'react';
import { Player } from '../types';
import { BingoBoard } from './BingoBoard';
import { X } from 'lucide-react';

interface PlayerProgressProps {
  players: Player[];
  onClose: () => void;
}

export const PlayerProgress: React.FC<PlayerProgressProps> = ({ players, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/95 backdrop-blur-sm flex flex-col animate-pop">
      <div className="p-4 flex items-center justify-between border-b border-slate-800 bg-slate-900 sticky top-0 z-10">
        <h2 className="text-xl font-bold text-white">Player Boards</h2>
        <button 
          onClick={onClose}
          className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 gap-6 pb-10">
          {players.map((player) => (
            <div key={player.id} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                 <span className="font-bold text-sm text-white truncate">{player.name}</span>
                 {player.winningLines.length > 0 && <span className="text-xs bg-yellow-500 text-black px-1.5 rounded font-bold">WIN</span>}
              </div>
              <BingoBoard 
                tiles={player.tiles} 
                winningLines={player.winningLines}
                size="small"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};