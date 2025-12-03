import React, { useState, useEffect, useRef, MouseEvent } from 'react';
import { ArrowRight, Sparkles, Zap, Layers, ShieldCheck, Cpu } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

// Helper Component for 3D Tilt Cards
const TiltCard = ({ children, className, onClick }: { children?: React.ReactNode, className?: string, onClick?: () => void }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const div = cardRef.current;
    const rect = div.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rotateX = ((mouseY - height / 2) / height) * -10; // Max rotation deg
    const rotateY = ((mouseX - width / 2) / width) * 10;

    setRotation({ x: rotateX, y: rotateY });
    setPosition({ x: mouseX, y: mouseY });
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setOpacity(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative rounded-3xl overflow-hidden transition-all duration-200 ease-out border border-white/10 bg-zinc-900/40 backdrop-blur-md ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1, 1, 1)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Spotlight Gradient */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.1), transparent 40%)`,
        }}
      />
      {/* Border Highlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 z-10"
        style={{
          opacity,
          border: '1px solid rgba(255, 255, 255, 0.3)',
          maskImage: `radial-gradient(300px circle at ${position.x}px ${position.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(300px circle at ${position.x}px ${position.y}px, black, transparent)`
        }}
      />

      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
};

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Calculate parallax offsets
  const parallaxX = (mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth : 0) / 2) * 0.02;
  const parallaxY = (mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight : 0) / 2) * 0.02;

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-black text-zinc-100 selection:bg-white selection:text-black flex flex-col relative overflow-x-hidden"
    >
      {/* --- Interactive Backgrounds --- */}

      {/* 1. Base Grid (Dim) */}
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.1] pointer-events-none z-0" />

      {/* 2. Spotlight Grid (Bright, Revealed by Mouse) */}
      <div
        className="fixed inset-0 bg-grid-pattern pointer-events-none z-0 transition-opacity duration-75"
        style={{
          opacity: 0.5,
          maskImage: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`
        }}
      />

      {/* 3. Ambient Parallax Orbs */}
      <div
        className="fixed top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none z-0 transition-transform duration-100 ease-out mix-blend-screen"
        style={{ transform: `translate(${parallaxX * -1}px, ${parallaxY * -1}px)` }}
      />
      <div
        className="fixed bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none z-0 transition-transform duration-100 ease-out mix-blend-screen"
        style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)` }}
      />

      {/* Header */}
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12 shadow-[0_0_20px_rgba(255,255,255,0.4)]">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <span className="text-4xl font-cursive text-white group-hover:text-zinc-200 transition-colors pt-2">Imagine</span>
          </div>
          <button
            onClick={onGetStarted}
            className="px-6 py-2.5 text-sm font-medium bg-white/5 hover:bg-white text-white hover:text-black transition-all border border-white/10 hover:border-white rounded-full backdrop-blur-md"
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-48 pb-32 px-4 text-center overflow-hidden">

        {/* Version Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 hover:bg-white/10 transition-colors cursor-default">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">Gemini 2.5 Flash</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-7xl md:text-[10rem] font-bold tracking-tighter text-white mb-6 leading-[0.9] animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100 select-none">
          Visualize <br className="hidden md:block" />
          <span className="font-cursive font-normal text-8xl md:text-[11rem] bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white to-purple-300 animate-gradient-x relative -top-4 md:-top-8 block md:inline-block px-4">
            Imagination
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed tracking-wide mb-14 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          The next generation of AI image creation. <br />
          Generate, edit, and remix with unprecedented fidelity.
        </p>

        {/* CTA Button */}
        <button
          onClick={onGetStarted}
          className="group relative inline-flex items-center gap-3 bg-white text-black px-12 py-5 rounded-full text-lg font-bold tracking-tight overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 ring-4 ring-black ring-offset-2 ring-offset-white/20"
        >
          <span className="relative z-10">Start Creating</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />

          {/* Button Shine Effect */}
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-0 w-full" />
        </button>

        <style>{`
          @keyframes shimmer {
            0% { background-position: 100% 0; transform: translateX(-100%); }
            100% { background-position: -100% 0; transform: translateX(100%); }
          }
          @keyframes gradient-x {
             0%, 100% { background-position: 0% 50%; }
             50% { background-position: 100% 50%; }
          }
          .animate-gradient-x {
             background-size: 200% 200%;
             animation: gradient-x 6s ease infinite;
          }
        `}</style>
      </section>

      {/* Bento Grid Features */}
      <section className="relative z-10 container mx-auto px-4 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">

          {/* Feature 1: Large Card - Nano Banana */}
          <div className="md:col-span-2">
            <TiltCard className="p-10 h-full group">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-30 transition-opacity duration-500 group-hover:scale-110">
                <Zap className="w-48 h-48" />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors shadow-lg shadow-black/50">
                    <Cpu className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-3">Nano Banana Engine</h3>
                  <p className="text-zinc-400 text-lg font-light max-w-md">Powered by Gemini 2.5 Flash, generating visuals in milliseconds with stunning accuracy.</p>
                </div>
                <div className="mt-12 flex gap-4 items-center">
                  <div className="h-1.5 flex-1 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                    <div className="h-full w-[92%] bg-gradient-to-r from-indigo-500 to-white rounded-full relative overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[shimmer_2s_infinite]"></div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-indigo-300 font-bold bg-indigo-500/10 px-2 py-1 rounded">0.4s Latency</span>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Feature 2: Tall Card - Remixing */}
          <div className="md:row-span-2">
            <TiltCard className="p-8 h-full min-h-[500px] group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90"></div>

              {/* Decorative Grid inside card */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10 group-hover:opacity-20 transition-opacity duration-500 mask-image:linear-gradient(to bottom, black, transparent)" />

              <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors shadow-lg shadow-black/50">
                  <Layers className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-3">Contextual Remixing</h3>
                <p className="text-zinc-400 mb-8 font-light leading-relaxed">Edit existing images with natural language. Add objects, change styles, or fix details instantly.</p>

                <div className="flex -space-x-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-xs font-mono hover:translate-y-[-8px] transition-transform duration-300 hover:z-20 shadow-lg cursor-default text-zinc-500">
                      IMG
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-2 border-black bg-white text-black flex items-center justify-center text-lg font-bold hover:translate-y-[-8px] transition-transform duration-300 hover:z-20 shadow-lg shadow-white/20">
                    +
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Feature 3: Standard Card - Security */}
          <TiltCard className="p-8 group hover:border-white/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors shadow-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Secure & Private</h3>
            <p className="text-zinc-400 font-light">Your creations are yours. Enterprise-grade security for personal imagination.</p>
          </TiltCard>

          {/* Feature 4: Join Beta - Action Card */}
          <TiltCard
            onClick={onGetStarted}
            className="p-8 group hover:bg-white/5 cursor-pointer flex flex-col justify-center items-center text-center border-dashed border-white/20 hover:border-white/50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Sparkles className="w-16 h-16 text-white mb-6 transition-transform duration-700 group-hover:rotate-180 group-hover:scale-110" />
            <h3 className="text-2xl font-bold text-white relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-300 group-hover:to-white transition-all">Join the Beta</h3>
            <p className="text-zinc-500 text-xs mt-3 font-mono uppercase relative z-10 group-hover:text-white transition-colors tracking-widest">Limited Access</p>
          </TiltCard>

        </div>
      </section>

      <footer className="py-12 border-t border-white/5 bg-black text-center relative z-10">
        <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest hover:text-zinc-400 transition-colors cursor-default">
          Imagine © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;