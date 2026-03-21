import { motion } from "motion/react";
import { Heart, ArrowRight, BookOpen, AlertCircle, MessageCircle, Lightbulb, Target, Palette, Sparkles, Shield, Users } from "lucide-react";
import { Link } from "react-router";

const founderPhoto = "/founder.jpg";

const commitments = [
  {
    icon: Heart,
    title: "The Parent is the Expert",
    description: "You know your child better than any algorithm. We give you the language and timing — you bring the love and intuition.",
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    icon: Sparkles,
    title: "Struggle is the Curriculum",
    description: "When kids get stuck, that's not a bug — it's the feature. Productive struggle builds the neural pathways that matter most.",
    gradient: "from-[#152A6E] to-[#7CB98B]",
  },
  {
    icon: Shield,
    title: "Technology Protects the Human Space",
    description: "Our AI works behind the scenes so you can be fully present. Technology serves the relationship, never replaces it.",
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
  },
];

const coachingLoop = [
  {
    icon: BookOpen,
    number: "1",
    title: "Workbook activity begins",
    description: "Your child works through a hands-on activity designed to build critical thinking.",
    gradient: "from-[#152A6E] to-[#5B7BC4]",
  },
  {
    icon: AlertCircle,
    number: "2",
    title: "Struggle detected",
    description: "The system identifies a productive struggle moment — your child needs guidance, not answers.",
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    icon: MessageCircle,
    number: "3",
    title: "Parent gets a coaching script",
    description: "You receive exactly what to say — personalized to your child's situation and your parenting values.",
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
  },
  {
    icon: Sparkles,
    number: "4",
    title: "Breakthrough moment",
    description: "Your child works through it with your guidance. You both grow — together.",
    gradient: "from-[#9333EA] to-[#E8846B]",
  },
];

const pillars = [
  {
    icon: Target,
    title: "Critical Thinking",
    description: "AI can find answers instantly. Your child needs to learn how to ask the right questions and think through problems from scratch.",
    gradient: "from-[#152A6E] to-[#7CB98B]",
  },
  {
    icon: Heart,
    title: "Handling Frustration",
    description: "When kids struggle and push through with the right support, they build resilience. That's a skill no app can teach them directly.",
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    icon: Lightbulb,
    title: "Asking Good Questions",
    description: "Our activities are designed so kids practice forming questions, not just finding answers. The coaching scripts help parents reinforce this.",
    gradient: "from-[#7CB98B] to-[#152A6E]",
  },
  {
    icon: Palette,
    title: "Problem-Solving From Scratch",
    description: "No multiple choice. No hints on screen. Kids work through problems with their hands, and parents guide them through the hard parts.",
    gradient: "from-[#9333EA] to-[#E8846B]",
  },
];

const values = [
  {
    icon: "❤️",
    title: "Connection Over Consumption",
    description: "Quality time with your child isn't a metric to optimize — it's the whole point.",
    behavior: "Every coaching script is designed for face-to-face moments, not screen time.",
  },
  {
    icon: "🌱",
    title: "Growth Over Perfection",
    description: "Every child develops at their own pace, and that's beautiful.",
    behavior: "Progress tracking shows growth trajectories, never rankings or comparisons.",
  },
  {
    icon: "🤲",
    title: "Tactile Over Digital",
    description: "Physical activities create lasting neural connections and cherished memories.",
    behavior: "Workbooks are hands-on by design. The app coaches you, not your child.",
  },
  {
    icon: "🔒",
    title: "Privacy Over Profit",
    description: "Your family's moments are sacred. Your child's data belongs to you, period.",
    behavior: "All data processing happens locally. We never sell or share family data.",
  },
  {
    icon: "🧠",
    title: "Curiosity Over Curriculum",
    description: "We follow the child's interests, not arbitrary grade-level expectations.",
    behavior: "Missions adapt to what sparks your child's curiosity, not standardized benchmarks.",
  },
  {
    icon: "🫱🏽‍🫲🏻",
    title: "Partnership Over Platform",
    description: "We're here to support your intuition and walk alongside your family's journey.",
    behavior: "Curiosity Circles connect you with real parents, not content feeds.",
  },
];

