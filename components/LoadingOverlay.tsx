import React from 'react';

interface LoadingOverlayProps {
  message?: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message = "Processing..." }) => {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-sm bg-black/20 animate-in fade-in duration-300">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 border-t-2 border-white rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-t-2 border-zinc-500 rounded-full animate-spin animation-delay-150"></div>
      </div>
      <p className="text-white/80 font-light text-sm tracking-wider animate-pulse">{message}</p>
    </div>
  );
};

export default LoadingOverlay;