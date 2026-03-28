import { useState } from "react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { Send, CheckCircle } from "lucide-react";

export default function AuditForm() {
  const [email, setEmail] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/audit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, videoUrl }),
      });

      if (response.ok) {
        setStatus("success");
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#8B5CF6", "#ffffff", "#6D28D9"]
        });
      }
    } catch (error) {
      console.error(error);
      setStatus("idle");
    }
  };

  if (status === "success") {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-12 rounded-[40px] text-center max-w-xl mx-auto"
      >
        <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} />
        </div>
        <h3 className="text-3xl font-display font-bold mb-4">You're on the List!</h3>
        <p className="text-white/60 mb-8">
          Our team is already analyzing your content. We'll reach out within 24 hours with your custom growth strategy.
        </p>
        <button 
          onClick={() => setStatus("idle")}
          className="text-neon-violet font-bold hover:underline"
        >
          Submit another video
        </button>
      </motion.div>
    );
  }

  return (
    <section id="audit" className="py-24 px-6">
      <div className="max-w-4xl mx-auto glass p-8 md:p-16 rounded-[40px] relative overflow-hidden">
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-neon-violet/10 blur-[80px] rounded-full -z-10" />
        
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Book a Free Content Audit</h2>
          <p className="text-white/60 text-lg">
            Only 5 Agency Slots Open for March. Claim yours before they're gone.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Email Address</label>
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-neon-violet transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-2">Long-form Video URL</label>
              <input 
                required
                type="url" 
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="YouTube, Loom, or Drive link"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-neon-violet transition-colors"
              />
            </div>
          </div>
          
          <button 
            disabled={status === "loading"}
            className="w-full bg-neon-violet hover:bg-neon-violet-dark text-white py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {status === "loading" ? "Processing..." : "Get My Free Audit"}
            <Send size={20} />
          </button>
          
          <p className="text-center text-xs text-white/30">
            By submitting, you agree to our terms and privacy policy. We respect your inbox.
          </p>
        </form>
      </div>
    </section>
  );
}
