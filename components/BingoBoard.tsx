import React, { useState } from 'react';
import { BingoTile, WinLine } from '../types';
import { ArrowRightLeft } from 'lucide-react';

interface BingoBoardProps {
  tiles: BingoTile[];
  onTileClick?: (id: number) => void;
  winningLines?: WinLine[];
  isEditing?: boolean;
  onTileSwap?: (id1: number, id2: number) => void;
  size?: 'normal' | 'small';
}

export const BingoBoard: React.FC<BingoBoardProps> = ({ 
  tiles, 
  onTileClick, 
  winningLines = [], 
  isEditing = false,
  onTileSwap,
  size = 'normal'
}) => {
  const [selectedTileId, setSelectedTileId] = useState<number | null>(null);

  const isWinningTile = (id: number) => {
    return winningLines.some(line => line.includes(id));
  };

  const handleInteraction = (id: number) => {
    if (isEditing && onTileSwap) {
      if (selectedTileId === null) {
        setSelectedTileId(id);
      } else if (selectedTileId === id) {
        setSelectedTileId(null);
      } else {
        onTileSwap(selectedTileId, id);
        setSelectedTileId(null);
      }
    } else if (onTileClick) {
      onTileClick(id);
    }
  };

  // Size configurations
  const gridGap = size === 'small' ? 'gap-1 p-1' : 'gap-2 p-3';
  const textSize = size === 'small' ? 'text-[8px] leading-none' : 'text-xs sm:text-sm md:text-base';
  const padding = size === 'small' ? 'p-1' : 'p-2';
  const checkmarkSize = size === 'small' ? 'rounded-md' : 'rounded-xl';
  const editingClass = isEditing 
    ? 'bg-indigo-900/50 border-indigo-500 border-dashed' 
    : 'bg-slate-800 border-slate-700';

  return (
    <div className={`w-full aspect-square mx-auto ${size === 'small' ? 'max-w-[150px]' : 'max-w-[400px]'}`}>
      <div className={`grid grid-cols-3 ${gridGap} rounded-2xl shadow-2xl border-4 transition-colors duration-300 ${editingClass}`}>
        
        {tiles.map((tile) => {
          const isWinner = isWinningTile(tile.id);
          const isSelected = selectedTileId === tile.id;
          
          return (
            <button
              key={tile.id}
              onClick={() => handleInteraction(tile.id)}
              disabled={!onTileClick && !isEditing}
              className={`
                relative aspect-square flex items-center justify-center ${padding} rounded-xl ${textSize} font-bold text-center select-none transition-all duration-200
                ${isEditing 
                    ? isSelected 
                        ? 'bg-bingo-accent text-white scale-95 ring-2 ring-white z-20'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600 animate-wiggle cursor-grab'
                    : tile.isMarked 
                        ? 'bg-bingo-accent text-white scale-95 shadow-inner' 
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }
                ${isWinner ? 'ring-2 ring-white animate-pulse brightness-125' : ''}
              `}
            >
                <>
                    {isEditing && isSelected && (
                        <div className="absolute -top-2 -right-2 bg-white text-bingo-accent rounded-full p-0.5 shadow-sm z-30">
                            <ArrowRightLeft className="w-3 h-3" />
                        </div>
                    )}
                    <span className="break-words overflow-hidden line-clamp-4">
                      {tile.text}
                    </span>
                </>
              
              {/* Selection Marker (Overlay) */}
              {!isEditing && tile.isMarked && (
                <div className={`absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none ${checkmarkSize}`}>
                    <div className="w-full h-full bg-black rounded-lg" />
                </div>
              )}
            </button>
          );
        })}
      </div>
      {isEditing && (
          <div className="text-center mt-4 text-indigo-300 text-sm font-medium animate-pulse">
              Tap two tiles to swap them
          </div>
      )}
    </div>
  );
};