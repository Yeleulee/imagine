import React from 'react';
import { Download, ExternalLink } from 'lucide-react';

interface ImageDisplayProps {
  src: string;
  alt: string;
  onClear?: () => void;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ src, alt }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = src;
    link.download = `imagine-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative group w-full h-full flex items-center justify-center bg-black/20">
      <img 
        src={src} 
        alt={alt} 
        className="max-w-full max-h-full object-contain"
      />
      
      {/* Overlay Actions */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full hover:scale-105 transition-transform font-medium text-sm"
        >
          <Download size={16} />
          Download
        </button>
        <a 
          href={src} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white border border-zinc-700 rounded-full hover:scale-105 transition-transform font-medium text-sm"
        >
          <ExternalLink size={16} />
          Open
        </a>
      </div>
    </div>
  );
};

export default ImageDisplay;