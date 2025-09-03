/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { UndoIcon, RedoIcon } from './icons';

interface MaskPanelProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
  brushSize: number;
  onBrushSizeChange: (size: number) => void;
  onClearMask: () => void;
  hasMaskContent: boolean;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const MaskPanel: React.FC<MaskPanelProps> = ({ 
    onGenerate, 
    isLoading, 
    brushSize, 
    onBrushSizeChange, 
    onClearMask,
    hasMaskContent,
    onUndo,
    onRedo,
    canUndo,
    canRedo,
}) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(prompt);
  };

  return (
    <div className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex flex-col gap-4 animate-fade-in backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <p className="text-md text-gray-400 text-center">
            Paint a mask on the image, then describe your edit.
        </p>
        
        <div className="w-full flex items-center justify-center flex-wrap gap-4 bg-gray-900/50 p-3 rounded-lg">
            <label htmlFor="brush-size" className="text-sm font-medium text-gray-300">Brush Size</label>
            <input
                id="brush-size"
                type="range"
                min="5"
                max="100"
                value={brushSize}
                onChange={(e) => onBrushSizeChange(Number(e.target.value))}
                className="w-full max-w-xs h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                disabled={isLoading}
            />
            <div className="flex items-center gap-2">
                <button
                    onClick={onUndo}
                    disabled={isLoading || !canUndo}
                    className="flex items-center justify-center text-center bg-white/10 text-gray-200 font-semibold p-2 rounded-md transition-all hover:bg-white/20 active:scale-95 text-sm disabled:opacity-50"
                    aria-label="Undo mask drawing"
                >
                    <UndoIcon className="w-5 h-5" />
                </button>
                 <button
                    onClick={onRedo}
                    disabled={isLoading || !canRedo}
                    className="flex items-center justify-center text-center bg-white/10 text-gray-200 font-semibold p-2 rounded-md transition-all hover:bg-white/20 active:scale-95 text-sm disabled:opacity-50"
                    aria-label="Redo mask drawing"
                >
                    <RedoIcon className="w-5 h-5" />
                </button>
                <div className="h-6 w-px bg-gray-600 mx-1"></div>
                <button
                    onClick={onClearMask}
                    className="bg-white/10 text-gray-200 font-semibold py-2 px-4 rounded-md transition-all hover:bg-white/20 active:scale-95 text-sm disabled:opacity-50"
                    disabled={isLoading}
                >
                    Clear Mask
                </button>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex items-stretch gap-2">
            <div className="flex-grow bg-gray-800 border border-gray-700 rounded-lg flex items-center focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., 'make the jacket leather'"
                    className="flex-grow bg-transparent text-gray-200 p-5 text-lg focus:outline-none w-full disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isLoading}
                />
            </div>
            <button 
                type="submit"
                className="bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold py-5 px-8 text-lg rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner disabled:from-blue-800 disabled:to-blue-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
                disabled={isLoading || !prompt.trim() || !hasMaskContent}
            >
                Generate
            </button>
        </form>
      </div>
    </div>
  );
};

export default MaskPanel;