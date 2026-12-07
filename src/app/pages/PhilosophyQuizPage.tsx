import { motion } from "motion/react";
import { ArrowRight, ArrowLeft, Share2, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { SignUpDialog } from "@/app/components/SignUpDialog";

const values = [
  { id: "curiosity", label: "Curiosity", emoji: "🔍", description: "Following your child's questions wherever they lead" },
  { id: "resilience", label: "Resilience", emoji: "💪", description: "Helping your child bounce back from hard things" },
  { id: "creativity", label: "Creativity", emoji: "🎨", description: "Encouraging original thinking and self-expression" },
  { id: "empathy", label: "Empathy", emoji: "❤️", description: "Understanding and sharing others' feelings" },
  { id: "independence", label: "Independence", emoji: "🦋", description: "Supporting your child's growing autonomy" },
  { id: "collaboration", label: "Collaboration", emoji: "🤝", description: "Learning to work with others toward shared goals" },
  { id: "mindfulness", label: "Mindfulness", emoji: "🧘", description: "Being present and aware in each moment" },
  { id: "adventure", label: "Adventure", emoji: "🌍", description: "Embracing new experiences with openness" },
  { id: "kindness", label: "Kindness", emoji: "🌻", description: "Practicing compassion in daily interactions" },
  { id: "critical-thinking", label: "Critical Thinking", emoji: "🧩", description: "Questioning assumptions and reasoning deeply" },
  { id: "gratitude", label: "Gratitude", emoji: "🙏", description: "Appreciating what you have and sharing abundance" },
  { id: "courage", label: "Courage", emoji: "🦁", description: "Facing fears and trying new things" },
];

interface Archetype {
  name: string;
  emoji: string;
  description: string;
  priority: string;
  color: string;
}

const archetypes: Record<string, Archetype> = {
  explorer: {
    name: "The Explorer",
    emoji: "🧭",
    description: "You believe learning happens through discovery. You encourage your child to ask 'why?' and follow their curiosity wherever it leads. Your home is a laboratory of wonder.",
    priority: "Cognitive development through inquiry-based learning",
    color: "#F5A623",
  },
  nurturer: {
    name: "The Humanist",
    emoji: "🌱",
    description: "You lead with warmth and emotional safety. You know that a child who feels deeply loved will take the risks needed to grow. Connection is your superpower.",
    priority: "Emotional development through secure attachment",
    color: "#7CB98B",
  },
  guide: {
    name: "The Connector",
    emoji: "🏔️",
    description: "You believe in gentle structure and purposeful challenge. You set the conditions for growth and trust your child to rise to the occasion. Resilience is your north star.",
    priority: "Character development through guided struggle",
    color: "#152A6E",
  },
  catalyst: {
    name: "The Catalyst",
    emoji: "✨",
    description: "You believe in sparking transformation. You create environments where creativity, collaboration, and original thinking flourish. Your child sees the world differently because of you.",
    priority: "Creative development through inspired action",
    color: "#E8846B",
  },
};

function getArchetype(selectedValues: string[]): Archetype {
  const explorerValues = ["curiosity", "adventure", "critical-thinking"];
  const nurturerValues = ["empathy", "kindness", "gratitude", "mindfulness"];
  const guideValues = ["resilience", "independence", "courage"];
  const catalystValues = ["creativity", "collaboration"];

  const scores: Record<string, number> = { explorer: 0, nurturer: 0, guide: 0, catalyst: 0 };

  selectedValues.forEach((v) => {
    if (explorerValues.includes(v)) scores.explorer++;
    if (nurturerValues.includes(v)) scores.nurturer++;
    if (guideValues.includes(v)) scores.guide++;
    if (catalystValues.includes(v)) scores.catalyst++;
  });

  const maxScore = Math.max(...Object.values(scores));
  const topArchetype = Object.entries(scores).find(([, score]) => score === maxScore)?.[0] || "explorer";
  return archetypes[topArchetype];
}

export function PhilosophyQuizPage() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [result, setResult] = useState<Archetype | null>(null);

  useEffect(() => {
    document.title = "Discover Your Parenting Style | Mindtific";
  }, []);

  const toggleValue = (id: string) => {
    if (selectedValues.includes(id)) {
      setSelectedValues(selectedValues.filter((v) => v !== id));
    } else if (selectedValues.length < 5) {
      setSelectedValues([...selectedValues, id]);
    }
  };

  const handleReveal = () => {
    const archetype = getArchetype(selectedValues);
    setResult(archetype);
    setStep("result");
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {step === "intro" && (
        <section className="pt-24 md:pt-32 pb-16 md:pb-24">
          <div className="max-w-[800px] mx-auto px-4 md:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="w-4 h-4 text-[#7CB98B]" />
                <span className="text-sm font-semibold text-[#2D3436]">2-Minute Quiz</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight mb-6">
                What kind of parent{" "}
                <span className="text-[#E8846B]">are you?</span>
              </h1>

              <p className="text-lg md:text-xl text-[#6B7280] leading-relaxed mb-10 max-w-xl mx-auto">
                Discover your parenting style in 2 minutes. No right answers, no score — just the values that matter most to your family, and a clear place to start.
              </p>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#152A6E] text-white px-10 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all inline-flex items-center gap-2 text-lg"
                style={{ boxShadow: 'var(--shadow-button)' }}
                onClick={() => setStep("quiz")}
              >
                Start the Quiz
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </section>
      )}

      {step === "quiz" && (
        <section className="pt-24 md:pt-32 pb-16 md:pb-24">
          <div className="max-w-[900px] mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-3">
                  Choose the values that matter most
                </h2>
                <p className="text-lg text-[#6B7280]">
                  Select 3 to 5 values that guide your parenting.{" "}
                  <span className="font-semibold text-[#152A6E]">{selectedValues.length}/5 selected</span>
                </p>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-[#E8ECF4] rounded-full mb-10">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#152A6E] to-[#7CB98B] rounded-full"
                  animate={{ width: `${(selectedValues.length / 5) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
                {values.map((value) => {
                  const isSelected = selectedValues.includes(value.id);
                  const isDisabled = !isSelected && selectedValues.length >= 5;

                  return (
                    <motion.button
                      key={value.id}
                      whileHover={!isDisabled ? { scale: 1.02, y: -2 } : {}}
                      whileTap={!isDisabled ? { scale: 0.98 } : {}}
                      onClick={() => !isDisabled && toggleValue(value.id)}
                      className={`rounded-[20px] p-5 text-left transition-all ${
                        isSelected
                          ? "bg-[#152A6E] text-white ring-2 ring-[#152A6E]"
                          : isDisabled
                          ? "bg-[#F5F2EB] text-[#9CA3AF] cursor-not-allowed"
                          : "bg-white text-[#2D3436] hover:shadow-md cursor-pointer"
                      }`}
                      style={!isSelected && !isDisabled ? { boxShadow: 'var(--shadow-card)' } : {}}
                    >
                      <div className="text-2xl mb-2">{value.emoji}</div>
                      <div className={`font-semibold text-sm mb-1 ${isSelected ? "text-white" : ""}`}>
                        {value.label}
                      </div>
                      <div className={`text-xs leading-relaxed ${isSelected ? "text-white/80" : "text-[#6B7280]"}`}>
                        {value.description}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex justify-between items-center">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep("intro")}
                  className="text-[#6B7280] font-semibold inline-flex items-center gap-2 hover:text-[#152A6E] transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </motion.button>

                <motion.button
                  whileHover={selectedValues.length >= 3 ? { scale: 1.05, y: -2 } : {}}
                  whileTap={selectedValues.length >= 3 ? { scale: 0.95 } : {}}
                  onClick={handleReveal}
                  disabled={selectedValues.length < 3}
                  className={`px-8 py-4 rounded-2xl font-semibold inline-flex items-center gap-2 transition-all ${
                    selectedValues.length >= 3
                      ? "bg-[#152A6E] text-white hover:bg-[#2E4A8E]"
                      : "bg-[#E8ECF4] text-[#9CA3AF] cursor-not-allowed"
                  }`}
                  style={selectedValues.length >= 3 ? { boxShadow: 'var(--shadow-button)' } : {}}
                >
                  Reveal My Style
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {step === "result" && result && (
        <section className="pt-24 md:pt-32 pb-16 md:pb-24">
          <div className="max-w-[800px] mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                className="text-7xl md:text-8xl mb-6"
              >
                {result.emoji}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ backgroundColor: `${result.color}20` }}>
                  <span className="text-sm font-semibold" style={{ color: result.color }}>
                    Your Parenting Style
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] mb-6">
                  {result.name}
                </h1>

                <p className="text-lg md:text-xl text-[#6B7280] leading-relaxed mb-4 max-w-xl mx-auto">
                  {result.description}
                </p>

                <p className="text-base font-medium text-[#152A6E] mb-6 max-w-xl mx-auto">
                  There's no best style. This is where you're already strong — and where to begin.
                </p>

                <div className="bg-white rounded-[20px] p-6 mb-8 max-w-md mx-auto" style={{ boxShadow: 'var(--shadow-card)' }}>
                  <div className="text-sm text-[#6B7280] mb-1">Your top developmental priority</div>
                  <div className="text-[#152A6E] font-semibold">{result.priority}</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <SignUpDialog>
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                      style={{ boxShadow: 'var(--shadow-button)' }}
                    >
                      Get Your Full Profile
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </SignUpDialog>

                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white text-[#152A6E] px-8 py-4 rounded-2xl font-semibold border-2 border-[#E8ECF4] hover:border-[#152A6E] transition-all inline-flex items-center justify-center gap-2"
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: `I'm ${result.name} on Mindtific!`,
                          text: `I just discovered my parenting style: ${result.name}. Take the quiz to find yours!`,
                          url: window.location.href,
                        });
                      }
                    }}
                  >
                    <Share2 className="w-5 h-5" />
                    Share My Result
                  </motion.button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setStep("intro");
                    setSelectedValues([]);
                    setResult(null);
                  }}
                  className="text-[#6B7280] font-medium text-sm hover:text-[#152A6E] transition-colors"
                >
                  Retake the quiz
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
