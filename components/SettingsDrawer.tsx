
import React from 'react';
import { User } from '../types';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onLogin: () => void;
  onLogout: () => void;
}

const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ isOpen, onClose, user, onLogin, onLogout }) => {
  if (!isOpen) return null;

  const handleKeySelection = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio) {
      await aistudio.openSelectKey();
    } else {
      alert("API Key selection is only available in the AI Studio environment.");
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-sm h-full bg-gray-900 border-l border-gray-800 shadow-2xl flex flex-col p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-white">Settings</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* User Profile Section */}
        <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 mb-8">
          {user.isLoggedIn ? (
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center font-bold text-xl text-white">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-white">{user.name}</p>
                <p className="text-sm text-gray-400">{user.email}</p>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-gray-400 mb-4">You are not logged in.</p>
              <button 
                onClick={onLogin}
                className="w-full flex items-center justify-center gap-2 bg-white text-black py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" className="w-5 h-5" />
                Login with Google
              </button>
            </div>
          )}
        </div>

        {/* API & Billing */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">API & Billing</h3>
          
          <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700">
            <p className="text-sm text-gray-300 mb-3">To use your own credits and avoid usage limits, select a billing project.</p>
            <button 
              onClick={handleKeySelection}
              className="w-full py-2.5 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              Manage API Keys
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block mt-3 text-center text-xs text-primary-400 hover:underline"
            >
              Learn about billing →
            </a>
          </div>
        </div>

        {/* Other Settings */}
        <div className="mt-8 space-y-4">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Preferences</h3>
          <div className="flex items-center justify-between p-1">
            <span className="text-gray-300">Dark Mode</span>
            <div className="w-10 h-5 bg-primary-600 rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
            </div>
          </div>
          <div className="flex items-center justify-between p-1">
            <span className="text-gray-300">Auto-Save History</span>
            <div className="w-10 h-5 bg-primary-600 rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
            </div>
          </div>
        </div>

        {user.isLoggedIn && (
          <div className="mt-auto pt-6 border-t border-gray-800">
            <button 
              onClick={onLogout}
              className="w-full py-3 text-red-400 hover:text-red-300 font-medium transition-colors flex items-center justify-center gap-2"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsDrawer;
