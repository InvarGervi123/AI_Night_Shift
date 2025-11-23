import React from 'react';
import { CameraId, GameState, GeneratedAssets, AnimatronicType } from '../types';

interface CameraSystemProps {
  gameState: GameState;
  assets: GeneratedAssets;
  onSwitchCamera: (id: string) => void;
  onClose: () => void;
}

const CameraSystem: React.FC<CameraSystemProps> = ({ gameState, assets, onSwitchCamera, onClose }) => {
  const currentCamImage = assets.cameras[gameState.currentCamera];
  
  // Check which animatronics are in the current camera
  const visibleAnimatronics = Object.entries(gameState.animatronics)
    .filter(([_, data]) => data.location === gameState.currentCamera)
    .map(([type]) => type);

  return (
    <div className="absolute inset-0 z-50 bg-black flex flex-col p-4 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="flex justify-between items-start mb-2 z-10">
        <div className="flex flex-col">
            <span className="text-xl animate-pulse text-red-600 font-bold tracking-widest">RECORDING</span>
            <span className="text-white text-3xl font-mono">{gameState.currentCamera}</span>
        </div>
        <div className="text-right">
            <div className="text-white text-lg">NIGHT 1</div>
            <div className="text-white text-lg">{gameState.time === 0 ? '12' : gameState.time} AM</div>
        </div>
      </div>

      {/* Main Feed */}
      <div className="flex-1 relative border-2 border-gray-700 bg-gray-900 overflow-hidden mb-32">
        {/* Static Overlay */}
        <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-10 pointer-events-none mix-blend-overlay z-20"></div>
        
        {/* Camera Image */}
        {currentCamImage && (
            <img src={currentCamImage} className="w-full h-full object-cover opacity-80" alt="Feed" />
        )}

        {/* Animatronics Overlay (Composite) */}
        {visibleAnimatronics.map((animType, idx) => (
             <div key={animType} 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-2/3 pointer-events-none z-10"
                  style={{ 
                      mixBlendMode: 'hard-light',
                      opacity: 0.8,
                      filter: 'contrast(1.2) brightness(0.8) sepia(0.5)' 
                  }}
             >
                 <img 
                    src={assets.animatronics[animType]} 
                    alt={animType} 
                    className="w-full h-full object-contain"
                 />
             </div>
        ))}
        
        {/* Map UI Overlay (Bottom Right) */}
        <div className="absolute bottom-4 right-4 w-64 h-48 bg-black/80 border border-green-800 p-2 grid grid-cols-3 gap-1 z-30">
            {Object.entries(CameraId).map(([id, name]) => (
                <button
                    key={id}
                    onClick={() => onSwitchCamera(name)}
                    className={`
                        text-[10px] border leading-none flex items-center justify-center p-1
                        ${gameState.currentCamera === name 
                            ? 'bg-green-700 text-white border-green-400' 
                            : 'bg-black text-green-700 border-green-900 hover:bg-green-900'}
                    `}
                >
                    {id.replace('CAM', 'CAM ')}
                </button>
            ))}
        </div>
      </div>

      {/* Close Button */}
      <div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[400px] h-12 border-2 border-white bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer text-white font-bold tracking-widest z-50 backdrop-blur-sm"
        onClick={onClose}
      >
        CLOSE MONITOR
      </div>
    </div>
  );
};

export default CameraSystem;