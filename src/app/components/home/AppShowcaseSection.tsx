import { motion } from "motion/react";
import { useState } from "react";
import { PhoneMockup } from "@/app/components/PhoneMockup";

const appScreens = [
  {
    id: "dashboard",
    label: "Your Dashboard",
    screenshot: "/app-screenshots/home-screen.png",
    alt: "Mindtific home dashboard showing greeting, level, points, and weekly goal",
    headline: "Always know where you are",
    description:
      "Your focus for the week, what you've already done, and what's next — on one calm screen. No backlog. No guilt.",
  },
  {
    id: "missions",
    label: "Mission Library",
    screenshot: "/app-screenshots/missions-screen.png",
    alt: "Mission library showing available journeys and activities",
    headline: "Missions designed for your family",
    description:
      "Short activities matched to your child and your family's values — from calming down after big feelings to trying again when something's hard. Plenty of ways to play keep it fresh.",
  },
  {
    id: "coaching",
    label: "Coaching Moments",
    screenshot: "/app-screenshots/mission-briefing.png",
    alt: "Mission briefing with coaching prompts showing what to say and do",
    headline: "Know what to say in the moment",
    description:
      "Each mission comes with Say, Do, Watch — what to say to your child, what to do, and what to look for. Help them work it out instead of handing them the answer.",
  },
  {
    id: "progress",
    label: "Track Growth",
    screenshot: "/app-screenshots/progress-screen.png",
    alt: "Progress dashboard showing quality time stats, skill insights, and weekly chart",
    headline: "See honest growth over time",
    description:
      "Growth across five inner strengths, built from what you actually saw. Real trajectories — plateaus and dips included, comparisons never. Your effort is visible.",
  },
  {
    id: "history",
    label: "Session History",
    screenshot: "/app-screenshots/insights-screen.png",
    alt: "Session history showing dates and durations of past sessions",
    headline: "Proof for the days you doubt yourself",
    description:
      "Every session captured. Look back at how often you showed up, the moments you noticed, and how far your family has come.",
  },
];

export function AppShowcaseSection() {
  const [activeScreen, setActiveScreen] = useState(0);

  return (
    <section className="py-16 md:py-24 bg-[#FDFBF7]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
            A look inside the app
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Here's what a calmer, more confident practice actually looks like.
          </p>
        </motion.div>

        {/* Desktop: Tabs + Two-column layout */}
        <div className="hidden lg:block">
          <div className="flex gap-2 mb-10 justify-center flex-wrap">
            {appScreens.map((screen, index) => (
              <button
                key={screen.id}
                onClick={() => setActiveScreen(index)}
                className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
                  activeScreen === index
                    ? "bg-[#152A6E] text-white"
                    : "bg-white text-[#6B7280] hover:text-[#152A6E]"
                }`}
                style={
                  activeScreen === index
                    ? { boxShadow: "var(--shadow-button)" }
                    : { boxShadow: "var(--shadow-card)" }
                }
              >
                {screen.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-5 gap-12 items-center"
          >
            {/* Phone Mockup */}
            <div className="col-span-2 flex justify-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <PhoneMockup
                  src={appScreens[activeScreen].screenshot}
                  alt={appScreens[activeScreen].alt}
                  className="w-[260px]"
                />
              </motion.div>
            </div>

            {/* Description */}
            <div className="col-span-3">
              <div className="max-w-lg">
                <h3 className="text-2xl md:text-3xl font-bold text-[#2D3436] mb-4">
                  {appScreens[activeScreen].headline}
                </h3>
                <p className="text-lg text-[#6B7280] leading-relaxed mb-6">
                  {appScreens[activeScreen].description}
                </p>
                <div className="flex items-center gap-2">
                  {appScreens.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeScreen
                          ? "w-8 bg-[#152A6E]"
                          : "w-1.5 bg-[#D1D5DB]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile: Vertical stack */}
        <div className="lg:hidden space-y-10">
          {appScreens.map((screen, index) => (
            <motion.div
              key={screen.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="flex justify-center mb-6">
                <PhoneMockup
                  src={screen.screenshot}
                  alt={screen.alt}
                  className="w-[200px] md:w-[240px]"
                />
              </div>
              <h3 className="text-xl font-bold text-[#2D3436] mb-2">
                {screen.headline}
              </h3>
              <p className="text-[#6B7280] leading-relaxed max-w-md mx-auto">
                {screen.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
