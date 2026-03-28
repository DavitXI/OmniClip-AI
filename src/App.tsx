import Header from "./components/Header";
import Hero from "./components/Hero";
import SocialProof from "./components/SocialProof";
import Features from "./components/Features";
import ROICalculator from "./components/ROICalculator";
import CaseStudies from "./components/CaseStudies";
import FAQ from "./components/FAQ";
import AuditForm from "./components/AuditForm";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-neon-violet selection:text-white">
      <Header />
      
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <ROICalculator />
        <CaseStudies />
        <FAQ />
        <AuditForm />
      </main>

      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-neon-violet rounded flex items-center justify-center font-bold text-obsidian text-xs">O</div>
            <span className="font-display font-bold tracking-tight">OmniClip AI</span>
          </div>
          
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          
          <p className="text-xs text-white/20">
            © 2026 OmniClip AI. All rights reserved. Built with Gemini 3.1 Pro.
          </p>
        </div>
      </footer>
    </div>
  );
}
