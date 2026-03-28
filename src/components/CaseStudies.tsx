import { motion } from "motion/react";

export default function CaseStudies() {
  const studies = [
    {
      title: "The SaaS Founder",
      result: "4.2M Views",
      description: "Turned 4 podcast episodes into 120 viral reels in 30 days.",
      image: "https://picsum.photos/seed/saas/800/600"
    },
    {
      title: "The Crypto Creator",
      result: "12k New Subs",
      description: "Automated daily distribution across 5 platforms with zero extra filming.",
      image: "https://picsum.photos/seed/crypto/800/600"
    }
  ];

  return (
    <section id="lab" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">The Lab</h2>
            <p className="text-white/60 text-lg max-w-xl">
              Real results from high-performance creators who stopped recording and started distributing.
            </p>
          </div>
          <button className="text-neon-violet font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Case Studies →
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {studies.map((study, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group relative rounded-[32px] overflow-hidden aspect-[4/3]"
            >
              <img 
                src={study.image} 
                alt={study.title} 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <div className="inline-block px-3 py-1 bg-neon-violet rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
                  {study.result}
                </div>
                <h3 className="text-3xl font-display font-bold mb-2">{study.title}</h3>
                <p className="text-white/60">{study.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
