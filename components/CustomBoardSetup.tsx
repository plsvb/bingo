import React, { useState } from 'react';
import { BOARD_SIZE } from '../constants';
import { Check, ArrowLeft } from 'lucide-react';

interface CustomBoardSetupProps {
  onConfirm: (items: string[]) => void;
  onBack: () => void;
}

export const CustomBoardSetup: React.FC<CustomBoardSetupProps> = ({ onConfirm, onBack }) => {
  const [items, setItems] = useState<string[]>(Array(BOARD_SIZE * BOARD_SIZE).fill(''));

  const handleChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
  };

  const isValid = items.every(item => item.trim().length > 0);

  return (
    <div className="w-full max-w-md mx-auto p-4 flex flex-col h-full animate-pop">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white">Fill the Board</h2>
        <p className="text-slate-400 text-sm">Enter 9 things to look for.</p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {items.map((item, index) => (
          <textarea
            key={index}
            value={item}
            onChange={(e) => handleChange(index, e.target.value)}
            placeholder={`Item ${index + 1}`}
            className="aspect-square w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-sm text-white focus:border-bingo-secondary focus:ring-1 focus:ring-bingo-secondary focus:outline-none resize-none text-center flex items-center justify-center"
            maxLength={35}
          />
        ))}
      </div>

      <div className="flex gap-4 mt-auto pb-4">
          <button 
            onClick={onBack}
            className="px-6 py-3 rounded-xl font-bold text-slate-400 hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => isValid && onConfirm(items)}
            disabled={!isValid}
            className="flex-1 bg-bingo-secondary text-bingo-dark py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-cyan-400 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Check className="w-5 h-5" />
            Create Board
          </button>
      </div>
    </div>
  );
};