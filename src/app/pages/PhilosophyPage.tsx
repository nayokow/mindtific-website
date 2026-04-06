import { motion } from "motion/react";
import { Heart, ArrowRight } from "lucide-react";
import { SignUpDialog } from "@/app/components/SignUpDialog";

const founderPhoto = "/founder.jpg";

export function PhilosophyPage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-white to-[#FDFBF7]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#2D3436] leading-tight mb-6">
              WHILE AI TEACHES<br />
              SYNTAX,<br />
              <span className="text-[#152A6E] italic">WE NURTURE<br />SENTIMENT.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              In an age of infinite distraction, we are building a sanctuary for the curious mind. A gentle, science-backed approach to help parents build deeper bonds.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Human Connection First Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-[30px] overflow-hidden" style={{ boxShadow: '0 20px 60px rgba(21, 42, 110, 0.15)' }}>
                <img
                  src={founderPhoto}
                  alt="Nayoko Wicaksono, Founder & CEO"
                  className="w-full h-auto"
                />
              </div>
              
              {/* Name badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -bottom-6 left-8 right-8 bg-white rounded-2xl p-6 text-center"
                style={{ boxShadow: '0 8px 24px rgba(21, 42, 110, 0.12)' }}
              >
                <h3 className="text-xl md:text-2xl font-bold text-[#2D3436] mb-1">
                  NAYOKO WICAKSONO
                </h3>
                <p className="text-sm text-[#E8846B] font-semibold uppercase tracking-wide">
                  Founder & CEO
                </p>
              </motion.div>
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <div className="w-12 h-1 bg-[#E8846B] mb-6" />
                <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-6">
                  HUMAN CONNECTION FIRST
                </h2>
              </div>

              <blockquote className="border-l-4 border-[#152A6E] pl-6 py-2 mb-6">
                <p className="text-xl md:text-2xl italic text-[#2D3436] leading-relaxed mb-4">
                  "We use AI to facilitate human connection, not replace it. True learning happens in the warmth of shared discovery."
                </p>
              </blockquote>

              <div className="space-y-4 text-[#6B7280] leading-relaxed">
                <p>
                  In the rush to automate education, we've lost the most critical component: the mentor. Mindtific isn't about replacing teachers with bots. It's about giving every parent the superpowers of a polymath tutor.
                </p>
                
                <p>
                  By quantifying the learning journey—tracking curiosity, depth of inquiry, and emotional openness—we can create moments of profound connection that technology usually erodes.
                </p>
              </div>

              {/* Small decorative icon */}
              <div className="pt-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#7CB98B] to-[#5A9E6F]">
                  <Heart className="w-6 h-6 text-white" fill="white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Every decision we make is guided by these principles
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "❤️",
                title: "Connection Over Consumption",
                description: "Quality time with your child isn't a metric to optimize—it's the whole point."
              },
              {
                icon: "🌱",
                title: "Growth Over Perfection",
                description: "Every child develops at their own pace, and that's beautiful. No rankings, no pressure."
              },
              {
                icon: "🤲",
                title: "Tactile Over Digital",
                description: "Physical activities create lasting neural connections and cherished memories."
              },
              {
                icon: "🔒",
                title: "Privacy Over Profit",
                description: "Your family's moments are sacred. Your child's data belongs to you, period."
              },
              {
                icon: "🧠",
                title: "Curiosity Over Curriculum",
                description: "We follow the child's interests, not arbitrary grade-level expectations."
              },
              {
                icon: "🫱🏽‍🫲🏻",
                title: "Partnership Over Platform",
                description: "We're here to support your intuition and walk alongside your family's journey."
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-[24px] p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-[#2D3436] mb-3">
                  {value.title}
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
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
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                START BUILDING<br />QUALITY MOMENTS.
              </h2>
              
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Join thousands of families choosing presence over productivity
              </p>

              <SignUpDialog>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#E8846B] text-white px-10 py-4 rounded-2xl font-semibold hover:bg-[#F5A623] transition-all inline-flex items-center gap-2 text-lg cursor-pointer"
                  style={{ boxShadow: '0 8px 24px rgba(232, 132, 107, 0.3)' }}
                >
                  JOIN MINDTIFIC
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </SignUpDialog>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}