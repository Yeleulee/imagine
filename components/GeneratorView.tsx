import React, { useState } from 'react';
import { ArrowRight, Sparkles, Wand2, Ratio } from 'lucide-react';
import { generateImage } from '../services/gemini';
import ImageDisplay from './ImageDisplay';
import LoadingOverlay from './LoadingOverlay';
import { GeneratedImage, AspectRatio } from '../types';

interface GeneratorViewProps {
  onImageGenerated: (image: GeneratedImage) => void;
}

const GeneratorView: React.FC<GeneratorViewProps> = ({ onImageGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsProcessing(true);
    setError(null);

    try {
      const dataUrl = await generateImage(prompt, aspectRatio);
      setResultImage(dataUrl);
      
      // Create record for gallery
      const newImage: GeneratedImage = {
        id: crypto.randomUUID(),
        dataUrl: dataUrl,
        prompt: prompt,
        timestamp: Date.now(),
        type: 'generated'
      };
      onImageGenerated(newImage);

    } catch (err: any) {
      setError(err.message || "Something went wrong while generating the image.");
    } finally {
      setIsProcessing(false);
    }
  };

  const ratios: AspectRatio[] = ['1:1', '16:9', '9:16', '4:3', '3:4'];

  return (
    <div className="flex flex-col gap-8 w-full">
      
      {/* Input Section - Floating Command Bar Style */}
      <div className="relative z-20">
        <div className="relative group max-w-2xl mx-auto w-full mb-6">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-white/20 to-white/0 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          <form onSubmit={handleGenerate} className="relative bg-zinc-900 rounded-2xl border border-white/10 flex items-center p-2 shadow-2xl shadow-black">
            <div className="pl-4 pr-2">
              <Sparkles className="w-5 h-5 text-zinc-500" />
            </div>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A minimalist geometric sculpture made of obsidian..."
              className="flex-1 bg-transparent border-none text-white placeholder-zinc-600 focus:outline-none focus:ring-0 px-2 py-3 text-lg font-light"
            />
            <button
              type="submit"
              disabled={isProcessing || !prompt.trim()}
              className="bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:hover:bg-white rounded-xl px-4 py-3 transition-colors flex items-center gap-2 font-medium"
            >
              {isProcessing ? (
                <span className="text-sm">Processing</span>
              ) : (
                <ArrowRight className="w-5 h-5" />
              )}
            </button>
          </form>
        </div>

        {/* Aspect Ratio Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 animate-in fade-in slide-in-from-top-4 duration-700 delay-100">
          <span className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest flex items-center gap-2 mr-2">
            <Ratio size={12} />
            Aspect Ratio
          </span>
          {ratios.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setAspectRatio(r)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all duration-300 ${
                aspectRatio === r 
                ? 'bg-zinc-100 text-black border-zinc-100 shadow-[0_0_10px_rgba(255,255,255,0.2)]' 
                : 'bg-zinc-900/50 text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-zinc-300'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-2xl mx-auto w-full bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm text-center">
          {error}
        </div>
      )}

      {/* Result Area */}
      <div className="mt-4">
        {resultImage ? (
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
             <ImageDisplay src={resultImage} alt={prompt} />
             <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
               <p className="text-white/80 font-mono text-sm truncate">{prompt}</p>
             </div>
          </div>
        ) : (
          !isProcessing && (
            <div className="h-[400px] rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/30 flex flex-col items-center justify-center text-zinc-700">
              <Wand2 className="w-12 h-12 mb-4 opacity-20" />
              <p className="font-light">Enter a prompt to start creating.</p>
            </div>
          )
        )}
        
        {isProcessing && !resultImage && (
          <div className="h-[400px] rounded-3xl border border-white/5 bg-zinc-900/50 flex flex-col items-center justify-center relative overflow-hidden">
             <LoadingOverlay message="Generating high-fidelity visual..." />
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratorView;