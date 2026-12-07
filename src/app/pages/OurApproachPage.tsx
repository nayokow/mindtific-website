import { motion } from "motion/react";
import { Heart, ArrowRight, BookOpen, AlertCircle, MessageCircle, Lightbulb, Target, Palette, Sparkles, Shield, Users, Brain, Zap, Eye, RefreshCw, TrendingUp, Layers } from "lucide-react";
import { Link } from "react-router";

const founderPhoto = "/founder.jpg";

const commitments = [
  {
    icon: Heart,
    title: "You Already Know Your Child",
    description: "You know your child better than any app. We give you the words, the timing and an honest mirror — so you can trust what you see.",
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    icon: Sparkles,
    title: "Hard Things Build Strength",
    description: "When your child gets stuck, frustrated or upset, that isn't failure — it's practice. Small hard moments, with you beside them, teach kids they can handle bigger ones.",
    gradient: "from-[#152A6E] to-[#7CB98B]",
  },
  {
    icon: Shield,
    title: "Technology Protects the Human Space",
    description: "The app coaches you quietly so you can be fully present with your child. Technology serves the relationship — it never replaces it.",
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
  },
];

const coachingLoop = [
  {
    icon: Target,
    number: "1",
    title: "Mission begins",
    description: "Your child starts a short, hands-on activity — chosen for their needs and your family's values. 5 to 15 minutes is enough.",
    gradient: "from-[#152A6E] to-[#5B7BC4]",
  },
  {
    icon: Eye,
    number: "2",
    title: "You notice what happened",
    description: "Afterwards, you note what you saw — did they manage on their own, with support, or not yet? \"Not yet\" is normal, not a failure.",
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    icon: MessageCircle,
    number: "3",
    title: "Coaching meets the moment",
    description: "Based on what you saw, you get calm, specific coaching — what to say, what to do, what to watch for — matched to your child's mood and your reflections.",
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
  },
  {
    icon: TrendingUp,
    number: "4",
    title: "Growth becomes visible",
    description: "Each observation adds to your child's picture. Over time you see honest progress — plateaus included — and proof that your effort is working.",
    gradient: "from-[#9333EA] to-[#E8846B]",
  },
];

const pillars = [
  {
    icon: Heart,
    title: "Emotional Intelligence",
    subDomains: "Self-Regulation, Empathy, Emotion Vocabulary, Conflict & Repair",
    description: "Can your child name what they're feeling, calm down, and repair after a disagreement? These are the skills that help kids cope when life gets hard — so we look at them in real moments, not just calm ones.",
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    icon: Target,
    title: "Critical Thinking",
    subDomains: "Questioning Assumptions, Evaluating Evidence, Logical Reasoning, Independent Judgment",
    description: "Can your child spot when something doesn't add up, and make their own judgement instead of waiting to be told? Kids who trust their own thinking need less outside approval.",
    gradient: "from-[#152A6E] to-[#7CB98B]",
  },
  {
    icon: RefreshCw,
    title: "Adaptability",
    subDomains: "Bounce-Back Speed, Accepting Constraints, Navigating New Situations, Flexible Problem-Solving",
    description: "How quickly does your child move from frustration to trying again when plans change? This is resilience in practice — and we look for it when things break, not when everything goes smoothly.",
    gradient: "from-[#7CB98B] to-[#5A9E6F]",
  },
  {
    icon: Lightbulb,
    title: "Creativity",
    subDomains: "Generating Ideas, Combining Concepts, Thriving Under Limits, Originality",
    description: "Do limits spark your child's imagination or stall it? Finding a new way through teaches kids that a setback isn't the end of the road.",
    gradient: "from-[#9333EA] to-[#E8846B]",
  },
  {
    icon: Zap,
    title: "Focus & Persistence",
    subDomains: "Sustained Attention, Effort After Failure, Resisting Distraction, Task Completion",
    description: "Can your child stay with something hard after it stops being fun — and come back to it after walking away? Every return is proof, built from their own effort, that hard doesn't mean impossible.",
    gradient: "from-[#F5A623] to-[#E8846B]",
  },
];

