import { motion } from "motion/react";
import { Lightbulb, Heart, Palette, Target } from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Critical Thinking",
    description: "Question assumptions. Solve novel problems. Navigate complexity with clarity.",
    gradient: "from-[#152A6E] to-[#7CB98B]",
    bgGradient: "from-[#E8ECF4] to-[#E5F2E8]",
  },
  {
    icon: Heart,
    title: "Emotional Intelligence",
    description: "Understand self and others. Build empathy. Lead with human connection.",
    gradient: "from-[#E8846B] to-[#F5A623]",
    bgGradient: "from-[#FEF3E2] to-[#F5D4CB]",
  },
  {
    icon: Lightbulb,
    title: "Adaptability",
    description: "Embrace change. Learn continuously. Thrive in uncertainty.",
    gradient: "from-[#7CB98B] to-[#152A6E]",
    bgGradient: "from-[#E5F2E8] to-[#E8ECF4]",
  },
  {
    icon: Palette,
    title: "Creativity",
    description: "Generate original ideas. Think divergently. Create meaningful impact.",
    gradient: "from-[#9333EA] to-[#E8846B]",
    bgGradient: "from-[#F3E8FF] to-[#F5D4CB]",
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
            The 4 Pillars of Growth
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Essential skills that shape resilient, creative thinkers for tomorrow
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
              {/* Icon with gradient background */}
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

              {/* Decorative gradient bar */}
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

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all inline-flex items-center gap-2"
            style={{ boxShadow: 'var(--shadow-button)' }}
          >
            Explore the Curriculum
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
