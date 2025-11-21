import React, { useState } from 'react';
import { MAX_PLAYERS } from '../constants';
import { Plus, X, Users, ArrowRight } from 'lucide-react';

interface SetupScreenProps {
  onNext: (playerNames: string[]) => void;
  onBack: () => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ onNext, onBack }) => {
  const [playerNames, setPlayerNames] = useState<string[]>(['Player 1']);
  const [newPlayerName, setNewPlayerName] = useState('');

  const handleAddPlayer = () => {
    if (newPlayerName.trim() && playerNames.length < MAX_PLAYERS) {
      setPlayerNames([...playerNames, newPlayerName.trim()]);
      setNewPlayerName('');
    }
  };

  const handleRemovePlayer = (index: number) => {
    if (playerNames.length > 1) {
      setPlayerNames(playerNames.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 flex flex-col gap-8 animate-pop">
       <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">Who is playing?</h2>
        <p className="text-slate-400 text-sm">Add everyone who wants to join.</p>
      </div>

      {/* Players Section */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4 text-slate-300">
            <Users className="w-5 h-5 text-bingo-secondary" />
            <h2 className="font-bold text-sm uppercase tracking-wider">Players ({playerNames.length})</h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {playerNames.map((name, index) => (
            <div key={index} className="flex items-center gap-2 bg-slate-700 text-white px-3 py-1.5 rounded-lg text-sm animate-pop">
              <span className="font-semibold">{name}</span>
              {playerNames.length > 1 && (
                <button onClick={() => handleRemovePlayer(index)} className="text-slate-400 hover:text-red-400">
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>

        {playerNames.length < MAX_PLAYERS && (
          <div className="flex gap-2">
            <input 
              type="text" 
              value={newPlayerName}
              onChange={(e) => setNewPlayerName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddPlayer()}
              placeholder="Enter name..." 
              className="flex-1 bg-slate-900 border border-slate-600 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-bingo-secondary"
              autoFocus
            />
            <button 
              onClick={handleAddPlayer}
              disabled={!newPlayerName.trim()}
              className="bg-slate-700 hover:bg-bingo-secondary hover:text-slate-900 text-white p-3 rounded-xl transition-colors disabled:opacity-50 disabled:hover:bg-slate-700 disabled:hover:text-white"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-4 mt-auto">
          <button 
            onClick={onBack}
            className="px-6 py-3 rounded-xl font-bold text-slate-400 hover:bg-slate-800 transition-colors"
          >
            Back
          </button>
          <button 
            onClick={() => onNext(playerNames)}
            className="flex-1 bg-white text-bingo-dark py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors shadow-lg"
          >
            Next
            <ArrowRight className="w-5 h-5" />
          </button>
      </div>
    </div>
  );
};