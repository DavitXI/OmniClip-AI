import { Brain, Sparkles, Share2 } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Brain,
    title: "Deep Context Analysis",
    description: "Gemini 3.1 Pro reasoning doesn't just cut video; it understands your message, tone, and core arguments to preserve your brand's soul.",
    accent: "bg-blue-500/10 text-blue-500"
  },
  {
    icon: Sparkles,
    title: "Viral-Ready Snippets",
    description: "Auto-captioning, dynamic framing, and hook optimization. We turn raw footage into high-retention assets designed for the algorithm.",
    accent: "bg-neon-violet/10 text-neon-violet"
  },
  {
    icon: Share2,
    title: "Multi-Channel Deployment",
    description: "From Reels to LinkedIn carousels and newsletters. We handle the distribution so you can focus on what you do best: creating.",
    accent: "bg-pink-500/10 text-pink-500"
  }
];

export default function Features() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">The Engine of Growth</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Our workflow combines state-of-the-art AI with human creative oversight to ensure every clip is a masterpiece.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass p-8 rounded-3xl hover:border-neon-violet/50 transition-colors group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${step.accent} group-hover:scale-110 transition-transform`}>
                <step.icon size={28} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
