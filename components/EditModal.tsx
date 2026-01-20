import React, { useState } from 'react';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (prompt: string) => void;
  originalPrompt: string;
}

const EditModal: React.FC<EditModalProps> = ({ isOpen, onClose, onSubmit, originalPrompt }) => {
  const [prompt, setPrompt] = useState(originalPrompt);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-gray-900 rounded-xl max-w-lg w-full border border-gray-700 shadow-2xl overflow-hidden animate-pulse-fast">
        {/* Remove pulse animation after mounting - simple trick: just use standard css animation for entry if possible, but for now simple layout */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Refine Generation</h3>
          <p className="text-sm text-gray-400 mb-4">
            Adjust the prompt to refine the next batch. The original Model and Product images will be preserved.
          </p>
          
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-32 bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:outline-none resize-none"
            placeholder="Describe adjustments, corrections, or new creative direction..."
          />
          
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onSubmit(prompt);
                onClose();
              }}
              className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-primary-500/20"
            >
              Generate Variations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditModal;