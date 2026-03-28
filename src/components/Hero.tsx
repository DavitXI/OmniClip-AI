import { motion } from "motion/react";
import { Zap, Play, Layers } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-neon-violet/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-violet/10 border border-neon-violet/20 text-neon-violet text-xs font-bold uppercase tracking-wider mb-6">
            <Zap size={14} />
            Powered by Gemini 3.1 Pro
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 text-gradient">
            One Video.<br />
            50 Platforms.<br />
            Infinite Reach.
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
            Dominate Every Feed Without Recording a Single New Frame. OmniClip AI turns your long-form content into a month of social growth in 24 hours.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-neon-violet hover:bg-neon-violet-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-neon-violet/20">
              Book a Free Content Audit
            </button>
            <button className="glass hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-2">
              <Play size={18} fill="currentColor" />
              Watch Demo
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-6 text-white/40 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              99.9% Context Accuracy
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Human-in-the-loop QA
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[500px] flex items-center justify-center"
        >
          {/* Main Source Card */}
          <motion.div 
            className="w-64 h-80 glass rounded-2xl p-4 z-20 shadow-2xl flex flex-col justify-between"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-full aspect-video bg-white/10 rounded-lg flex items-center justify-center">
              <Play size={32} className="text-neon-violet" />
            </div>
            <div className="space-y-2">
              <div className="h-2 w-3/4 bg-white/20 rounded" />
              <div className="h-2 w-1/2 bg-white/10 rounded" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Long Form</span>
              <Layers size={16} className="text-white/20" />
            </div>
          </motion.div>

          {/* Floating Result Cards */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={{ 
                opacity: [0, 1, 1, 0],
                x: (i % 2 === 0 ? 1 : -1) * (120 + Math.random() * 100),
                y: (Math.floor(i / 2) - 1) * 150 + (Math.random() * 50),
                scale: [0.5, 1, 1, 0.8]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                delay: i * 0.5,
                ease: "easeOut"
              }}
              className="absolute w-32 h-40 glass rounded-xl p-2 z-10 border-neon-violet/30"
            >
              <div className="w-full h-24 bg-neon-violet/20 rounded-lg mb-2" />
              <div className="h-1.5 w-full bg-white/10 rounded mb-1" />
              <div className="h-1.5 w-2/3 bg-white/10 rounded" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
