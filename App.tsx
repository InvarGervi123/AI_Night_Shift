import React, { useState } from 'react';
import AssetGenerator from './components/AssetGenerator';
import GameEngine from './components/GameEngine';
import { GamePhase, GeneratedAssets } from './types';

const App: React.FC = () => {
  const [phase, setPhase] = useState<GamePhase>(GamePhase.SETUP);
  const [assets, setAssets] = useState<GeneratedAssets | null>(null);

  const handleAssetsGenerated = (generated: GeneratedAssets) => {
    setAssets(generated);
    setPhase(GamePhase.PLAYING);
  };

  const handleGameOver = (win: boolean) => {
    setPhase(win ? GamePhase.WIN : GamePhase.GAMEOVER);
  };

  return (
    <div className="w-full h-screen bg-black text-white overflow-hidden font-mono relative">
      <div className="scanlines"></div>
      <div className="crt-flicker"></div>

      {phase === GamePhase.SETUP && (
        <AssetGenerator onComplete={handleAssetsGenerated} />
      )}

      {phase === GamePhase.PLAYING && assets && (
        <GameEngine assets={assets} onGameOver={handleGameOver} />
      )}

      {phase === GamePhase.GAMEOVER && (
        <div className="flex flex-col items-center justify-center h-full bg-black z-50">
            <h1 className="text-9xl text-red-600 font-bold animate-bounce mb-8">GAME OVER</h1>
            <img 
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Z0ZWF4ZTV4ZTV4ZTV4ZTV4ZTV4ZTV4ZTV4ZTV4ZTV4ZTV4ZTV4ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/3o7TKSjRrfIPjeiVyM/giphy.gif" 
                alt="Static" 
                className="w-full h-full absolute opacity-20 object-cover pointer-events-none"
            />
            <button 
                onClick={() => setPhase(GamePhase.PLAYING)} 
                className="z-10 px-8 py-4 border-2 border-white hover:bg-white hover:text-black transition-colors text-2xl uppercase"
            >
                Try Again
            </button>
        </div>
      )}

      {phase === GamePhase.WIN && (
        <div className="flex flex-col items-center justify-center h-full bg-black z-50">
            <h1 className="text-6xl text-white font-bold mb-4">6:00 AM</h1>
            <p className="text-xl text-gray-400 mb-8">You survived the night shift.</p>
            <div className="text-sm text-green-500 font-mono">
                Paycheck: $120.00
            </div>
            <button 
                onClick={() => window.location.reload()} 
                className="mt-12 px-8 py-4 border-2 border-white hover:bg-white hover:text-black transition-colors text-xl uppercase"
            >
                Next Night
            </button>
        </div>
      )}
    </div>
  );
};

export default App;