import React, { useState, useRef, useEffect } from 'react';
import { Image as ImageIcon, Sparkles, Upload, X, ArrowRight, Command, Undo, Redo } from 'lucide-react';
import { editImage } from '../services/gemini';
import ImageDisplay from './ImageDisplay';
import LoadingOverlay from './LoadingOverlay';
import { GeneratedImage } from '../types';

interface EditorViewProps {
  onImageGenerated: (image: GeneratedImage) => void;
  initialImage?: GeneratedImage | null;
}

const EditorView: React.FC<EditorViewProps> = ({ onImageGenerated, initialImage }) => {
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [sourceImage, setSourceImage] = useState<{ url: string; base64: string; mimeType: string } | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // History State
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load initial image if provided (for Remix functionality)
  useEffect(() => {
    if (initialImage) {
      const loadInitialImage = async () => {
        try {
          // Parse the dataUrl. Format: data:[<mediatype>][;base64],<data>
          const parts = initialImage.dataUrl.split(',');
          if (parts.length === 2) {
            const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/png';
            const base64 = parts[1];
            
            setSourceImage({
              url: initialImage.dataUrl,
              base64: base64,
              mimeType: mimeType
            });
            // Reset result and history when loading a new source
            setResultImage(null);
            setHistory([]);
            setHistoryIndex(-1);
            setPrompt(''); // Optional: could pre-fill with "Edit of: " + initialImage.prompt
          }
        } catch (e) {
          console.error("Failed to load initial image", e);
        }
      };
      loadInitialImage();
    }
  }, [initialImage]);

  const handleUndo = () => {
    if (historyIndex >= 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setResultImage(newIndex >= 0 ? history[newIndex] : null);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setResultImage(history[newIndex]);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Undo: Ctrl+Z or Cmd+Z (without Shift)
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      }
      // Redo: Ctrl+Y or Cmd+Y or Ctrl+Shift+Z
      if (
        ((e.metaKey || e.ctrlKey) && e.key === 'y') ||
        ((e.metaKey || e.ctrlKey) && e.key === 'z' && e.shiftKey)
      ) {
        e.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [historyIndex, history]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError("Please upload a valid image file.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      const base64Content = result.split(',')[1];
      setSourceImage({
        url: result,
        base64: base64Content,
        mimeType: file.type
      });
      // Reset state on new file
      setResultImage(null);
      setHistory([]);
      setHistoryIndex(-1);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !sourceImage) return;

    setIsProcessing(true);
    setError(null);

    try {
      const dataUrl = await editImage(sourceImage.base64, sourceImage.mimeType, prompt);
      
      // Update History
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(dataUrl);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      
      setResultImage(dataUrl);

      // Add to global gallery
      const newImage: GeneratedImage = {
        id: crypto.randomUUID(),
        dataUrl: dataUrl,
        prompt: prompt,
        timestamp: Date.now(),
        type: 'edited'
      };
      onImageGenerated(newImage);

    } catch (err: any) {
      setError(err.message || "Something went wrong while editing the image.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clearSource = () => {
    setSourceImage(null);
    setResultImage(null);
    setHistory([]);
    setHistoryIndex(-1);
    setPrompt('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Source Card */}
        <div className="glass-panel rounded-3xl p-1 overflow-hidden h-[500px] relative group">
          <div className="absolute top-4 left-4 z-10 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-mono text-white/70 uppercase">
            Original
          </div>
          
          {sourceImage && (
             <button 
                onClick={clearSource} 
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:bg-white hover:text-black transition-all"
                title="Clear Image"
             >
                <X size={14} />
             </button>
          )}

          <div className="w-full h-full bg-zinc-900/50 rounded-2xl overflow-hidden flex items-center justify-center relative">
            {!sourceImage ? (
               <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 flex flex-col items-center justify-center text-zinc-500 cursor-pointer hover:bg-zinc-800/50 transition-colors"
               >
                 <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                   <Upload className="w-6 h-6 text-zinc-400" />
                 </div>
                 <p className="font-medium text-zinc-300">Upload Source Image</p>
                 <p className="text-xs text-zinc-600 mt-2 font-mono">JPG, PNG, WEBP</p>
               </div>
            ) : (
               <img src={sourceImage.url} alt="Source" className="w-full h-full object-contain" />
            )}
            <input 
               type="file" 
               ref={fileInputRef} 
               onChange={handleFileChange} 
               accept="image/*" 
               className="hidden" 
            />
          </div>
        </div>

        {/* Result Card */}
        <div className="glass-panel rounded-3xl p-1 overflow-hidden h-[500px] relative">
           <div className="absolute top-4 left-4 z-10 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-mono text-white/70 uppercase">
             Generated
           </div>

            {/* Undo/Redo Controls */}
            {history.length > 0 && (
              <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button 
                    onClick={handleUndo}
                    disabled={historyIndex < 0}
                    className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-black/50 disabled:hover:text-white/70 disabled:cursor-not-allowed"
                    title="Undo (Ctrl+Z)"
                >
                    <Undo size={14} />
                </button>
                <button 
                    onClick={handleRedo}
                    disabled={historyIndex >= history.length - 1}
                    className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-black/50 disabled:hover:text-white/70 disabled:cursor-not-allowed"
                    title="Redo (Ctrl+Y)"
                >
                    <Redo size={14} />
                </button>
              </div>
            )}

           <div className="w-full h-full bg-zinc-900/50 rounded-2xl overflow-hidden flex items-center justify-center relative">
              {isProcessing && <LoadingOverlay message="Remixing..." />}
              
              {resultImage ? (
                <div className="w-full h-full flex items-center justify-center animate-in fade-in zoom-in-95 duration-700">
                   <ImageDisplay src={resultImage} alt={prompt} />
                </div>
              ) : (
                !isProcessing && (
                  <div className="text-zinc-700 flex flex-col items-center">
                    <Sparkles className="w-8 h-8 mb-3 opacity-20" />
                    <p className="text-sm font-light">Output will appear here</p>
                  </div>
                )
              )}
           </div>
        </div>
      </div>

      {/* Control Bar */}
      <div className="glass-panel p-2 rounded-2xl border border-white/10 flex items-center gap-2 relative">
          <div className="pl-4 pr-2">
            <Command className="w-5 h-5 text-zinc-500" />
          </div>
          <form onSubmit={handleEdit} className="flex-1 flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={!sourceImage}
              placeholder={sourceImage ? "Describe changes (e.g., 'Add neon lights', 'Make it sketchy')" : "Upload an image above to start editing"}
              className="flex-1 bg-transparent border-none text-white placeholder-zinc-600 focus:outline-none focus:ring-0 px-2 py-3 text-lg font-light disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isProcessing || !prompt.trim() || !sourceImage}
              className="bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:hover:bg-white rounded-xl px-6 py-2 transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              Remix Image
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
      </div>

      {error && (
        <div className="text-center text-red-400 text-sm py-2 bg-red-500/5 rounded-lg border border-red-500/10">
          {error}
        </div>
      )}
    </div>
  );
};

export default EditorView;