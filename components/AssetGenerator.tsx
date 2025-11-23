import React, { useState, useEffect } from 'react';
import { CameraId, AnimatronicType, GeneratedAssets } from '../types';
import { PROMPTS, ROOM_DESCRIPTIONS, ANIMATRONIC_DESCRIPTIONS } from '../constants';
import { generateImage } from '../services/gemini';

interface AssetGeneratorProps {
  onComplete: (assets: GeneratedAssets) => void;
}

const AssetGenerator: React.FC<AssetGeneratorProps> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const totalAssets = 1 + Object.keys(CameraId).length + Object.keys(AnimatronicType).length;

  const addLog = (msg: string) => setLogs(prev => [...prev, `> ${msg}`]);

  const startGeneration = async () => {
    setIsGenerating(true);
    const assets: GeneratedAssets = {
      office: null,
      cameras: {},
      animatronics: {},
    };

    let completed = 0;
    const updateProgress = () => setProgress(Math.round((++completed / totalAssets) * 100));

    try {
      // 1. Generate Office
      addLog("Initializing Office Simulation...");
      assets.office = await generateImage(PROMPTS.OFFICE);
      updateProgress();
      addLog("Office loaded.");

      // 2. Generate Cameras
      for (const [key, name] of Object.entries(CameraId)) {
        addLog(`Connecting to ${name}...`);
        const prompt = `${PROMPTS.ROOM_BASE} Room: ${name}. Description: ${ROOM_DESCRIPTIONS[name]}`;
        assets.cameras[name] = await generateImage(prompt);
        updateProgress();
      }

      // 3. Generate Animatronics
      for (const [key, name] of Object.entries(AnimatronicType)) {
        addLog(`Detecting entity signature: ${name}...`);
        const prompt = `${PROMPTS.ANIMATRONIC_BASE} Character: ${ANIMATRONIC_DESCRIPTIONS[name]}`;
        assets.animatronics[name] = await generateImage(prompt);
        updateProgress();
      }

      addLog("System Initialization Complete.");
      setTimeout(() => onComplete(assets), 1000);

    } catch (error) {
      addLog(`CRITICAL ERROR: ${error}`);
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-black text-green-500 p-8 font-mono relative">
        <div className="z-50 w-full max-w-2xl">
            <h1 className="text-4xl mb-6 text-center tracking-widest uppercase font-bold text-red-600 animate-pulse">
                System Boot
            </h1>
            
            <div className="border-2 border-green-800 bg-black p-4 h-64 overflow-y-auto mb-6 shadow-[0_0_15px_rgba(0,255,0,0.2)] font-mono text-sm">
                {logs.map((log, i) => (
                    <div key={i} className="mb-1">{log}</div>
                ))}
                {!isGenerating && logs.length === 0 && (
                    <div className="animate-pulse">Waiting for manual override...</div>
                )}
                <div id="log-end" />
            </div>

            <div className="w-full bg-gray-900 border border-gray-700 h-6 mb-8 relative">
                <div 
                    className="h-full bg-green-700 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                />
                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-xs text-white mix-blend-difference">
                    {progress}%
                </div>
            </div>

            {!isGenerating && (
                <button 
                    onClick={startGeneration}
                    className="w-full py-4 border-2 border-green-600 text-green-500 hover:bg-green-900 hover:text-white transition-colors uppercase tracking-widest font-bold text-xl"
                >
                    Initialize AI Assets
                </button>
            )}
            
            <p className="mt-4 text-xs text-gray-500 text-center">
                WARNING: This process uses the Gemini API to generate real-time horror assets. 
                Please ensure you have a valid API Key.
            </p>
        </div>
        
        {/* Background ambience */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800 via-black to-black"></div>
        </div>
    </div>
  );
};

export default AssetGenerator;