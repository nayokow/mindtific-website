import { motion } from "motion/react";
import { ArrowRight, Users, Heart, MessageCircle } from "lucide-react";

export function CouplesAuditSection() {
  return (
    <section className="py-20 md:py-32 bg-[#FDFBF7]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#152A6E] via-[#2E4A8E] to-[#152A6E] rounded-[30px] p-8 md:p-16 relative overflow-hidden"
        >
          {/* Decorative gradient orbs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8846B]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#7CB98B]/10 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Left: content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Users className="w-4 h-4 text-[#E8846B]" />
                <span className="text-white/80 text-sm font-medium">Free 2-Minute Assessment</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Are you and your partner on the same page?
              </h2>

              <p className="text-lg md:text-xl text-white/80 mb-8 max-w-xl">
                Most parenting friction comes from values you've never said out loud. Take the free Couples Parenting Audit to see where you already agree — and get a calm place to start on the rest. Kids feel safest when the adults around them pull in the same direction.
              </p>

              <a href="https://app.mindtific.com/couple-audit" target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-[#E8846B] text-white px-10 py-4 rounded-2xl font-semibold hover:bg-[#D67358] transition-all inline-flex items-center gap-2 text-lg"
                  style={{ boxShadow: '0 8px 24px rgba(232, 132, 107, 0.3)' }}
                >
                  Take the Couples Audit
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </a>
            </div>

            {/* Right: visual hints */}
            <div className="flex flex-col gap-4 w-full lg:w-auto lg:min-w-[280px]">
              {[
                { icon: Heart, text: "Discover your shared parenting values", color: "#E8846B" },
                { icon: MessageCircle, text: "Find where you see things differently", color: "#7CB98B" },
                { icon: Users, text: "Get a conversation starter — not a fight starter", color: "#F5A623" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-4 flex items-center gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <span className="text-white/90 font-medium text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
