import React, { useState, useCallback } from 'react';
import { GameState, BingoTile, Player } from './types';
import { shuffleArray, TOTAL_TILES, WIN_LINES, PRESETS } from './constants';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SetupScreen } from './components/SetupScreen';
import { ScenarioSelection } from './components/ScenarioSelection';
import { CustomBoardSetup } from './components/CustomBoardSetup';
import { BingoBoard } from './components/BingoBoard';
import { WinModal } from './components/WinModal';
import { PlayerProgress } from './components/PlayerProgress';
import { AdContainer } from './components/AdContainer';
import { RotateCcw, Users, Eye, Check, Shuffle } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.WELCOME);
  const [gameTitle, setGameTitle] = useState('Street Bingo');
  
  // Setup Data
  const [setupPlayerNames, setSetupPlayerNames] = useState<string[]>([]);

  // Game Data
  const [centralTiles, setCentralTiles] = useState<BingoTile[]>([]); // The master list (order 0-8)
  const [players, setPlayers] = useState<Player[]>([]);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0); // Only used during CUSTOMIZE
  const [winnerId, setWinnerId] = useState<string | null>(null);
  const [showPlayerProgress, setShowPlayerProgress] = useState(false);

  // Navigation Handlers
  const handleStartWelcome = () => setGameState(GameState.SETUP_PLAYERS);
  
  const handlePlayersConfirmed = (names: string[]) => {
    setSetupPlayerNames(names);
    setGameState(GameState.SETUP_SCENARIO);
  };

  const handleBackToWelcome = () => setGameState(GameState.WELCOME);
  const handleBackToPlayers = () => setGameState(GameState.SETUP_PLAYERS);
  const handleBackToScenario = () => setGameState(GameState.SETUP_SCENARIO);

  const handleScenarioSelected = (presetId: string) => {
    const preset = PRESETS.find(p => p.id === presetId);
    if (preset) {
        initializeGame(setupPlayerNames, preset.items, preset.title);
    }
  };

  const handleCustomSelected = () => setGameState(GameState.SETUP_CUSTOM);

  const handleCustomBoardConfirmed = (items: string[]) => {
    initializeGame(setupPlayerNames, items, "Custom Game");
  };

  // Core Game Initialization
  const initializeGame = (playerNames: string[], items: string[], title: string) => {
    // Ensure we have enough items
    let pool = [...items];
    if (pool.length < TOTAL_TILES) {
       const padding = Array.from({ length: TOTAL_TILES - pool.length}, (_, i) => `Item ${i}`);
       pool = [...pool, ...padding];
    }

    // 1. Create Central Board Tiles (Canonical Order)
    // We take the first 9 items (TOTAL_TILES) to form the game set.
    const gameItems = pool.slice(0, TOTAL_TILES);
    const initialCentralTiles: BingoTile[] = gameItems.map((text, index) => ({
        id: index, // Canonical ID
        text: text,
        isMarked: false,
        isFreeSpace: false
    }));
    setCentralTiles(initialCentralTiles);
    
    // 2. Create Players with SHUFFLED copies of the same tiles
    const newPlayers: Player[] = playerNames.map((name, i) => {
      // Shuffle the canonical tiles for the player
      // We map them to new objects to break reference, BUT keep the 'id' same to track them
      const shuffledTiles = shuffleArray([...initialCentralTiles]).map(t => ({...t}));
      
      return {
        id: `p-${i}-${Date.now()}`,
        name,
        tiles: shuffledTiles,
        winningLines: []
      };
    });

    setPlayers(newPlayers);
    setGameTitle(title);
    setActivePlayerIndex(0);
    setWinnerId(null);
    setShowPlayerProgress(false);
    setGameState(GameState.CUSTOMIZE);
  };

  // Customization Logic
  const handleShuffleBoard = () => {
    setPlayers(prevPlayers => {
        const newPlayers = [...prevPlayers];
        const player = { ...newPlayers[activePlayerIndex] };
        
        // Shuffle the tiles array
        player.tiles = shuffleArray([...player.tiles]);
        
        newPlayers[activePlayerIndex] = player;
        return newPlayers;
    });
  };

  const handleTileSwap = (id1: number, id2: number) => {
    setPlayers(prevPlayers => {
        const newPlayers = [...prevPlayers];
        const player = { ...newPlayers[activePlayerIndex] };
        const tiles = [...player.tiles];
        
        const idx1 = tiles.findIndex(t => t.id === id1);
        const idx2 = tiles.findIndex(t => t.id === id2);
        
        if (idx1 !== -1 && idx2 !== -1) {
            [tiles[idx1], tiles[idx2]] = [tiles[idx2], tiles[idx1]];
            player.tiles = tiles;
        }
        
        newPlayers[activePlayerIndex] = player;
        return newPlayers;
    });
  };

  const handleConfirmBoard = () => {
    if (activePlayerIndex < players.length - 1) {
        setActivePlayerIndex(prev => prev + 1);
    } else {
        setActivePlayerIndex(0);
        setGameState(GameState.PLAYING);
    }
  };

  // Gameplay Logic (Central Board)
  const handleCentralTileClick = useCallback((clickedTileId: number) => {
    if (gameState !== GameState.PLAYING) return;

    // 1. Update Central Board State
    const isNowMarked = !centralTiles.find(t => t.id === clickedTileId)?.isMarked;
    
    setCentralTiles(prev => prev.map(t => 
        t.id === clickedTileId ? { ...t, isMarked: isNowMarked } : t
    ));

    // 2. Update ALL Players
    // Since players share the same tile IDs, we update their status regardless of position
    setPlayers(prevPlayers => {
        return prevPlayers.map(player => {
            const updatedTiles = player.tiles.map(tile => 
                tile.id === clickedTileId ? { ...tile, isMarked: isNowMarked } : tile
            );

            // Check Win
            const markedIndices = updatedTiles.filter(t => t.isMarked).map(t => 
                // We need the GRID INDEX for win lines, not the Tile ID
                updatedTiles.indexOf(t)
            );
            
            const newWins: number[][] = [];
            for (const line of WIN_LINES) {
                if (line.every(gridIndex => markedIndices.includes(gridIndex))) {
                    newWins.push(line);
                }
            }
            
            const winningTileIds = newWins.map(line => line.map(gridIdx => updatedTiles[gridIdx].id));

            // If new win detected
            if (winningTileIds.length > 0 && player.winningLines.length === 0) {
                setWinnerId(player.id);
                setGameState(GameState.WON);
            }

            return {
                ...player,
                tiles: updatedTiles,
                winningLines: winningTileIds
            };
        });
    });
  }, [gameState, centralTiles]);

  const handleKeepPlaying = () => {
    setGameState(GameState.PLAYING);
    setWinnerId(null);
  };

  const handleRestart = () => {
    setGameState(GameState.WELCOME);
    setPlayers([]);
    setCentralTiles([]);
    setWinnerId(null);
  };

  // Render Helpers
  const currentPlayer = players[activePlayerIndex];
  const isSetupPhase = [
    GameState.WELCOME, 
    GameState.SETUP_PLAYERS, 
    GameState.SETUP_SCENARIO, 
    GameState.SETUP_CUSTOM
  ].includes(gameState);

  return (
    <div className="h-screen w-screen overflow-hidden bg-bingo-dark font-sans text-slate-100 flex flex-col">
      
      {/* Header - Adds Top Safe Area Padding */}
      {!isSetupPhase && (
        <header className="px-4 py-3 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 border-b border-slate-800 flex items-center justify-between safe-top shrink-0">
            <button 
                onClick={handleRestart}
                className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
            >
                <RotateCcw className="w-5 h-5" />
            </button>
            
            <h1 className="font-bold text-base truncate text-slate-200">{gameTitle}</h1>

            {gameState === GameState.PLAYING ? (
                 <button 
                 onClick={() => setShowPlayerProgress(true)}
                 className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors text-bingo-secondary relative"
             >
                 <Users className="w-5 h-5" />
                 <span className="absolute -top-1 -right-1 bg-bingo-accent text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                     {players.length}
                 </span>
             </button>
            ) : (
                <div className="w-9"></div> /* Spacer */
            )}
        </header>
      )}

      {/* Main Content Area - Scrollable */}
      <main className={`flex-grow flex flex-col overflow-y-auto overflow-x-hidden ${isSetupPhase ? 'safe-top' : ''}`}>
        {gameState === GameState.WELCOME && (
            <WelcomeScreen onStart={handleStartWelcome} />
        )}
        
        {gameState === GameState.SETUP_PLAYERS && (
            <SetupScreen 
                onNext={handlePlayersConfirmed} 
                onBack={handleBackToWelcome}
            />
        )}

        {gameState === GameState.SETUP_SCENARIO && (
            <ScenarioSelection 
                onSelectPreset={handleScenarioSelected}
                onSelectCustom={handleCustomSelected}
                onBack={handleBackToPlayers}
            />
        )}

        {gameState === GameState.SETUP_CUSTOM && (
            <CustomBoardSetup 
                onConfirm={handleCustomBoardConfirmed}
                onBack={handleBackToScenario}
            />
        )}

        {gameState === GameState.CUSTOMIZE && (
          <div className="flex-grow flex flex-col items-center justify-start p-4 sm:p-6 gap-6 relative max-w-xl mx-auto w-full">
            <div className="text-center space-y-1 animate-pop">
                <h2 className="text-2xl font-bold text-white">
                    {currentPlayer.name}'s Turn
                </h2>
                <p className="text-slate-400 text-sm">
                    Drag or swap to arrange your secret board.
                </p>
            </div>

            <div className="w-full">
                <BingoBoard 
                    tiles={currentPlayer.tiles} 
                    onTileClick={() => {}} 
                    isEditing={true}
                    onTileSwap={handleTileSwap}
                />
            </div>

            <div className="flex gap-4 w-full max-w-[400px] mt-auto">
                <button 
                    onClick={handleShuffleBoard}
                    className="flex-1 bg-slate-800 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors"
                >
                    <Shuffle className="w-5 h-5" />
                    Shuffle
                </button>
                <button 
                    onClick={handleConfirmBoard}
                    className="flex-1 bg-bingo-secondary text-bingo-dark py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-cyan-400 transition-colors shadow-lg hover:scale-[1.02] active:scale-95"
                >
                    <Check className="w-5 h-5" />
                    {activePlayerIndex < players.length - 1 ? 'Next Player' : 'Start Game'}
                </button>
            </div>
          </div>
        )}

        {gameState === GameState.PLAYING && (
             <div className="flex-grow flex flex-col items-center justify-start p-4 gap-6 relative max-w-xl mx-auto w-full animate-pop">
                 <div className="text-center">
                    <h2 className="text-2xl font-bold text-white">Game On!</h2>
                    <p className="text-slate-400 text-sm">Tap items as you see them.</p>
                </div>
                
                <div className="w-full">
                    <div className="bg-slate-800/50 rounded-3xl p-2">
                        <BingoBoard 
                            tiles={centralTiles} 
                            onTileClick={handleCentralTileClick} 
                        />
                    </div>
                </div>

                <div className="text-slate-500 text-sm text-center max-w-xs">
                    This board controls the game. Marks are applied to everyone's secret boards.
                </div>

                <button 
                    onClick={() => setShowPlayerProgress(true)}
                    className="mt-auto mb-4 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-full text-bingo-secondary font-bold transition-colors"
                >
                    <Eye className="w-4 h-4" />
                    Peek at Player Boards
                </button>
             </div>
        )}

        {/* Won State background view */}
        {gameState === GameState.WON && (
            <div className="flex-grow flex items-center justify-center">
                 <div className="opacity-20 pointer-events-none">
                    <BingoBoard tiles={centralTiles} onTileClick={() => {}} />
                 </div>
            </div>
        )}
      </main>

      {/* Ad Banner Section - Fixed at Bottom */}
      <AdContainer />

      {/* Modals / Overlays */}
      {showPlayerProgress && (
          <PlayerProgress players={players} onClose={() => setShowPlayerProgress(false)} />
      )}

      {gameState === GameState.WON && winnerId && (
        <WinModal 
            winnerName={players.find(p => p.id === winnerId)?.name}
            onClose={handleKeepPlaying} 
            onRestart={handleRestart} 
        />
      )}

    </div>
  );
};

export default App;