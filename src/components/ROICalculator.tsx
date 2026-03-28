import { useState } from "react";
import { motion } from "motion/react";
import { Clock, TrendingUp, Zap } from "lucide-react";

export default function ROICalculator() {
  const [minutes, setMinutes] = useState(60);

  const clips = Math.floor(minutes * 0.8);
  const hoursSaved = Math.floor(minutes * 1.5);
  const reachMultiplier = (minutes / 10).toFixed(1);

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto glass p-8 md:p-12 rounded-[40px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-violet/10 blur-[80px] rounded-full -z-10" />
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6">Calculate Your ROI</h2>
            <p className="text-white/60 mb-8">
              See how much leverage you're leaving on the table. Slide to adjust your average monthly long-form video length.
            </p>
            
            <div className="space-y-6">
              <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-white/40">
                <span>Video Length</span>
                <span className="text-neon-violet">{minutes} Minutes</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="300" 
                value={minutes} 
                onChange={(e) => setMinutes(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-violet"
              />
              <div className="flex justify-between text-[10px] text-white/20 font-bold">
                <span>10 MIN</span>
                <span>300 MIN</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
              <Zap className="text-neon-violet mb-4" size={24} />
              <div className="text-3xl font-display font-bold mb-1">{clips}+</div>
              <div className="text-xs text-white/40 uppercase font-bold tracking-wider">Short Clips</div>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
              <Clock className="text-blue-400 mb-4" size={24} />
              <div className="text-3xl font-display font-bold mb-1">{hoursSaved}h</div>
              <div className="text-xs text-white/40 uppercase font-bold tracking-wider">Hours Saved</div>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10 sm:col-span-2">
              <TrendingUp className="text-green-400 mb-4" size={24} />
              <div className="text-3xl font-display font-bold mb-1">{reachMultiplier}x</div>
              <div className="text-xs text-white/40 uppercase font-bold tracking-wider">Potential Reach Increase</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
