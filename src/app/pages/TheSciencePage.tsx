import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown,
  Zap,
  Eye,
  TrendingUp,
  Target,
  Sparkles,
  ArrowRight,
  Brain,
  BarChart3,
  Award,
  Flame,
  Lock,
  Search,
  RefreshCw,
  Heart,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { AppStoreBadge } from "@/app/components/AppStoreBadge";

/* ───────── Data ───────── */

const steps = [
  {
    number: "01",
    title: "We Read the Moment",
    description:
      "Your energy level and your child's mood are the strongest signals. A tired Tuesday needs a different mission than an energised Saturday. We ask two quick questions and match accordingly.",
    icon: Search,
    accent: "#152A6E",
  },
  {
    number: "02",
    title: "We Pick the Right Mission",
    description:
      "From hundreds of activities, the system selects one that fits your moment, your child's skill level, your family's values, and where growth potential is highest.",
    icon: Target,
    accent: "#E8846B",
  },
  {
    number: "03",
    title: "We Coach You Through It",
    description:
      "Every mission comes with structured guidance: what to say, what to do, what to watch for. If your child gets stuck, you help them work it out instead of rescuing them. If they aren't settled, the coaching adapts to meet them where they are.",
    icon: Sparkles,
    accent: "#7CB98B",
  },
  {
    number: "04",
    title: "You Observe, We Learn",
    description:
      "After each session you answer one question about what you noticed. Your rating and reflections also feed back — telling us what worked, what was hard, and what to adjust.",
    icon: Eye,
    accent: "#9333EA",
  },
  {
    number: "05",
    title: "We Synthesise Growth Insights",
    description:
      "At regular milestones we generate a narrative for you: what patterns we see, what they mean developmentally, and exactly what to try next.",
    icon: TrendingUp,
    accent: "#F5A623",
  },
  {
    number: "06",
    title: "Next Session Gets Smarter",
    description:
      "Your child's scores, your activity preferences, and the growth trajectory all feed the next recommendation. Mission 50 is dramatically better matched than mission 1.",
    icon: Zap,
    accent: "#152A6E",
  },
];

const faqs = [
  {
    question: "Why didn't my child's score go up after our session?",
    answer:
      "Scores follow a pattern of recent observations, so one session rarely moves them much — and a 'not yet' is completely normal. It means that skill didn't show up in that moment, not that your child is failing. Consistent small moments are what shift the picture.",
  },
  {
    question: "Can my child's score go down?",
    answer:
      "Yes, a little — and that's by design. Scores reflect recent behaviour, so a run of harder weeks or a long gap without practising a skill can ease them back. One off day won't. Child development isn't linear, and an honest picture shows you where to lean in next — without ever grading your child or comparing them with anyone else.",
  },
  {
    question: "Why was this specific mission recommended?",
    answer:
      "Mindtific considers your energy level, your child's mood, their developmental profile, your family's values, what has worked before, and variety — so the recommendation balances what your child needs with what works for your family.",
  },
  {
    question:
      "Why did the app suggest co-regulation instead of a mission?",
    answer:
      "Because your child needed you more than they needed an activity. When a child is emotionally overwhelmed they aren't in a state where learning can happen. Mindtific will always guide you to help your child feel safe first. This isn't a failure — it's the most important thing a parent can do.",
  },
  {
    question: "Can Mindtific help a child who has been through something hard?",
    answer:
      "Mindtific isn't therapy and isn't a replacement for professional support. What it does is help you practise everyday skills with your child — naming feelings, calming down, asking for help, trying again — that help children cope when life gets hard. If you're worried about your child after a difficult experience, please talk to your paediatrician or a qualified child mental-health professional.",
  },
  {
    question: "What do 'accelerating', 'steady', and 'emerging' mean?",
    answer:
      "Accelerating growth means recent observations show stronger skill demonstration than the overall average — your child is improving faster. Steady development means consistent, sustainable progress. Emerging patterns means your child is in a natural consolidation phase, which often happens right before a breakthrough.",
  },
  {
    question: "Do points measure how good a parent I am?",
    answer:
      "No. Points measure how often you show up for quality time — not the quality of any single session. A parent who earns 50 points from a five-minute Spark mission gave their child just as meaningful a moment as someone who earned 800 from a longer session. The research is clear: regular, short interactions matter more than occasional long ones.",
  },
];

/* ───────── Components ───────── */

function FaqItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="border-b border-[#E8ECF4] last:border-b-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left cursor-pointer group"
      >
        <span className="text-base md:text-lg font-semibold text-[#2D3436] group-hover:text-[#152A6E] transition-colors pr-4">
          {question}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="mt-1 shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-[#9CA3AF]" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[#6B7280] leading-relaxed text-sm md:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ───────── Page ───────── */

export function TheSciencePage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* ── Hero ── */}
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
              className="inline-flex items-center gap-2 bg-[#F3E8FF] px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#9333EA]" />
              <span className="text-sm font-semibold text-[#2D3436]">
                Evidence-Based
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight mb-6 max-w-4xl mx-auto">
              The science behind{" "}
              <span className="text-[#E8846B]">confidence you can trust</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed mb-8">
              Mindtific isn't a list of activities. It's a learning system that
              gets smarter every time you and your child spend time together —
              and shows you, honestly, that what you're doing is working.
            </p>

            {/* Bridge to Our Approach */}
            <Link to="/our-approach">
              <motion.span
                whileHover={{ gap: "0.75rem" }}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#152A6E] hover:text-[#2E4A8E] transition-colors"
              >
                Built on our approach and five developmental pillars
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── The Learning Loop — 6 Steps ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-4">
              How the learning loop works
            </h2>
            <p className="text-[#6B7280] max-w-xl mx-auto text-base md:text-lg">
              Six steps that make every session better than the last.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="relative bg-[#FDFBF7] rounded-[20px] p-6 md:p-8 group"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <span
                    className="absolute top-6 right-6 text-4xl font-extrabold opacity-[0.07]"
                    style={{ color: step.accent }}
                  >
                    {step.number}
                  </span>

                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: `${step.accent}12` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: step.accent }} />
                  </div>

                  <h3 className="text-lg font-bold text-[#2D3436] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex items-center justify-center mt-10 gap-3"
          >
            <div className="h-px w-12 bg-[#E8ECF4]" />
            <div className="flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full">
              <RefreshCw className="w-4 h-4 text-[#7CB98B]" />
              <span className="text-xs font-semibold text-[#2D3436]">
                Every session makes the next one smarter
              </span>
            </div>
            <div className="h-px w-12 bg-[#E8ECF4]" />
          </motion.div>
        </div>
      </section>

      {/* ── The Safety Gate ── */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#152A6E] to-[#2E4A8E] rounded-[24px] p-8 md:p-12 lg:p-16 relative overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#E8846B] opacity-10 blur-3xl" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6">
                  <Shield className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white">
                    The most important decision
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Connection before instruction
                </h2>
                <p className="text-white/80 leading-relaxed mb-4">
                  If your child is emotionally overwhelmed — crying, shutting
                  down, or in a big feeling — the app will never suggest a
                  learning activity.
                </p>
                <p className="text-white/80 leading-relaxed">
                  Instead, it guides you through co-regulation: helping your
                  child feel safe and connected first. Research is clear — a
                  dysregulated child cannot learn. And every time a child
                  calms down with you beside them, they learn that big feelings
                  pass and they can get through them. This safety gate is the
                  single most important feature in the system.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {[
                  {
                    state: "Calm & focused",
                    result: "Mission matched to the moment",
                    color: "#7CB98B",
                  },
                  {
                    state: "Restless & energised",
                    result: "Active mission with adapted coaching",
                    color: "#F5A623",
                  },
                  {
                    state: "Emotionally flooded",
                    result: "Co-regulation guidance (no mission)",
                    color: "#E8846B",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.state}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex items-start gap-4"
                  >
                    <div
                      className="w-3 h-3 rounded-full shrink-0 mt-1.5"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <p className="text-white text-sm font-semibold">
                        {item.state}
                      </p>
                      <p className="text-white/60 text-sm">{item.result}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── How Scores Work ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full mb-6">
                <TrendingUp className="w-4 h-4 text-[#7CB98B]" />
                <span className="text-sm font-semibold text-[#2D3436]">
                  Growth Tracking
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-6">
                Honest scores, not flattering ones
              </h2>
              <p className="text-[#6B7280] mb-6 leading-relaxed">
                Your child's skill scores follow what you've actually seen
                lately — a weighted picture of recent observations, not a single
                snapshot. One rough day barely moves it. A real pattern does, in
                either direction, because a plateau you can see is one you can
                work with.
              </p>
              <p className="text-[#6B7280] mb-8 leading-relaxed">
                Recent, consistent practice counts most. Scores ease back a
                little when a skill hasn't been practised for a while — a gentle
                nudge to return to it, never a judgement on your child.
              </p>

              <div className="flex flex-col gap-4">
                {[
                  {
                    label: "Independently",
                    sublabel: "Strongest evidence of growth",
                    color: "#7CB98B",
                  },
                  {
                    label: "With support",
                    sublabel: "Real progress — skills grow with help first",
                    color: "#F5A623",
                  },
                  {
                    label: "Not yet",
                    sublabel: "Normal, and part of the picture — never a verdict",
                    color: "#E8ECF4",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="flex items-center gap-4"
                  >
                    <div
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <span className="text-sm font-semibold text-[#2D3436]">
                        {item.label}
                      </span>
                      <span className="text-sm text-[#9CA3AF] ml-2">
                        — {item.sublabel}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div
                className="bg-[#FDFBF7] rounded-[24px] p-8 md:p-10"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <h4 className="text-sm font-semibold text-[#9CA3AF] uppercase tracking-wider mb-6">
                  How observation flows
                </h4>

                {[
                  { step: "1", text: "Complete a quality-time session together" },
                  { step: "2", text: "Answer one simple observation question" },
                  { step: "3", text: "Score updates gradually (never down)" },
                  { step: "4", text: "Growth insight generated at milestones" },
                ].map((item, i) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                    className="flex items-start gap-4 mb-5 last:mb-0"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#152A6E] text-white text-sm font-bold flex items-center justify-center shrink-0">
                      {item.step}
                    </div>
                    <p className="text-sm font-medium text-[#2D3436] pt-1">
                      {item.text}
                    </p>
                  </motion.div>
                ))}

                <div className="mt-6 pt-6 border-t border-[#E8ECF4] flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-[#7CB98B]" />
                  <p className="text-xs text-[#9CA3AF]">
                    Repeat — each session builds on the last
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Growth Insights ── */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-4">
              Insights that actually help
            </h2>
            <p className="text-[#6B7280] max-w-xl mx-auto text-base md:text-lg">
              At regular milestones we turn your observations into a clear,
              actionable narrative about your child's development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "What We See",
                description:
                  "Observable patterns in your child's behaviour based on your accumulated observations over time.",
                gradient: "from-[#152A6E] to-[#5B7BC4]",
                icon: Eye,
              },
              {
                title: "What It Means",
                description:
                  "Age-appropriate developmental context so you understand the significance behind the patterns.",
                gradient: "from-[#E8846B] to-[#F5A623]",
                icon: Brain,
              },
              {
                title: "What To Try Next",
                description:
                  "Specific, actionable guidance and a recommended activity to continue growth in that area.",
                gradient: "from-[#7CB98B] to-[#5A9E6F]",
                icon: ArrowRight,
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="relative overflow-hidden rounded-[24px] text-white p-8"
                style={{
                  background: `linear-gradient(135deg, ${card.gradient.replace("from-[", "").replace("] to-[", ", ").replace("]", "")})`,
                }}
              >
                <card.icon className="w-10 h-10 mb-5 text-white opacity-80" />
                <h3 className="text-xl font-bold mb-3 text-white">{card.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-center text-sm text-[#9CA3AF] mt-8 max-w-lg mx-auto"
          >
            Insights get deeper over time. Early on we share initial signals.
            After many sessions we identify confident trends and offer nuanced
            guidance.
          </motion.p>
        </div>
      </section>

      {/* ── Your Journey as a Parent ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-4">
              Your progress as a parent
            </h2>
            <p className="text-[#6B7280] max-w-xl mx-auto text-base md:text-lg">
              Proof for the days you doubt yourself. Every badge traces back to
              a real moment between you and your child.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Zap,
                title: "Points",
                description:
                  "Recognise every session — quick activities, deep dives, and everything in between. Points reflect showing up, not perfection.",
                color: "#F5A623",
                bg: "#FEF3E2",
              },
              {
                icon: TrendingUp,
                title: "Levels",
                description:
                  "Show your growing expertise. Early levels come fast for quick wins; later levels reward sustained commitment.",
                color: "#152A6E",
                bg: "#E8ECF4",
              },
              {
                icon: Flame,
                title: "Streaks",
                description:
                  "Celebrate consistency with built-in grace periods. Miss a day? Streak freezes earned through regular practice have you covered.",
                color: "#E8846B",
                bg: "#FEF0EC",
              },
              {
                icon: Award,
                title: "Badges",
                description:
                  "25 badges across consistency, growth, and cross-pillar tracks. Each marks a real milestone in your family's journey.",
                color: "#7CB98B",
                bg: "#E8F5E9",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-[#FDFBF7] rounded-[20px] p-6 text-center"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: item.bg }}
                >
                  <item.icon
                    className="w-7 h-7"
                    style={{ color: item.color }}
                  />
                </div>
                <h3 className="text-lg font-bold text-[#2D3436] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-4">
              Common questions
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {faqs.map((faq, i) => (
              <FaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-gradient-to-br from-[#152A6E] to-[#2E4A8E] rounded-[24px] px-8 py-16 md:px-16 md:py-20 text-center"
          >
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#E8846B] opacity-10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-[#7CB98B] opacity-10 blur-3xl" />

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
              See the science in action
            </h2>
            <p className="text-white/70 text-base md:text-lg max-w-lg mx-auto mb-8 relative z-10">
              Start your family's quality-time practice, stop guessing, and
              watch your child grow stronger in ways you can see and trust.
            </p>

            <AppStoreBadge size="lg" className="relative z-10" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
