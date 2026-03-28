import { motion } from "motion/react";

const logos = [
  "TechCrunch", "Forbes", "The Verge", "Wired", "Entrepreneur", "Fast Company", 
  "TechCrunch", "Forbes", "The Verge", "Wired", "Entrepreneur", "Fast Company"
];

export default function SocialProof() {
  return (
    <div className="py-12 border-y border-white/5 overflow-hidden bg-obsidian">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <span className="text-[10px] text-white/30 uppercase font-bold tracking-[0.3em]">Trusted by World-Class Creators</span>
      </div>
      
      <div className="flex whitespace-nowrap">
        <motion.div 
          className="flex gap-16 items-center"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {logos.map((logo, i) => (
            <span key={i} className="text-2xl md:text-3xl font-display font-bold text-white/10 grayscale hover:text-white/30 transition-colors cursor-default">
              {logo}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
