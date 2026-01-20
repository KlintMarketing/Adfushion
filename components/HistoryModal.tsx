import React from 'react';
import { HistoryItem, UploadedFile } from '../types';
import { STYLE_PRESETS } from '../constants';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onLoad: (item: HistoryItem) => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose, history, onLoad }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md h-full bg-gray-900 border-l border-gray-700 shadow-2xl flex flex-col transform transition-transform duration-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl font-bold text-white">Generation History</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {history.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              <p>No history yet.</p>
              <p className="text-sm mt-2">Generate some images to see them here.</p>
            </div>
          ) : (
            history.slice().reverse().map((item) => (
              <div key={item.id} className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                {/* Header info */}
                <div className="p-4 border-b border-gray-700">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-gray-400 font-mono">
                      {new Date(item.timestamp).toLocaleTimeString()} • {new Date(item.timestamp).toLocaleDateString()}
                    </span>
                    <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">
                      {STYLE_PRESETS.find(s => s.id === item.styleId)?.name || 'Custom'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-200 line-clamp-2 italic">"{item.prompt}"</p>
                </div>

                {/* Images Preview */}
                <div className="p-4 bg-gray-850">
                  <div className="flex gap-2 mb-3">
                     {/* Inputs small preview */}
                     <div className="flex -space-x-2">
                        {item.modelImages.map((img, i) => (
                           <img key={i} src={`data:${img.mimeType};base64,${img.data}`} className="w-8 h-8 rounded-full border border-gray-600 object-cover" title="Model" />
                        ))}
                        {item.productImages.map((img, i) => (
                           <img key={i} src={`data:${img.mimeType};base64,${img.data}`} className="w-8 h-8 rounded-full border border-gray-600 object-cover" title="Product" />
                        ))}
                     </div>
                     <span className="text-xs text-gray-500 self-center ml-2">Inputs</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {item.generatedImages.slice(0, 4).map((gen, idx) => (
                      <div key={idx} className="aspect-[4/5] bg-gray-900 rounded-md overflow-hidden">
                        <img src={gen.url} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => {
                        onLoad(item);
                        onClose();
                    }}
                    className="w-full mt-4 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Restore Inputs & Prompt
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;