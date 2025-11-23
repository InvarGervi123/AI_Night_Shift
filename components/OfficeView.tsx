import React from 'react';
import { GameState, GeneratedAssets, AnimatronicType } from '../types';

interface OfficeViewProps {
  gameState: GameState;
  assets: GeneratedAssets;
  onToggleDoor: (side: 'left' | 'right') => void;
  onToggleLight: (side: 'left' | 'right') => void;
  onOpenMonitor: () => void;
}

const OfficeView: React.FC<OfficeViewProps> = ({
  gameState,
  assets,
  onToggleDoor,
  onToggleLight,
  onOpenMonitor,
}) => {
  
  // Calculate vignette/darkness based on lights
  const getLightingOverlay = () => {
    if (gameState.leftLightOn || gameState.rightLightOn) return 'bg-black/10';
    return 'bg-black/60'; // Standard darkness
  };

  // Determine if an animatronic is visible at the door
  const getDoorEntity = (side: 'left' | 'right') => {
    // Logic: if light is ON and animatronic is at DOOR location
    if (side === 'left' && gameState.leftLightOn) {
       if (gameState.animatronics[AnimatronicType.BONNIE].location === 'DOOR_LEFT') {
           return assets.animatronics[AnimatronicType.BONNIE];
       }
    }
    if (side === 'right' && gameState.rightLightOn) {
       if (gameState.animatronics[AnimatronicType.CHICA].location === 'DOOR_RIGHT') {
           return assets.animatronics[AnimatronicType.CHICA];
       }
    }
    return null;
  };

  const leftEntity = getDoorEntity('left');
  const rightEntity = getDoorEntity('right');

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      
      {/* Main Office Background */}
      {assets.office && (
        <img 
            src={assets.office} 
            alt="Office" 
            className="absolute top-0 left-0 w-full h-full object-cover z-0 scale-105"
        />
      )}

      {/* Darkness Overlay (Dynamic) */}
      <div className={`absolute inset-0 pointer-events-none transition-all duration-300 ${getLightingOverlay()} z-10`}></div>

      {/* Door Visuals (Simulated by black panels sliding) */}
      <div className={`absolute top-0 left-0 h-full w-[15%] bg-gray-900 border-r-4 border-gray-700 z-20 transition-transform duration-500 ease-in-out ${gameState.leftDoorClosed ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 p-2 border border-red-500 text-red-500 text-xs font-mono">DOOR LOCKED</div>
      </div>
      <div className={`absolute top-0 right-0 h-full w-[15%] bg-gray-900 border-l-4 border-gray-700 z-20 transition-transform duration-500 ease-in-out ${gameState.rightDoorClosed ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 p-2 border border-red-500 text-red-500 text-xs font-mono">DOOR LOCKED</div>
      </div>

      {/* Animatronics at Door (Overlay) */}
      {leftEntity && (
        <div className="absolute top-1/2 left-[10%] -translate-y-1/2 w-[300px] h-[300px] z-15 pointer-events-none animate-pulse">
            <img src={leftEntity} alt="Enemy" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]" />
        </div>
      )}
      {rightEntity && (
        <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[300px] h-[300px] z-15 pointer-events-none animate-pulse">
            <img src={rightEntity} alt="Enemy" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]" />
        </div>
      )}

      {/* UI Controls - Left */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-30">
        <ControlPanel 
            label="LEFT DOOR" 
            active={gameState.leftDoorClosed} 
            color="red" 
            onClick={() => onToggleDoor('left')} 
        />
        <ControlPanel 
            label="LIGHT" 
            active={gameState.leftLightOn} 
            color="white" 
            onClick={() => onToggleLight('left')} 
        />
      </div>

      {/* UI Controls - Right */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-30">
        <ControlPanel 
            label="RIGHT DOOR" 
            active={gameState.rightDoorClosed} 
            color="red" 
            onClick={() => onToggleDoor('right')} 
        />
        <ControlPanel 
            label="LIGHT" 
            active={gameState.rightLightOn} 
            color="white" 
            onClick={() => onToggleLight('right')} 
        />
      </div>

      {/* Fan Animation (Pure CSS simulation if generated image is static) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-t from-black to-transparent z-20"></div>

      {/* Monitor Flip Button */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[400px] group z-40 cursor-pointer" onClick={onOpenMonitor}>
          <div className="w-full h-12 border-2 border-gray-500 bg-gray-800/80 group-hover:bg-gray-700/90 flex items-center justify-center text-gray-300 font-bold tracking-[0.2em] transition-all">
              <span className="group-hover:scale-110 transition-transform">SYSTEM MONITOR</span>
          </div>
      </div>

    </div>
  );
};

const ControlPanel = ({ label, active, color, onClick }: any) => (
    <button 
        onClick={onClick}
        className={`
            w-24 h-24 border-4 rounded-lg flex flex-col items-center justify-center
            transition-all duration-100 active:scale-95 shadow-lg
            ${active 
                ? `bg-${color === 'white' ? 'yellow' : 'red'}-900 border-${color === 'white' ? 'yellow' : 'red'}-500 shadow-[0_0_20px_rgba(255,0,0,0.4)]` 
                : 'bg-gray-900 border-gray-600 hover:border-gray-400'}
        `}
    >
        <div className={`w-4 h-4 rounded-full mb-2 ${active ? `bg-${color === 'white' ? 'yellow' : 'red'}-500 animate-pulse` : 'bg-black border border-gray-700'}`}></div>
        <span className={`text-sm font-bold ${active ? 'text-white' : 'text-gray-500'}`}>{label}</span>
    </button>
);

export default OfficeView;