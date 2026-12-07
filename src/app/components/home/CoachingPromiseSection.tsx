import { motion } from "motion/react";
import { MessageCircle, Compass, TrendingUp, Sprout, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const promises = [
  {
    icon: MessageCircle,
    when: "When your child is stuck or melting down",
    promise: "You'll have one calm line to say, one thing to do, and one thing to watch for — matched to their mood. Connection first, then the challenge.",
    gradient: "from-[#152A6E] to-[#7CB98B]",
  },
  {
    icon: Compass,
    when: "When you're not sure what to work on",
    promise: "You'll have one focus and one next step, chosen from your family's values. Not a to-do list. Not a curriculum you can fall behind on.",
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    icon: TrendingUp,
    when: "When you wonder if it's working",
    promise: "You'll see honest evidence across five inner strengths: what your child did with your support, and what they did on their own. Plateaus and \"not yet\" are normal — and visible, not hidden.",
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
  },
  {
    icon: Sprout,
    when: "When you doubt yourself as a parent",
    promise: "You'll see your own growth too — the moments you showed up, the words you tried, what you reflected on. Points and badges trace back to real moments, never a grade on you.",
    gradient: "from-[#9333EA] to-[#E8846B]",
  },
];

export function CoachingPromiseSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
            What changes when you stop guessing
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Four moments that used to feel shaky — and what you'll have instead.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {promises.map((item, index) => (
            <motion.div
              key={item.when}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-[20px] p-8 lg:p-10 group"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className={`inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-7 h-7 text-white" strokeWidth={2} />
              </div>

              <h3 className="text-lg font-semibold text-[#E8846B] mb-2">
                {item.when}
              </h3>

              <p className="text-base text-[#2D3436] leading-relaxed font-medium">
                {item.promise}
              </p>

              <motion.div
                className={`h-1 bg-gradient-to-r ${item.gradient} rounded-full mt-6`}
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
          <Link to="/how-it-works">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all inline-flex items-center gap-2"
              style={{ boxShadow: 'var(--shadow-button)' }}
            >
              See How It Works
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
