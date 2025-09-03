/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';

interface AdjustmentPanelProps {
  onApplyAdjustment: (prompt: string) => void;
  isLoading: boolean;
}

const presets = [
  { name: 'Blur Background', prompt: 'Apply a realistic depth-of-field effect, making the background blurry while keeping the main subject in sharp focus.' },
  { name: 'Enhance Details', prompt: 'Slightly enhance the sharpness and details of the image without making it look unnatural.' },
  { name: 'Warmer Lighting', prompt: 'Adjust the color temperature to give the image warmer, golden-hour style lighting.' },
  { name: 'Studio Light', prompt: 'Add dramatic, professional studio lighting to the main subject.' },
];


const AdjustmentPanel: React.FC<AdjustmentPanelProps> = ({ onApplyAdjustment, isLoading }) => {
  const [selectedPreset, setSelectedPreset] = useState<{ name: string, prompt: string } | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [enhancementLevel, setEnhancementLevel] = useState(50); // 0-100 scale

  const activePromptExists = !!selectedPreset || !!customPrompt.trim();

  const handlePresetClick = (preset: { name: string, prompt: string }) => {
    setSelectedPreset(preset);
    setCustomPrompt('');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomPrompt(e.target.value);
    setSelectedPreset(null);
  };

  const handleApply = () => {
    let finalPrompt = '';
    if (customPrompt.trim()) {
        finalPrompt = customPrompt;
    } else if (selectedPreset) {
        if (selectedPreset.name === 'Enhance Details') {
            const strength = enhancementLevel < 33 ? 'subtle' : enhancementLevel < 66 ? 'moderate' : 'strong';
            finalPrompt = `Apply a ${strength} enhancement to the sharpness and details of the image. The desired intensity is ${enhancementLevel} out of 100. The result should look natural and not over-processed.`;
        } else {
            finalPrompt = selectedPreset.prompt;
        }
    }

    if (finalPrompt) {
      onApplyAdjustment(finalPrompt);
    }
  };

  return (
    <div className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex flex-col gap-4 animate-fade-in backdrop-blur-sm">
      <h3 className="text-lg font-semibold text-center text-gray-300">Apply a Professional Adjustment</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {presets.map(preset => (
          <button
            key={preset.name}
            onClick={() => handlePresetClick(preset)}
            disabled={isLoading}
            className={`w-full text-center bg-white/10 border border-transparent text-gray-200 font-semibold py-3 px-4 rounded-md transition-all duration-200 ease-in-out hover:bg-white/20 hover:border-white/20 active:scale-95 text-base disabled:opacity-50 disabled:cursor-not-allowed ${selectedPreset?.name === preset.name ? 'ring-2 ring-offset-2 ring-offset-gray-800 ring-blue-500' : ''}`}
          >
            {preset.name}
          </button>
        ))}
      </div>

      {selectedPreset?.name === 'Enhance Details' && (
        <div className="animate-fade-in bg-gray-900/50 p-3 rounded-lg flex flex-col items-center gap-2">
            <label htmlFor="enhancement-level" className="text-sm font-medium text-gray-300">
                Enhancement Level: <span className="font-bold text-white">{enhancementLevel}</span>
            </label>
            <input
                id="enhancement-level"
                type="range"
                min="0"
                max="100"
                step="1"
                value={enhancementLevel}
                onChange={(e) => setEnhancementLevel(Number(e.target.value))}
                className="w-full max-w-sm h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                disabled={isLoading}
            />
        </div>
      )}

      <input
        type="text"
        value={customPrompt}
        onChange={handleCustomChange}
        placeholder="Or describe an adjustment (e.g., 'make the lighting more dramatic')"
        className="flex-grow bg-gray-800 border border-gray-600 text-gray-200 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition w-full disabled:cursor-not-allowed disabled:opacity-60 text-base"
        disabled={isLoading}
      />

      {activePromptExists && (
        <div className="animate-fade-in flex flex-col gap-4 pt-2">
            <button
                onClick={handleApply}
                className="w-full bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner text-base disabled:from-blue-800 disabled:to-blue-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
                disabled={isLoading || !activePromptExists}
            >
                Apply Adjustment
            </button>
        </div>
      )}
    </div>
  );
};

export default AdjustmentPanel;