import React, { useState } from 'react';
import { VIDEO_STYLE_PRESETS, VIDEO_RANDOM_PROMPTS } from '../constants';
import { generateVideo } from '../services/geminiService';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
}

const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, imageUrl }) => {
  const [prompt, setPrompt] = useState('');
  const [selectedStyleId, setSelectedStyleId] = useState(VIDEO_STYLE_PRESETS[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setVideoUrl(null);
    try {
      const style = VIDEO_STYLE_PRESETS.find(s => s.id === selectedStyleId)?.promptModifier || '';
      const url = await generateVideo(imageUrl, prompt, style);
      setVideoUrl(url);
    } catch (error) {
      console.error(error);
      alert("Failed to generate video. Please ensure you have a valid paid API key selected.");
    } finally {
      setIsGenerating(false);
    }
  };

  const setRandomPrompt = () => {
    const random = VIDEO_RANDOM_PROMPTS[Math.floor(Math.random() * VIDEO_RANDOM_PROMPTS.length)];
    setPrompt(random);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="bg-gray-900 rounded-2xl max-w-5xl w-full border border-gray-800 shadow-2xl overflow-hidden flex flex-col md:flex-row h-[85vh]">
        
        {/* Left: Image / Video Preview */}
        <div className="w-full md:w-1/2 bg-black flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-800 relative">
          <button 
             onClick={onClose}
             className="absolute top-4 left-4 md:hidden text-white bg-black/50 p-2 rounded-full"
          >
             ✕
          </button>

          {isGenerating ? (
            <div className="flex flex-col items-center justify-center text-primary-400">
              <svg className="animate-spin h-12 w-12 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="animate-pulse">Generating Video with Veo...</p>
              <p className="text-xs text-gray-500 mt-2">This may take a minute</p>
            </div>
          ) : videoUrl ? (
            <video 
              src={videoUrl} 
              controls 
              autoPlay 
              loop 
              className="max-w-full max-h-full rounded-lg shadow-lg"
            />
          ) : (
            <img 
              src={imageUrl} 
              alt="Source" 
              className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
            />
          )}
        </div>

        {/* Right: Controls */}
        <div className="w-full md:w-1/2 p-8 flex flex-col overflow-y-auto">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Animate with Veo3</h2>
              <p className="text-sm text-gray-400">Turn your generated image into a high-quality video.</p>
            </div>
            <button 
              onClick={onClose} 
              className="hidden md:block text-gray-500 hover:text-white transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-6 flex-1">
            {/* Prompt Section */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-300">Animation Prompt</label>
                <button
                  onClick={setRandomPrompt}
                  className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Randomize Idea
                </button>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the motion, camera movement, or effects..."
                className="w-full h-32 bg-gray-800 border border-gray-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Style Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Motion Style</label>
              <select
                value={selectedStyleId}
                onChange={(e) => setSelectedStyleId(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer"
              >
                {VIDEO_STYLE_PRESETS.map(style => (
                  <option key={style.id} value={style.id}>
                    {style.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-2">
                {VIDEO_STYLE_PRESETS.find(s => s.id === selectedStyleId)?.description}
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-8 pt-6 border-t border-gray-800">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt}
              className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${
                isGenerating || !prompt
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white shadow-primary-500/25'
              }`}
            >
              {isGenerating ? 'Generating Video...' : 'Generate Video'}
            </button>
            <div className="mt-3 text-center">
              <span className="text-[10px] text-gray-600 uppercase tracking-widest">
                Powered by Veo 3
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default VideoModal;