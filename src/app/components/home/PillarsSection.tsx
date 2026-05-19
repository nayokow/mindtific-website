import { motion } from "motion/react";
import { Lightbulb, Heart, Target, ArrowRight, RefreshCw, Zap } from "lucide-react";
import { Link } from "react-router";

const pillars = [
  {
    icon: Heart,
    title: "Emotional Intelligence",
    description: "Can your child name what they're feeling and recover after a disagreement? We measure emotional skill under real conditions — not just when things are calm.",
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    icon: Target,
    title: "Critical Thinking",
    description: "Does your child question instructions before following them? We look for thinking that challenges assumptions, evaluates evidence, and reasons independently.",
    gradient: "from-[#152A6E] to-[#7CB98B]",
  },
  {
    icon: RefreshCw,
    title: "Adaptability",
    description: "How quickly does your child shift from frustration to problem-solving when the rules change? We measure resilience when things break — not when everything goes smoothly.",
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
  },
  {
    icon: Lightbulb,
    title: "Creativity",
    description: "Do limitations spark your child's imagination or stall it? We track creative capacity under real constraints — because true creativity doesn't need a blank canvas.",
    gradient: "from-[#9333EA] to-[#E8846B]",
  },
  {
    icon: Zap,
    title: "Focus & Persistence",
    description: "Can your child stay with a hard task when it stops being fun? We measure the ability to sustain effort, resist distraction, and return after giving up — the skill behind every other skill.",
    gradient: "from-[#F5A623] to-[#E8846B]",
  },
];

export function PillarsSection() {
  return (
    <section className="py-20 md:py-32 bg-[#FDFBF7]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
            The Five Pillars We Track
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            AI can code, write, and answer questions. These are the skills your child actually needs — measured the way development actually works: under real conditions, not ideal ones.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-[20px] p-8 lg:p-10 group"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className={`inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <pillar.icon
                  className="w-7 h-7 text-white"
                  strokeWidth={2}
                />
              </div>

              <h3 className="text-xl md:text-2xl font-semibold text-[#2D3436] mb-3">
                {pillar.title}
              </h3>

              <p className="text-base text-[#6B7280] leading-relaxed">
                {pillar.description}
              </p>

              <motion.div
                className={`h-1 bg-gradient-to-r ${pillar.gradient} rounded-full mt-6`}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <Link to="/our-approach">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all inline-flex items-center gap-2"
              style={{ boxShadow: 'var(--shadow-button)' }}
            >
              Explore Our Approach
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