export function OurApproachPage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-white to-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full mb-6"
            >
              <span className="text-sm font-semibold text-[#2D3436]">Our Approach</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight mb-6 max-w-4xl mx-auto">
              Coaching that starts from your values, delivers in the moment, and{" "}
              <span className="text-[#E8846B]">shows the growth.</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              We believe parents are the most powerful force in a child's development. Our approach equips you with the right words at the right time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Three Commitments */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              Three commitments we make to every family
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {commitments.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="bg-[#FDFBF7] rounded-[20px] p-8 lg:p-10"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className={`inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} mb-6`}>
                  <item.icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-[#2D3436] mb-3">{item.title}</h3>
                <p className="text-[#6B7280] leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Coaching Loop */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              The Coaching Loop
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Every breakthrough follows the same pattern — struggle, support, discovery.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coachingLoop.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative bg-white rounded-[20px] p-8"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="absolute -top-4 -left-4 w-10 h-10 rounded-xl bg-white border-2 border-[#E8ECF4] flex items-center justify-center shadow-md">
                  <span className="text-sm font-bold text-[#152A6E]">{step.number}</span>
                </div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-6 mt-2`}>
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#2D3436] mb-2">{step.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Four Skills */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              The Skills AI Can't Replace
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              AI can code, write, and answer questions. These are the skills your child actually needs to develop.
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
                className="bg-[#FDFBF7] rounded-[20px] p-8 lg:p-10"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className={`inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.gradient} mb-6`}>
                  <pillar.icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-[#2D3436] mb-3">{pillar.title}</h3>
                <p className="text-[#6B7280] leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Science Behind It */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[30px] p-8 md:p-12"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-8">
              The Science Behind It
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  stat: "60%",
                  title: "Deeper Retention",
                  description: "Studies show mixed-media learning increases retention by 60% compared to screens alone.",
                },
                {
                  stat: "3x",
                  title: "Parent Involvement Impact",
                  description: "Children with actively involved parents show 3x faster developmental progress in key cognitive domains.",
                },
                {
                  stat: "6",
                  title: "Developmental Domains",
                  description: "We track growth across cognitive, emotional, social, creative, physical, and linguistic domains.",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className="text-4xl font-bold text-[#152A6E] mb-2">{item.stat}</div>
                  <h3 className="text-lg font-bold text-[#2D3436] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Six Values in Practice */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              Our Values in Practice
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Every decision we make is guided by these principles — and each one translates into a specific platform behavior.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#FDFBF7] rounded-[24px] p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-[#2D3436] mb-3">{value.title}</h3>
                <p className="text-[#6B7280] leading-relaxed mb-4">{value.description}</p>
                <div className="bg-[#E8F5E9] rounded-xl p-4">
                  <p className="text-sm text-[#2D3436] font-medium">{value.behavior}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Story Preview */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="w-12 h-1 bg-[#E8846B] mb-6" />
              <blockquote className="border-l-4 border-[#152A6E] pl-6 py-2">
                <p className="text-xl md:text-2xl italic text-[#2D3436] leading-relaxed mb-4">
                  "We use AI to facilitate human connection, not replace it. True learning happens in the warmth of shared discovery."
                </p>
              </blockquote>
              <p className="text-[#6B7280] leading-relaxed">
                Nayoko Wicaksono founded Mindtific after seeing the same pattern everywhere: parents who deeply care but lack the language and timing to guide their children through struggle.
              </p>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-[#152A6E] font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all mt-4"
                >
                  Read the full story
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#152A6E] via-[#2E4A8E] to-[#152A6E] rounded-[30px] p-8 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8846B]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#7CB98B]/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Discover Your Parenting Style
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Take our 2-minute philosophy quiz and get coaching personalized to your values.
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
