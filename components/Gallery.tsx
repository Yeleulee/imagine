import React from 'react';
import { Download, Sparkles, Image as ImageIcon } from 'lucide-react';
import { GeneratedImage } from '../types';

interface GalleryProps {
  images: GeneratedImage[];
  onRemix: (image: GeneratedImage) => void;
}

const Gallery: React.FC<GalleryProps> = ({ images, onRemix }) => {
  if (images.length === 0) {
    return null;
  }

  const handleDownload = (image: GeneratedImage) => {
    const link = document.createElement('a');
    link.href = image.dataUrl;
    link.download = `imagine-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-6xl mt-24 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <h2 className="text-zinc-500 text-sm font-mono uppercase tracking-widest">Session Gallery</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image) => (
          <div 
            key={image.id} 
            className="group relative aspect-square rounded-2xl overflow-hidden bg-zinc-900/50 border border-white/5 shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl hover:border-white/20"
          >
            <img 
              src={image.dataUrl} 
              alt={image.prompt} 
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <p className="text-white text-xs font-medium line-clamp-2 mb-4 text-shadow">{image.prompt}</p>
              
              <div className="flex gap-2">
                <button
                  onClick={() => onRemix(image)}
                  className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md border border-white/20 rounded-lg py-2 text-xs font-medium transition-all"
                >
                  <ImageIcon size={14} />
                  Remix
                </button>
                <button
                  onClick={() => handleDownload(image)}
                  className="w-9 h-9 flex items-center justify-center bg-black/50 hover:bg-black text-white backdrop-blur-md border border-white/20 rounded-lg transition-colors"
                  title="Download"
                >
                  <Download size={14} />
                </button>
              </div>
            </div>

            {/* Type Badge */}
            <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase text-white/70">
              {image.type}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;