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
      "Download the app and set up your family profile",
      "Take the parenting-style quiz and choose the values that matter most to your family — there's no wrong answer",
      "Get your first mission, with the exact words to say and what to watch for",
    ],
  },
  {
    period: "Your First Week",
    icon: Compass,
    gradient: "from-[#E8846B] to-[#F5A623]",
    steps: [
      "Play a few short sessions together — 5 to 15 minutes is enough",
      "Answer a few quick questions with each of your first five sessions, so we learn where your child is starting from across five inner strengths — not where they \"should\" be",
      "Notice what your child did with your support, and what they did on their own",
      "Get a coaching tip after each session, matched to what you actually saw",
    ],
  },
  {
    period: "Your First Month",
    icon: Award,
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
    steps: [
      "Weekly Bond missions — deeper play designed for the weekend",
      "See honest progress across five inner strengths — plateaus and dips included, never a grade",
      "Earn badges that trace back to real moments, not perfection",
      "Save the breakthroughs with a photo and a note — the first time they calmed down, or tried again, on their own",
    ],
  },
  {
    period: "Your Family's Journey",
    icon: Calendar,
    gradient: "from-[#9333EA] to-[#E8846B]",
    steps: [
      "Growth insights as your observations add up: what you're seeing, what it means, what to try next",
      "Join a Curiosity Circle of parents who share your values — and the wobbly days, not just the wins",
      "Challenges that grow with your child, so the next hard thing feels a little less scary",
      "A year-in-review of your family's growth story — proof of how far you've both come",
    ],
  },
];

const features = [
  {
    title: "Ways to Play",
    icon: Layers,
    description: "Eight short games to play side by side — What Would You Do?, Story Path, Calm Quest, Flip & Talk, Sort It, Spot It, What's Missing?, and Tap Along — plus hands-on missions away from the screen. No score screens, no countdowns, no \"wrong\" buzzer. When your child gets stuck, help arrives gently: a nudge, then a simpler version, then a tip for you.",
  },
  {
    title: "Coaching in the Moment",
    icon: Sparkles,
    description: "Every mission comes with Say, Do, Watch: one line to say, one thing to do, one thing to look for. If your child is upset, the app helps you connect and calm down together first — no mission until they're ready. Afterwards, share what you saw and get a coaching tip matched to it.",
  },
  {
    title: "Honest Progress",
    icon: BarChart3,
    description: "See growth across Emotional Intelligence, Critical Thinking, Adaptability, Creativity, and Focus & Persistence, built only from what you actually observe. Scores follow recent moments, so they can rise, plateau or dip — that's honest, not failure. \"With support\" counts, \"not yet\" is normal, and your child is never compared with anyone else.",
  },
  {
    title: "Badges & Streaks",
    icon: Award,
    description: "Badges celebrate your practice and your child's real moments — showing up, trying again, a new skill used on their own. Your own parent tier grows from Seed to Fruiting as you keep showing up, and streak freezes mean one busy week doesn't wipe out what you've built.",
  },
  {
    title: "Photo Reflections",
    icon: Camera,
    description: "Capture the moments that matter — a face working through something hard, the first time they tried again without being asked. Paired with your notes, they become proof you can look back on whenever you doubt yourself.",
  },
  {
    title: "Curiosity Circles",
    icon: Users,
    description: "Small groups of parents with shared values, monthly goals, and an Activity Wall. A place to share the hard days as well as the good ones — not a content feed or a comparison engine.",
  },
  {
    title: "Tiny Moments",
    icon: Zap,
    description: "Quick 3-minute activities for everyday in-between moments — waiting rooms, car rides, grocery lines. Small, real practice with no prep, so you never feel you have to carve out a perfect hour.",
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
              How confidence builds —{" "}
              <span className="text-[#E8846B]">for both of you</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              No big program to keep up with. Just a small, honest loop you can repeat: pick a focus, play together, notice what you saw, choose one next step. Here's what that looks like over time.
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
              Everything you need to stop guessing
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Each part helps you show up with more confidence — and helps your child build strength from the inside.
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
                Start small. Start today.
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                A few minutes together, the right words, and an honest look at what you saw. That's enough — and it adds up to a child who trusts their own strength.
              </p>
              <AppStoreBadge size="lg" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
