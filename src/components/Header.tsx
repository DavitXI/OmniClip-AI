import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <nav className="glass flex items-center justify-between w-full max-w-6xl px-8 py-4 rounded-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-neon-violet rounded-lg flex items-center justify-center font-bold text-obsidian">O</div>
          <span className="font-display font-bold text-xl tracking-tight">OmniClip AI</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#lab" className="hover:text-white transition-colors">The Lab</a>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-neon-violet text-white px-6 py-2 rounded-full text-sm font-bold animate-pulse-subtle"
        >
          Get Started
        </motion.button>
      </nav>
    </header>
  );
}
