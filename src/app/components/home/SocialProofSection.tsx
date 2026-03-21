import { motion } from "motion/react";
import { Quote, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const testimonials = [
  {
    quote: "I stopped giving answers and started asking questions. My daughter now comes to me excited about problems, not frustrated by them.",
    name: "Sarah M.",
    role: "Mom of 2, Explorer archetype",
  },
  {
    quote: "The coaching scripts changed our evenings. Instead of homework battles, we have these incredible conversations I never thought possible.",
    name: "David L.",
    role: "Dad of 1, Nurturer archetype",
  },
  {
    quote: "Joining a Curiosity Circle gave me 14 other parents who actually get it. We share wins, struggles, and real advice — not judgment.",
    name: "Priya K.",
    role: "Mom of 3, Guide archetype",
  },
];

const metrics = [
  { value: "10,000+", label: "Families" },
  { value: "50,000+", label: "Missions Completed" },
  { value: "143", label: "Avg. Quality Hours/Year" },
];

export function SocialProofSection() {
  return (
    <section className="py-20 md:py-32 bg-[#FDFBF7]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
            Real families, real transformation
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Hear from parents who've made Mindtific part of their daily practice
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-[20px] p-8"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="inline-flex w-10 h-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E8846B] to-[#F5A623] mb-4">
                <Quote className="w-5 h-5 text-white" />
              </div>

              <p className="text-[#2D3436] leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              <div>
                <div className="text-sm font-bold text-[#2D3436]">{testimonial.name}</div>
                <div className="text-sm text-[#6B7280]">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-[24px] p-8 md:p-12 mb-12"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-[#152A6E] mb-2">
                  {metric.value}
                </div>
                <div className="text-[#6B7280] font-medium">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Archetype teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#E8ECF4] to-[#E8F5E9] rounded-[24px] p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-[#2D3436] mb-3">
            32% of Mindtific parents are Explorers — what are you?
          </h3>
          <p className="text-lg text-[#6B7280] mb-6 max-w-2xl mx-auto">
            Discover your parenting philosophy and get coaching personalized to your values.
          </p>
          <Link to="/quiz">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#E8846B] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#D67358] transition-all inline-flex items-center gap-2"
              style={{ boxShadow: '0 8px 24px rgba(232, 132, 107, 0.3)' }}
            >
              Discover Your Style
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
