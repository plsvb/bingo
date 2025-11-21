import React from 'react';
import { PRESETS } from '../constants';
import { Play, PenTool } from 'lucide-react';

interface ScenarioSelectionProps {
  onSelectPreset: (id: string) => void;
  onSelectCustom: () => void;
  onBack: () => void;
}

export const ScenarioSelection: React.FC<ScenarioSelectionProps> = ({ onSelectPreset, onSelectCustom, onBack }) => {
  return (
    <div className="w-full max-w-md mx-auto p-6 flex flex-col gap-6 animate-pop pb-20">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">Choose a Scene</h2>
        <p className="text-slate-400 text-sm">Select a preset or create your own board.</p>
      </div>

      <div className="space-y-3">
        {/* Custom Option */}
        <button
            onClick={onSelectCustom}
            className="w-full text-left bg-gradient-to-r from-bingo-accent/20 to-purple-900/20 hover:from-bingo-accent/30 hover:to-purple-900/30 border border-bingo-accent/50 hover:border-bingo-accent p-5 rounded-xl transition-all group active:scale-95"
        >
            <div className="flex justify-between items-center">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
                <PenTool className="w-5 h-5 text-bingo-accent" />
                Create Empty Board
            </h3>
            </div>
            <p className="text-sm text-slate-400 mt-1">Write your own 9 items. Great for inside jokes.</p>
        </button>

        <div className="flex items-center gap-2 mt-4 mb-2 px-1">
            <div className="w-1 h-4 bg-slate-600 rounded-full"></div>
            <h2 className="font-bold text-slate-400 text-xs uppercase tracking-wider">Presets</h2>
        </div>
        
        {PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset.id)}
              className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-bingo-secondary p-4 rounded-xl transition-all group active:scale-95"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-200 group-hover:text-bingo-secondary transition-colors">
                  {preset.title}
                </h3>
                <Play className="w-4 h-4 text-slate-500 group-hover:text-bingo-secondary" />
              </div>
              <p className="text-xs text-slate-500 mt-1">{preset.description}</p>
            </button>
        ))}
      </div>
      
      <button 
        onClick={onBack}
        className="mt-4 px-6 py-3 rounded-xl font-bold text-slate-400 hover:bg-slate-800 transition-colors w-full"
      >
        Back
      </button>
    </div>
  );
};