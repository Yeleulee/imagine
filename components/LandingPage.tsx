import React, { useState, useEffect, useRef, MouseEvent } from 'react';
import { ArrowRight, Sparkles, Zap, Layers, ShieldCheck, Cpu } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';

interface LandingPageProps {
  onGetStarted: () => void;
}

// --- 3D Tilt Card with Framer Motion ---
const TiltCard = ({ children, className, onClick }: { children?: React.ReactNode, className?: string, onClick?: () => void }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }: MouseEvent) => {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <motion.div
      className={`relative rounded-3xl overflow-hidden border border-white/10 bg-zinc-900/40 backdrop-blur-md group ${className}`}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.15),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
};

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col relative overflow-x-hidden">

      {/* --- Dynamic Backgrounds --- */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-0 mix-blend-overlay"></div>

      {/* Grid */}
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.07] pointer-events-none z-0" />

      {/* Animated Orbs */}
      <motion.div
        style={{ y: y1, x: -50 }}
        className="fixed top-0 left-0 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{ y: y2, x: 50 }}
        className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/50 backdrop-blur-xl"
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.location.reload()}>
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.4)]"
            >
              <Sparkles className="w-5 h-5 fill-current" />
            </motion.div>
            <span className="text-2xl font-bold tracking-tight text-white">Imagine</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="px-6 py-2 text-sm font-medium bg-white/10 hover:bg-white text-white hover:text-black transition-colors border border-white/10 rounded-full backdrop-blur-md"
          >
            Sign In
          </motion.button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 pt-48 pb-32 px-4 text-center overflow-hidden min-h-[90vh] flex flex-col justify-center items-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">Gemini 2.5 Flash Powered</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-8 leading-[0.9]"
        >
          Visualize <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-purple-300">
            Imagination
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed tracking-wide mb-12"
        >
          The next generation of AI image creation. <br />
          Generate, edit, and remix with unprecedented fidelity.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,255,255,0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onGetStarted}
          className="group relative inline-flex items-center gap-3 bg-white text-black px-10 py-4 rounded-full text-lg font-bold tracking-tight overflow-hidden"
        >
          <span className="relative z-10">Start Creating</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        </motion.button>
      </section>

      {/* Bento Grid Features */}
      <section className="relative z-10 container mx-auto px-4 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">

          {/* Feature 1: Large Card */}
          <div className="md:col-span-2">
            <TiltCard className="p-10 h-full">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-8 shadow-lg shadow-black/50">
                    <Cpu className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-3">Nano Banana Engine</h3>
                  <p className="text-zinc-400 text-lg font-light max-w-md">Powered by Gemini 2.5 Flash, generating visuals in milliseconds with stunning accuracy.</p>
                </div>
                <div className="mt-12 flex gap-4 items-center">
                  <div className="h-1.5 flex-1 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                    <motion.div
                      initial={{ width: "0%" }}
                      whileInView={{ width: "92%" }}
                      transition={{ duration: 1.5, ease: "circOut", delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-indigo-500 to-white rounded-full relative"
                    >
                      <div className="absolute inset-0 bg-white/50 animate-[shimmer_2s_infinite]"></div>
                    </motion.div>
                  </div>
                  <span className="text-xs font-mono text-indigo-300 font-bold bg-indigo-500/10 px-2 py-1 rounded">0.4s Latency</span>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Feature 2: Tall Card */}
          <div className="md:row-span-2">
            <TiltCard className="p-8 h-full min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90"></div>
              <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6 shadow-lg shadow-black/50">
                  <Layers className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-3">Contextual Remixing</h3>
                <p className="text-zinc-400 mb-8 font-light leading-relaxed">Edit existing images with natural language. Add objects, change styles, or fix details instantly.</p>

                <div className="flex -space-x-4">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -5, zIndex: 10 }}
                      className="w-12 h-12 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-xs font-mono shadow-lg cursor-default text-zinc-500"
                    >
                      IMG
                    </motion.div>
                  ))}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    className="w-12 h-12 rounded-full border-2 border-black bg-white text-black flex items-center justify-center text-lg font-bold shadow-lg shadow-white/20 cursor-pointer"
                  >
                    +
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Feature 3: Standard Card */}
          <TiltCard className="p-8">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 shadow-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Secure & Private</h3>
            <p className="text-zinc-400 font-light">Your creations are yours. Enterprise-grade security for personal imagination.</p>
          </TiltCard>

          {/* Feature 4: Join Beta */}
          <TiltCard
            onClick={onGetStarted}
            className="p-8 cursor-pointer flex flex-col justify-center items-center text-center border-dashed border-white/20 hover:border-white/50"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            >
              <Sparkles className="w-16 h-16 text-white mb-6" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white">Join the Beta</h3>
            <p className="text-zinc-500 text-xs mt-3 font-mono uppercase tracking-widest">Limited Access</p>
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