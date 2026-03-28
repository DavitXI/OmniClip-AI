import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Does the AI sound robotic?",
    answer: "Absolutely not. We use Gemini 3.1 Pro's advanced reasoning to extract the most human, emotional, and impactful moments. Plus, our human-in-the-loop QA ensures every caption and edit feels natural and on-brand."
  },
  {
    question: "How do you handle copyright safety?",
    answer: "We only process content you own or have rights to. Our AI is trained to respect intellectual property, and we provide guidance on using royalty-free music and assets for your clips."
  },
  {
    question: "What is the turnaround time?",
    answer: "Our standard delivery is 24-48 hours. For high-priority projects, we can often deliver a month's worth of content in a single day."
  },
  {
    question: "Can I request specific styles?",
    answer: "Yes! During onboarding, we define your brand's visual identity, preferred caption styles, and 'vibe' to ensure every clip looks like it was made by your own in-house team."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 max-w-3xl mx-auto">
      <h2 className="text-4xl font-display font-bold mb-12 text-center">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass rounded-2xl overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
            >
              <span className="font-bold">{faq.question}</span>
              <ChevronDown className={cn("transition-transform", openIndex === i && "rotate-180")} size={20} />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6 text-white/60 leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

import { cn } from "@/src/lib/utils";
