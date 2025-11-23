import React, { useState, useEffect, useCallback } from 'react';
import { GameState, GeneratedAssets, CameraId, AnimatronicType, GamePhase } from '../types';
import { INITIAL_POWER, HOUR_LENGTH_MS, POWER_DRAIN_RATE_MS } from '../constants';
import OfficeView from './OfficeView';
import CameraSystem from './CameraSystem';

interface GameEngineProps {
  assets: GeneratedAssets;
  onGameOver: (win: boolean) => void;
}

const GameEngine: React.FC<GameEngineProps> = ({ assets, onGameOver }) => {
  const [gameState, setGameState] = useState<GameState>({
    power: INITIAL_POWER,
    time: 0,
    leftDoorClosed: false,
    rightDoorClosed: false,
    leftLightOn: false,
    rightLightOn: false,
    currentCamera: CameraId.CAM1,
    isCameraOpen: false,
    animatronics: {
      [AnimatronicType.FREDDY]: { location: CameraId.CAM1, difficulty: 2 },
      [AnimatronicType.BONNIE]: { location: CameraId.CAM1, difficulty: 3 },
      [AnimatronicType.CHICA]: { location: CameraId.CAM1, difficulty: 3 },
    },
  });

  // Power Consumption Logic
  useEffect(() => {
    let usage = 1; // Base usage (fan/computer)
    if (gameState.leftDoorClosed) usage++;
    if (gameState.rightDoorClosed) usage++;
    if (gameState.leftLightOn) usage++;
    if (gameState.rightLightOn) usage++;
    if (gameState.isCameraOpen) usage++;

    const drainInterval = setInterval(() => {
        setGameState(prev => {
            const newPower = prev.power - (0.2 * usage);
            if (newPower <= 0) {
                // Power Outage
                return { ...prev, power: 0, leftDoorClosed: false, rightDoorClosed: false, leftLightOn: false, rightLightOn: false, isCameraOpen: false };
            }
            return { ...prev, power: newPower };
        });
    }, POWER_DRAIN_RATE_MS / usage);

    return () => clearInterval(drainInterval);
  }, [gameState.leftDoorClosed, gameState.rightDoorClosed, gameState.leftLightOn, gameState.rightLightOn, gameState.isCameraOpen]);

  // Check Power Outage Game Over
  useEffect(() => {
      if (gameState.power <= 0) {
          // TODO: Play Freddy music, then jumpscare. For now, instant lose.
          // In a real implementation, we'd have a 'Blackout' phase.
      }
  }, [gameState.power]);

  // Time Progression
  useEffect(() => {
    const timeInterval = setInterval(() => {
        setGameState(prev => {
            const newTime = prev.time + 1;
            if (newTime >= 6) {
                onGameOver(true);
            }
            return { ...prev, time: newTime };
        });
    }, HOUR_LENGTH_MS);
    return () => clearInterval(timeInterval);
  }, [onGameOver]);

  // AI Movement Logic
  useEffect(() => {
    const moveInterval = setInterval(() => {
        setGameState(prev => {
            // Clone state for mutation
            const nextAnimatronics = { ...prev.animatronics };
            let jumpscare = false;

            // Helper to try move
            const tryMove = (type: AnimatronicType, path: string[]) => {
                const anim = nextAnimatronics[type];
                if (Math.random() * 20 < anim.difficulty) {
                   const currentIndex = path.indexOf(anim.location);
                   if (currentIndex < path.length - 1) {
                       // Move forward
                       anim.location = path[currentIndex + 1];
                   } else if (currentIndex === path.length - 1) {
                       // At door/attack position
                       const doorClosed = type === AnimatronicType.BONNIE ? prev.leftDoorClosed : 
                                          type === AnimatronicType.CHICA ? prev.rightDoorClosed :
                                          prev.rightDoorClosed; // Freddy comes right usually
                        
                        if (!doorClosed) {
                            jumpscare = true;
                        } else {
                            // Blocked, return to start (simplified)
                            anim.location = path[0];
                        }
                   }
                }
            };

            // Paths
            const bonniePath = [CameraId.CAM1, CameraId.CAM2, CameraId.CAM5, CameraId.CAM3, CameraId.CAM6, 'DOOR_LEFT'];
            const chicaPath = [CameraId.CAM1, CameraId.CAM2, CameraId.CAM7, CameraId.CAM4, 'DOOR_RIGHT'];
            const freddyPath = [CameraId.CAM1, CameraId.CAM2, CameraId.CAM4, CameraId.CAM8, 'DOOR_RIGHT'];

            tryMove(AnimatronicType.BONNIE, bonniePath);
            tryMove(AnimatronicType.CHICA, chicaPath);
            // Freddy moves only later
            if (prev.time >= 2) tryMove(AnimatronicType.FREDDY, freddyPath);

            if (jumpscare) {
                setTimeout(() => onGameOver(false), 500);
            }

            return { ...prev, animatronics: nextAnimatronics };
        });
    }, 5000); // AI Ticks every 5 seconds

    return () => clearInterval(moveInterval);
  }, [onGameOver]);


  return (
    <div className="relative w-full h-full bg-black text-white font-vt323">
        {/* HUD */}
        <div className="absolute top-4 left-4 z-50 text-xl border-2 border-white/20 p-2 bg-black/50">
            <div className={`${gameState.power < 20 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                POWER LEFT: {Math.floor(gameState.power)}%
            </div>
            <div>USAGE: {
                (gameState.leftDoorClosed ? 1 : 0) + 
                (gameState.rightDoorClosed ? 1 : 0) + 
                (gameState.leftLightOn ? 1 : 0) + 
                (gameState.rightLightOn ? 1 : 0) + 
                1
            }</div>
        </div>
        
        <div className="absolute top-4 right-4 z-50 text-2xl font-bold bg-black/50 p-2 border-2 border-white/20">
            {gameState.time === 0 ? '12' : gameState.time} AM
        </div>

        {gameState.isCameraOpen ? (
            <CameraSystem 
                gameState={gameState}
                assets={assets}
                onSwitchCamera={(id) => setGameState(p => ({ ...p, currentCamera: id }))}
                onClose={() => setGameState(p => ({ ...p, isCameraOpen: false }))}
            />
        ) : (
            <OfficeView 
                gameState={gameState}
                assets={assets}
                onToggleDoor={(side) => setGameState(p => side === 'left' ? { ...p, leftDoorClosed: !p.leftDoorClosed } : { ...p, rightDoorClosed: !p.rightDoorClosed })}
                onToggleLight={(side) => setGameState(p => side === 'left' ? { ...p, leftLightOn: !p.leftLightOn } : { ...p, rightLightOn: !p.rightLightOn })}
                onOpenMonitor={() => setGameState(p => ({ ...p, isCameraOpen: true }))}
            />
        )}
    </div>
  );
};

export default GameEngine;