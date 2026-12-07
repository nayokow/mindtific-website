import { motion } from "motion/react";
import { ArrowRight, Sparkles, Heart, Compass } from "lucide-react";
import { Link } from "react-router";

const archetypeCards = [
  { icon: Sparkles, name: "The Builder", color: "#F5A623" },
  { icon: Heart, name: "The Humanist", color: "#E8846B" },
  { icon: Compass, name: "The Connector", color: "#7CB98B" },
];

export function QuizCTASection() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#152A6E] via-[#2E4A8E] to-[#152A6E] rounded-[30px] p-8 md:p-16 text-center relative overflow-hidden"
        >
          {/* Decorative gradient orbs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8846B]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#7CB98B]/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Start from what you already value
            </h2>

            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              No right answers, no score. Pick the values that matter to your family and get a clear place to begin — in 2 minutes.
            </p>

            {/* Archetype preview cards */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {archetypeCards.map((card, index) => (
                <motion.div
                  key={card.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  animate={{ y: [0, -6, 0] }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 flex items-center gap-3"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${card.color}20` }}
                  >
                    <card.icon className="w-5 h-5" style={{ color: card.color }} />
                  </div>
                  <span className="text-white font-medium text-sm">{card.name}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/quiz">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#E8846B] text-white px-10 py-4 rounded-2xl font-semibold hover:bg-[#D67358] transition-all inline-flex items-center gap-2 text-lg"
                style={{ boxShadow: '0 8px 24px rgba(232, 132, 107, 0.3)' }}
              >
                Take the 2-Minute Quiz
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
