
import React, { useState, useRef, useEffect } from 'react';
import { UploadedFile, GeneratedImage, AppStatus, HistoryItem, User } from './types';
import { STYLE_PRESETS, MAX_PRODUCT_IMAGES, RANDOM_PROMPTS } from './constants';
import { generateImageBatch } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import EditModal from './components/EditModal';
import HistoryModal from './components/HistoryModal';
import VideoModal from './components/VideoModal';
import SettingsDrawer from './components/SettingsDrawer';

const App: React.FC = () => {
  // Auth & UI state
  const [user, setUser] = useState<User>({
    name: 'Guest User',
    email: 'guest@example.com',
    isLoggedIn: false
  });
  const [hasStarted, setHasStarted] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Core App State
  const [modelImage, setModelImage] = useState<UploadedFile[]>([]);
  const [modelPrompt, setModelPrompt] = useState('');
  const [productImages, setProductImages] = useState<UploadedFile[]>([]);
  const [productPrompt, setProductPrompt] = useState('');
  const [prompt, setPrompt] = useState('');
  const [selectedStyleId, setSelectedStyleId] = useState(STYLE_PRESETS[0].id);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedImageForVideo, setSelectedImageForVideo] = useState<string>('');

  const generateSectionRef = useRef<HTMLDivElement>(null);

  // Simulation for Google Login
  const handleLogin = () => {
    setUser({
      name: 'Ad Creative Pro',
      email: 'creator@agency.com',
      isLoggedIn: true
    });
    setHasStarted(true);
    setIsSettingsOpen(false);
  };

  const handleLogout = () => {
    setUser({ name: 'Guest User', email: 'guest@example.com', isLoggedIn: false });
    setHasStarted(false);
    setIsSettingsOpen(false);
  };

  const handleGenerate = async (overridePrompt?: string) => {
    if (!user.isLoggedIn && !hasStarted) {
      setHasStarted(true);
    }

    if (modelImage.length === 0 && productImages.length === 0) {
      alert("Please upload at least a model or product image.");
      return;
    }

    setStatus(AppStatus.GENERATING);
    setGeneratedImages([]); 
    
    if (window.innerWidth < 1024) {
      setTimeout(() => {
        generateSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }

    const activePrompt = overridePrompt || prompt;
    const activeStyle = STYLE_PRESETS.find(s => s.id === selectedStyleId)?.promptModifier || '';

    try {
      const imagesBase64 = await generateImageBatch(
        modelImage[0] || null,
        productImages,
        activePrompt,
        modelPrompt,
        productPrompt,
        activeStyle
      );

      const newImages: GeneratedImage[] = imagesBase64.map((data, index) => ({
        id: `gen-${Date.now()}-${index}`,
        url: data,
        timestamp: Date.now()
      }));

      setGeneratedImages(newImages);
      setStatus(AppStatus.SUCCESS);

      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        modelImages: [...modelImage],
        productImages: [...productImages],
        prompt: activePrompt,
        styleId: selectedStyleId,
        generatedImages: newImages
      };

      setHistory(prev => [...prev, historyItem]);
    } catch (error) {
      console.error(error);
      setStatus(AppStatus.ERROR);
    }
  };

  const openEditModal = () => {
    setEditPrompt(prompt);
    setIsEditModalOpen(true);
  };

  const openVideoModal = (imageUrl: string) => {
    setSelectedImageForVideo(imageUrl);
    setIsVideoModalOpen(true);
  };

  const handleEditSubmit = (newPrompt: string) => {
    setPrompt(newPrompt);
    handleGenerate(newPrompt);
  };

  const setRandomPrompt = () => {
    const random = RANDOM_PROMPTS[Math.floor(Math.random() * RANDOM_PROMPTS.length)];
    setPrompt(random);
  };

  const loadHistoryItem = (item: HistoryItem) => {
    setModelImage(item.modelImages);
    setProductImages(item.productImages);
    setPrompt(item.prompt);
    setSelectedStyleId(item.styleId);
    setGeneratedImages(item.generatedImages);
    setStatus(AppStatus.SUCCESS);
  };

  // Landing Page View
  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-primary-600/20 blur-[120px] rounded-full" />
          <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-3xl text-center z-10">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center font-bold text-3xl text-white shadow-2xl shadow-primary-500/20">
              A
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            AdFusion <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">AI Studio</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl mx-auto">
            The next generation of professional marketing asset creation. Blend your products and models seamlessly into stylized, commercial-ready environments.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setHasStarted(true)}
              className="px-10 py-5 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary-500/25 transition-all transform hover:scale-105 active:scale-95"
            >
              Get Started for Free
            </button>
            <button 
              onClick={handleLogin}
              className="px-10 py-5 bg-gray-900 border border-gray-800 text-white rounded-2xl font-bold text-lg hover:bg-gray-800 transition-all flex items-center gap-2"
            >
              <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" className="w-6 h-6" />
              Login with Google
            </button>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { title: 'Brand Consistency', desc: 'Maintain identity across all generated shots.' },
              { title: 'Veo3 Animation', desc: 'Animate any still image into high-end cinematic video.' },
              { title: 'Pro Workflows', desc: 'Specifically designed for marketing agencies & creators.' }
            ].map((feature, i) => (
              <div key={i} className="bg-gray-900/50 border border-gray-800 p-6 rounded-2xl backdrop-blur-sm">
                <h3 className="text-white font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-950 text-gray-100">
      
      {/* Sidebar / Controls */}
      <div className="w-full lg:w-96 bg-gray-900 border-r border-gray-800 p-6 flex flex-col h-auto lg:h-screen overflow-y-auto z-10 shadow-xl">
        <header className="mb-8 flex justify-between items-start">
          <div className="cursor-pointer" onClick={() => setHasStarted(false)}>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center font-bold text-white">
                A
              </div>
              <h1 className="text-xl font-bold tracking-tight">AdFusion AI</h1>
            </div>
            <p className="text-xs text-gray-500">Professional Marketing Image Generator</p>
          </div>
          
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setIsHistoryOpen(true)}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              title="View History"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              title="Settings"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </header>

        <div className="space-y-6 flex-1">
          <ImageUploader 
            label="Reference Model" 
            subLabel="Person/Animal (Max 1)"
            images={modelImage}
            onUpload={(files) => setModelImage([...modelImage, ...files])}
            onRemove={(id) => setModelImage(modelImage.filter(img => img.id !== id))}
            maxFiles={1}
            promptValue={modelPrompt}
            onPromptChange={setModelPrompt}
            promptPlaceholder="Paste model photo here, or describe the subject (e.g. 'Looking left, smiling')..."
          />

          <ImageUploader 
            label="Product Assets" 
            subLabel="Items to integrate (Max 3)"
            images={productImages}
            onUpload={(files) => setProductImages([...productImages, ...files])}
            onRemove={(id) => setProductImages(productImages.filter(img => img.id !== id))}
            multiple
            maxFiles={MAX_PRODUCT_IMAGES}
            promptValue={productPrompt}
            onPromptChange={setProductPrompt}
            promptPlaceholder="Paste product here, or specify variant/angle (e.g. 'Red bottle, label facing forward')..."
          />

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-300">
                Scene & Creative Direction
              </label>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-24 bg-gray-800 border border-gray-700 rounded-lg p-3 text-sm text-white placeholder-gray-500 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 focus:outline-none resize-none transition-shadow"
              placeholder="Describe environment, lighting, mood..."
            />
             <button
                onClick={setRandomPrompt}
                className="mt-2 text-xs flex items-center gap-1 text-primary-400 hover:text-primary-300 transition-colors"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                Random Creative Idea
              </button>
          </div>

          <StyleSelector 
            selectedStyleId={selectedStyleId} 
            onSelect={setSelectedStyleId} 
          />
        </div>

        <div className="pt-6 mt-4 border-t border-gray-800 sticky bottom-0 bg-gray-900 pb-2">
          <button
            onClick={() => handleGenerate()}
            disabled={status === AppStatus.GENERATING}
            className={`w-full py-4 px-6 rounded-lg font-semibold text-white shadow-lg transition-all transform active:scale-95 ${
              status === AppStatus.GENERATING 
                ? 'bg-gray-700 cursor-not-allowed opacity-75' 
                : 'bg-primary-600 hover:bg-primary-500 shadow-primary-500/25 hover:shadow-primary-500/40'
            }`}
          >
            {status === AppStatus.GENERATING ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating Batch...
              </span>
            ) : (
              'Generate Images'
            )}
          </button>
        </div>
      </div>

      {/* Main Gallery Area */}
      <div className="flex-1 bg-gray-950 p-6 lg:p-10 h-auto lg:h-screen overflow-y-auto" ref={generateSectionRef}>
        <div className="max-w-6xl mx-auto h-full flex flex-col">
          
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-white">Generated Gallery</h2>
            {status === AppStatus.SUCCESS && (
               <span className="text-xs font-mono text-primary-500 bg-primary-500/10 px-2 py-1 rounded">
                 BATCH COMPLETED
               </span>
            )}
          </div>

          {generatedImages.length === 0 && status !== AppStatus.GENERATING && (
            <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-800 rounded-2xl bg-gray-900/30 min-h-[400px]">
              <div className="text-center p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-800 mb-4 text-gray-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-300">No Images Yet</h3>
                <p className="text-gray-500 max-w-sm mt-2">
                  Upload a model and product, choose a style, and hit generate to see the magic happen.
                </p>
              </div>
            </div>
          )}

          {status === AppStatus.GENERATING && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-[4/5] bg-gray-900 rounded-xl overflow-hidden relative animate-pulse border border-gray-800">
                   <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-full h-full bg-gradient-to-t from-gray-800 to-gray-900"></div>
                   </div>
                </div>
              ))}
            </div>
          )}

          {generatedImages.length > 0 && status !== AppStatus.GENERATING && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
              {generatedImages.map((img) => (
                <div key={img.id} className="group relative aspect-[4/5] bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-800 transition-transform hover:scale-[1.01]">
                  <img 
                    src={img.url} 
                    alt="Generated marketing asset" 
                    className="w-full h-full object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="flex gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      
                      <button 
                        onClick={() => openEditModal()}
                        className="bg-white/10 backdrop-blur text-white p-2.5 rounded-lg hover:bg-white/20 transition-colors flex-1 text-sm font-medium"
                      >
                        Edit
                      </button>

                      <button 
                         onClick={() => openVideoModal(img.url)}
                         className="bg-gradient-to-r from-primary-600 to-primary-500 text-white py-2.5 px-4 rounded-lg font-semibold text-sm hover:from-primary-500 hover:to-primary-400 transition-colors flex-[2] flex items-center justify-center gap-2 shadow-lg shadow-primary-500/20"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Animate with Veo3
                      </button>

                      <a 
                        href={img.url} 
                        download={`adfusion-${img.id}.png`}
                        className="bg-gray-800/80 backdrop-blur text-white p-2.5 rounded-lg hover:bg-gray-700 transition-colors"
                        title="Download"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <EditModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleEditSubmit}
        originalPrompt={editPrompt}
      />
      
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onLoad={loadHistoryItem}
      />

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        imageUrl={selectedImageForVideo}
      />

      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

    </div>
  );
};

export default App;
