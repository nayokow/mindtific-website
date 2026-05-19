import { motion } from "motion/react";
import { ArrowRight, Smartphone, Compass, Award, Calendar, Users, Camera, BarChart3, Sparkles, Gamepad2, Wind, Layers, MessageSquareQuote, Map, Zap } from "lucide-react";
import { useState } from "react";
import { AppStoreBadge } from "@/app/components/AppStoreBadge";
import { AppShowcaseSection } from "@/app/components/home/AppShowcaseSection";

const timeline = [
  {
    period: "Your First Day",
    icon: Smartphone,
    gradient: "from-[#152A6E] to-[#5B7BC4]",
    steps: [
      "Download the app and create your family profile",
      "Take the philosophy quiz to discover your parenting style",
      "Complete a short diagnostic to understand your child's starting point across all five pillars",
      "Receive your first mission — personalized to your child's needs and your values",
    ],
  },
  {
    period: "Your First Week",
    icon: Compass,
    gradient: "from-[#E8846B] to-[#F5A623]",
    steps: [
      "Build your child's baseline across 20 developmental sub-domains over four short sessions",
      "Experience your first coaching script after a mission — tailored to what you observed",
      "Start the habit of observe, reflect, coach — 5 to 15 minutes a day",
      "See your child's initial developmental profile take shape",
    ],
  },
  {
    period: "Your First Month",
    icon: Award,
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
    steps: [
      "Weekly Bond missions — deeper activities designed for weekend quality time",
      "Earn badges for consistency and developmental breakthroughs",
      "See honest progress across five pillars on your dashboard — including plateaus",
      "Capture breakthrough moments with photos and coaching context",
    ],
  },
  {
    period: "Your Family's Journey",
    icon: Calendar,
    gradient: "from-[#9333EA] to-[#E8846B]",
    steps: [
      "Unlock growth insights as observations accumulate — real patterns, not platitudes",
      "Join a Curiosity Circle of parents with shared values and real accountability",
      "Seasonal challenges that grow with your child's developmental stage",
      "Year-in-review showing your family's growth story across all five pillars",
    ],
  },
];

const features = [
  {
    title: "Mission Formats",
    icon: Layers,
    description: "Six activity formats — Choice Cards, Story Paths, Calm Quests, Flashcard Flips, Sort Its, and Classic guided activities. Each designed to develop specific pillars through hands-on engagement, not screen time.",
  },
  {
    title: "Smart Coaching",
    icon: Sparkles,
    description: "After each mission, you share what you observed — your child's mood, moments of struggle or connection. The system matches your input to a personalized coaching script based on the pillar, your reflections, and your child's current state.",
  },
  {
    title: "Progress Dashboard",
    icon: BarChart3,
    description: "Track growth across all five pillars — Emotional Intelligence, Critical Thinking, Adaptability, Creativity, and Focus & Persistence — each with four sub-domains. Scores reflect recent behavior and can go up or down. Honest data, not flattering curves.",
  },
  {
    title: "Badge System",
    icon: Award,
    description: "Earn badges for consistency (weekly streaks), growth (reaching new skill tiers), and cross-pillar development. Parent growth tiers run from Seed to Fruiting — marking your practice, not just your child's progress.",
  },
  {
    title: "Photo Reflections",
    icon: Camera,
    description: "Capture moments during missions — a photo of your child working through a problem, a candid breakthrough. Paired with your coaching notes, these become a rich record of your family's growth journey.",
  },
  {
    title: "Curiosity Circles",
    icon: Users,
    description: "Small groups of parents with shared values, monthly goals, and an Activity Wall. Real community and accountability — not a content feed or comparison engine.",
  },
  {
    title: "Tiny Moments",
    icon: Zap,
    description: "Quick 3-minute micro-activities for everyday situations — waiting rooms, car rides, grocery lines. Every moment is an opportunity for a small developmental win.",
  },
  {
    title: "Kid Quote Journal",
    icon: MessageSquareQuote,
    description: "Capture the things your child says that reveal how they're thinking. These quotes become a searchable record of how their mind is growing — and make beautiful memories.",
  },
  {
    title: "Family Compass",
    icon: Map,
    description: "A living document of your family's values, mission, and parenting intentions. Keeps both parents aligned and gives your child a clear sense of who your family is.",
  },
];

export function HowItWorksPage() {
  const [activeFeature, setActiveFeature] = useState(0);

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
              <span className="text-sm font-semibold text-[#2D3436]">How It Works</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight mb-6 max-w-4xl mx-auto">
              From your first day to{" "}
              <span className="text-[#E8846B]">your family's journey</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              Mindtific grows with you. Here's what your practice looks like over time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <div className="space-y-12">
            {timeline.map((phase, phaseIndex) => (
              <motion.div
                key={phase.period}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: phaseIndex * 0.1 }}
                className="bg-[#FDFBF7] rounded-[24px] p-8 md:p-10"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${phase.gradient} flex items-center justify-center flex-shrink-0`}>
                    <phase.icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-[#2D3436] mb-6">
                      {phase.period}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {phase.steps.map((step, stepIndex) => (
                        <motion.div
                          key={stepIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + stepIndex * 0.1, duration: 0.4 }}
                          className="flex items-start gap-3"
                        >
                          <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${phase.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <span className="text-white text-xs font-bold">{stepIndex + 1}</span>
                          </div>
                          <p className="text-[#6B7280] leading-relaxed">{step}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Showcase */}
      <AppShowcaseSection />

      {/* Product Deep-Dive */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              Everything in your toolkit
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Each feature is designed to deepen your connection with your child and make growth visible.
            </p>
          </motion.div>

          {/* Desktop: Tab-style layout */}
          <div className="hidden md:block">
            <div className="flex gap-2 mb-8 flex-wrap">
              {features.map((feature, index) => (
                <button
                  key={feature.title}
                  onClick={() => setActiveFeature(index)}
                  className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                    activeFeature === index
                      ? "bg-[#152A6E] text-white"
                      : "bg-white text-[#6B7280] hover:text-[#152A6E]"
                  }`}
                  style={activeFeature === index ? { boxShadow: 'var(--shadow-button)' } : { boxShadow: 'var(--shadow-card)' }}
                >
                  {feature.title}
                </button>
              ))}
            </div>

            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-[24px] p-8 md:p-12"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#152A6E] to-[#7CB98B] flex items-center justify-center flex-shrink-0">
                  {(() => {
                    const Icon = features[activeFeature].icon;
                    return <Icon className="w-8 h-8 text-white" />;
                  })()}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#2D3436] mb-3">
                    {features[activeFeature].title}
                  </h3>
                  <p className="text-lg text-[#6B7280] leading-relaxed">
                    {features[activeFeature].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile: Stacked cards */}
          <div className="md:hidden space-y-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-[20px] p-6"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#152A6E] to-[#7CB98B] flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#2D3436] mb-1">{feature.title}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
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
                Start Your Practice
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Join families who are building confidence, connection, and curiosity — one coaching moment at a time.
              </p>
              <AppStoreBadge size="lg" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
