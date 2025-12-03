import React, { useState } from 'react';
import { Wand2, Image as ImageIcon, Sparkles, LogOut } from 'lucide-react';
import GeneratorView from './GeneratorView';
import EditorView from './EditorView';
import Gallery from './Gallery';
import { AppMode, GeneratedImage } from '../types';

interface MainAppProps {
  onLogout: () => void;
}

const MainApp: React.FC<MainAppProps> = ({ onLogout }) => {
  const [mode, setMode] = useState<AppMode>(AppMode.GENERATE);
  const [gallery, setGallery] = useState<GeneratedImage[]>([]);
  const [imageToEdit, setImageToEdit] = useState<GeneratedImage | null>(null);

  const handleImageGenerated = (image: GeneratedImage) => {
    setGallery((prev) => [image, ...prev]);
  };

  const handleRemix = (image: GeneratedImage) => {
    setImageToEdit(image);
    setMode(AppMode.EDIT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-white selection:text-black flex flex-col relative overflow-x-hidden animate-in fade-in duration-500">
      
      {/* Technical Grid Background */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0 opacity-50" />
      
      {/* Ambient Background Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.02] blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Header */}
      <header className="fixed top-0 z-40 w-full border-b border-white/5 bg-black/80 backdrop-blur-xl supports-[backdrop-filter]:bg-black/50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center border border-transparent shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-transform group-hover:scale-105">
              <Sparkles className="w-4 h-4 fill-current" />
            </div>
            <span className="text-2xl font-cursive text-white group-hover:text-zinc-300 transition-colors pt-1">Imagine</span>
          </div>

          <div className="flex items-center gap-4">
             <div className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono text-zinc-400 uppercase tracking-widest hidden sm:block">
               Gemini 2.5 Flash
             </div>
             <div className="h-6 w-px bg-white/10 hidden sm:block"></div>
             <button 
                onClick={onLogout}
                className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-white transition-colors"
             >
                <LogOut size={14} />
                <span className="hidden sm:inline">Sign Out</span>
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-32 pb-12 z-10 flex-1 flex flex-col items-center">
        
        {/* Hero Text */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white pb-2 drop-shadow-2xl">
            {mode === AppMode.GENERATE ? 'Imagine.' : 'Transform.'}
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed tracking-wide">
            {mode === AppMode.GENERATE 
              ? 'Turn your words into high-fidelity visuals.' 
              : 'Remix and edit your photos with AI-powered precision.'}
          </p>
        </div>

        {/* Segmented Control Navigation */}
        <div className="p-1 bg-zinc-900/80 backdrop-blur-md rounded-full border border-white/10 flex gap-1 mb-16 relative shadow-2xl shadow-black/50 ring-1 ring-white/5">
          <button
            onClick={() => setMode(AppMode.GENERATE)}
            className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
              mode === AppMode.GENERATE
                ? 'bg-zinc-100 text-black shadow-lg shadow-white/5'
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
            }`}
          >
            <Wand2 className="w-4 h-4" />
            Generate
          </button>
          <button
            onClick={() => {
              setMode(AppMode.EDIT);
            }}
            className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
              mode === AppMode.EDIT
                ? 'bg-zinc-100 text-black shadow-lg shadow-white/5'
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            Remix
          </button>
        </div>

        {/* View Container */}
        <div className="w-full max-w-6xl min-h-[600px]">
          {mode === AppMode.GENERATE ? (
            <GeneratorView onImageGenerated={handleImageGenerated} />
          ) : (
            <EditorView 
              onImageGenerated={handleImageGenerated} 
              initialImage={imageToEdit}
            />
          )}
        </div>

        {/* Gallery Section */}
        <Gallery images={gallery} onRemix={handleRemix} />
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/5 py-8 mt-auto relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-zinc-600 text-xs font-mono uppercase tracking-widest gap-4">
          <span>Imagine © {new Date().getFullYear()}</span>
          <span>Powered by Google Gemini</span>
        </div>
      </footer>
    </div>
  );
};

export default MainApp;