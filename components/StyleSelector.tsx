import React from 'react';
import { STYLE_PRESETS } from '../constants';

interface StyleSelectorProps {
  selectedStyleId: string;
  onSelect: (id: string) => void;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyleId, onSelect }) => {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-300 mb-2">Visual Style</label>
      <div className="relative">
        <select
          value={selectedStyleId}
          onChange={(e) => onSelect(e.target.value)}
          className="block w-full pl-3 pr-10 py-3 text-base border-gray-700 bg-gray-800 text-white focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-lg appearance-none cursor-pointer hover:bg-gray-750 transition-colors"
        >
          {STYLE_PRESETS.map((style) => (
            <option key={style.id} value={style.id}>
              {style.name}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      <p className="mt-2 text-xs text-gray-500">
        {STYLE_PRESETS.find(s => s.id === selectedStyleId)?.description}
      </p>
    </div>
  );
};

export default StyleSelector;