const sciencePrinciples = [
  {
    icon: Layers,
    title: "Scaffolded Challenge",
    description: "Activities are matched to your child's current ability — not too easy, not overwhelming. As they grow, the challenge grows with them. Small wins just beyond reach, with support, are how kids learn \"I can do hard things.\"",
  },
  {
    icon: Zap,
    title: "Measurement Under Disruption",
    description: "We don't measure how your child performs when everything goes smoothly. We measure what happens when the plan breaks — when rules change, resources disappear, or something unexpected happens. That's where resilience shows.",
  },
  {
    icon: Eye,
    title: "Observation-Based Assessment",
    description: "No standardized tests. No child-facing screens scoring answers. Your child is never graded. Instead, you observe real behavior in everyday situations, and those observations build a picture over time.",
  },
  {
    icon: TrendingUp,
    title: "Honest Progress",
    description: "Scores follow your recent observations, so one rough day barely moves them — and a real plateau or dip shows up honestly instead of being hidden. We show the real trajectory, not a flattering curve, because honest data builds parenting confidence that lasts.",
  },
  {
    icon: RefreshCw,
    title: "Transfer Over Performance",
    description: "A mission that goes well matters less than whether your child's behavior changes at the playground, at school, or at the dinner table. We check for real-world transfer — not just in-app success.",
  },
  {
    icon: Brain,
    title: "Parent as Practitioner",
    description: "You're not following a script blindly. The coaching adapts to what you observe, what you feel, and how your child is showing up that day. Over time, you internalize the patterns and trust your own instincts — the app becomes less necessary, not more.",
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
    description: "Every child grows at their own pace — and so does every parent.",
    behavior: "Progress shows honest trajectories — including plateaus — never rankings or comparisons.",
  },
  {
    icon: "🤲",
    title: "Tactile Over Digital",
    description: "Physical activities create lasting neural connections and cherished memories.",
    behavior: "Missions are hands-on by design. The app coaches you, not your child.",
  },
  {
    icon: "🔒",
    title: "Privacy Over Profit",
    description: "Your family's moments are sacred. Your child's data belongs to you, period.",
    behavior: "We never sell your data or show ads, and you can delete everything from inside the app.",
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
    description: "We're here to strengthen your intuition, not replace it.",
    behavior: "Coaching adapts to your reflections and observations — it learns from you, not just about your child.",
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
              Confident parents raise resilient kids.{" "}
              <span className="text-[#E8846B]">Here's how we help.</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              Parents are the most powerful force in a child's life. Our approach gives you the right words at the right time and an honest view of how your child is growing — so you stop second-guessing, and your child builds a strength that doesn't depend on praise.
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

      {/* The Five Pillars */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              Five Inner Strengths
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              The strengths that help a child get through hard things — each broken into four sub-skills, so you can see exactly where your child is growing.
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
                className="bg-white rounded-[20px] p-8 lg:p-10"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className={`inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.gradient} mb-6`}>
                  <pillar.icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-[#2D3436] mb-2">{pillar.title}</h3>
                <p className="text-sm text-[#E8846B] font-medium mb-3">{pillar.subDomains}</p>
                <p className="text-[#6B7280] leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Coaching Loop */}
      <section className="py-16 md:py-24 bg-white">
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
              Every session follows the same calm pattern — play, notice, coach, grow.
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
                className="relative bg-[#FDFBF7] rounded-[20px] p-8"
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

      {/* Grounded in Developmental Science */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              Grounded in Developmental Science
            </h2>
            <p className="text-lg text-[#6B7280] max-w-3xl mx-auto">
              Our approach synthesizes decades of research in developmental psychology, cognitive science, and learning theory into a system that works for real families in real moments.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {sciencePrinciples.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-[20px] p-8"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="inline-flex w-12 h-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#152A6E] to-[#2E4A8E] mb-5">
                  <principle.icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-[#2D3436] mb-3">{principle.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Assessment System */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#FDFBF7] rounded-[30px] p-8 md:p-12"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-4">
              How We Measure Growth
            </h2>
            <p className="text-lg text-[#6B7280] max-w-3xl mb-10">
              No one-time test. No child-facing quizzes. Nothing your child can fail. The picture builds naturally across your first few sessions and deepens with every one after.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "Phase 1",
                  title: "Getting Started",
                  description: "Your child's age and your family's values shape the first missions, so you can start playing together right away — no test first.",
                  stat: "Day 1",
                },
                {
                  step: "Phase 2",
                  title: "Baseline",
                  description: "With each of your first five sessions — one a day — you answer a few quick questions. Together they build a starting picture across all 20 sub-domains, the foundation for seeing real change.",
                  stat: "5 sessions",
                },
                {
                  step: "Phase 3",
                  title: "Ongoing Observation",
                  description: "After missions, you answer brief observation questions about what you noticed. These feed into a weighted system that reflects recent behavior — not a single snapshot or one bad day.",
                  stat: "Continuous",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="relative"
                >
                  <div className="text-sm font-bold text-[#E8846B] mb-2">{item.step}</div>
                  <div className="text-3xl font-bold text-[#152A6E] mb-2">{item.stat}</div>
                  <h3 className="text-lg font-bold text-[#2D3436] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Six Values in Practice */}
      <section className="py-16 md:py-24 bg-[#FDFBF7]">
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
                className="bg-white rounded-[24px] p-8 hover:shadow-lg transition-shadow"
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
      <section className="py-16 md:py-24 bg-white">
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
                Nayoko Wicaksono founded Mindtific after seeing the same pattern everywhere: parents who deeply care but are left guessing whether they're doing enough — and without the words to guide their children through hard moments.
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
                Start from what you already value
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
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
