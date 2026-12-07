import { motion } from "motion/react";
import { Heart, ArrowRight, Sparkles, Shield } from "lucide-react";
import { Link } from "react-router";

const founderPhoto = "/founder.jpg";

export function AboutPage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-white to-[#FDFBF7]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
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

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full"
              >
                <span className="text-sm font-semibold text-[#2D3436]">Our Story</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold text-[#2D3436] leading-tight">
                Why I built{" "}
                <span className="text-[#E8846B]">Mindtific</span>
              </h1>

              <p className="text-lg text-[#6B7280] leading-relaxed">
                I saw the same pattern everywhere — at playgrounds, at dinner tables, in my own home. Parents who deeply care about their children's growth, but freeze in the moment when their child struggles — and quietly wonder whether they're doing enough.
              </p>

              <p className="text-lg text-[#6B7280] leading-relaxed">
                They either give the answer (solving it for them), hand them a screen (outsourcing the moment), or get frustrated (breaking the connection). None of those teach a child that they can handle hard things themselves.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What I Saw */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="w-12 h-1 bg-[#E8846B]" />

            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436]">
              What I tried — and what finally worked
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6 text-[#6B7280] leading-relaxed">
                <p>
                  I tried every parenting app, every workbook series, every online course. The apps entertained my kids but left me on the outside. The workbooks were great but I didn't know how to help when my child got stuck. The courses were inspiring but the advice was too generic to use in the moment.
                </p>
                <p>
                  Then I had the insight that changed everything: <span className="text-[#2D3436] font-semibold">the parent is the irreplaceable variable.</span> No app, no AI, no curriculum can replace a parent who knows what to say at the right moment.
                </p>
              </div>

              <div className="space-y-6 text-[#6B7280] leading-relaxed">
                <p>
                  But most parents don't have that language. They weren't trained as educators. They don't have a child psychologist on speed dial. They just have love — and love without language is a missed opportunity.
                </p>
                <p>
                  <span className="text-[#2D3436] font-semibold">That's what Mindtific gives you: the language — and the confidence to use it.</span> In 5 seconds. Personalized to your child. Grounded in your values. Backed by developmental science.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Conviction */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[24px] p-8 md:p-10"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E8846B] to-[#F5A623] mb-6">
                <Heart className="w-7 h-7 text-white" fill="white" />
              </div>
              <h3 className="text-2xl font-bold text-[#2D3436] mb-4">
                The philosophical conviction
              </h3>
              <p className="text-[#6B7280] leading-relaxed">
                The parent is the most powerful force in a child's development. Not the school, not the app, not the curriculum. When a parent is equipped with the right words at the right time, both of them grow: the parent stops second-guessing, and the child learns to trust their own strength.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[24px] p-8 md:p-10"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#152A6E] to-[#7CB98B] mb-6">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#2D3436] mb-4">
                Why now
              </h3>
              <p className="text-[#6B7280] leading-relaxed">
                AI is changing everything. It can write code, answer questions, and solve problems instantly. The skills that matter most for the next generation — critical thinking, resilience, empathy, creativity — are the ones machines can't teach. They only come from working through hard things with someone who loves you. A child who gets through small hard things with support builds an inner confidence that doesn't depend on anyone's applause.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#7CB98B] to-[#5A9E6F] mb-8">
              <Shield className="w-8 h-8 text-white" />
            </div>

            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2D3436] leading-tight mb-6 italic">
              "We use AI to facilitate human connection, not replace it. True learning happens in the warmth of shared discovery."
            </blockquote>

            <p className="text-[#E8846B] font-semibold">— Nayoko Wicaksono</p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#152A6E] via-[#2E4A8E] to-[#152A6E] rounded-[30px] p-8 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8846B]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#7CB98B]/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Start from what you already value
              </h2>
              <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
                Take the 2-minute quiz — no right answers, no score — and get coaching that fits your family.
              </p>
              <Link to="/quiz">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#E8846B] text-white px-10 py-4 rounded-2xl font-semibold hover:bg-[#D67358] transition-all inline-flex items-center gap-2 text-lg"
                  style={{ boxShadow: '0 8px 24px rgba(232, 132, 107, 0.3)' }}
                >
                  Take the Quiz
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
