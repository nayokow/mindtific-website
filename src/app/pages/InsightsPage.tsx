import { motion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { SignUpDialog } from "@/app/components/SignUpDialog";

type Category = "all" | "coaching" | "science" | "founder" | "community";

interface Article {
  title: string;
  excerpt: string;
  category: Category;
  categoryLabel: string;
  readTime: string;
  slug: string;
}

const articles: Article[] = [
  {
    title: "5 Coaching Scripts for When Your Child Says 'I Can't Do It'",
    excerpt: "The words you use in the first 5 seconds of a struggle moment determine whether your child builds resilience or learns helplessness. Here are five scripts that work.",
    category: "coaching",
    categoryLabel: "Coaching Scripts",
    readTime: "4 min read",
    slug: "coaching-scripts-i-cant-do-it",
  },
  {
    title: "The Science of Productive Struggle: Why Getting Stuck Is the Point",
    excerpt: "Research from developmental psychology shows that children who experience guided struggle develop stronger neural pathways for problem-solving. Here's what the data says.",
    category: "science",
    categoryLabel: "Parenting Science",
    readTime: "6 min read",
    slug: "science-productive-struggle",
  },
  {
    title: "Why I Built Mindtific: A Letter from the Founder",
    excerpt: "I saw the same pattern at every playground, every dinner table, every homework session. Parents who care deeply but freeze in the moment. This is the story of why that had to change.",
    category: "founder",
    categoryLabel: "Founder Reflections",
    readTime: "5 min read",
    slug: "why-i-built-mindtific",
  },
  {
    title: "Inside a Curiosity Circle: How 15 Parents Changed Each Other's Lives",
    excerpt: "When Maria joined her first Curiosity Circle, she expected parenting tips. What she found was a group of people who understood the specific loneliness of trying to raise kids intentionally.",
    category: "community",
    categoryLabel: "Community Stories",
    readTime: "7 min read",
    slug: "inside-curiosity-circle",
  },
];

const categoryColors: Record<string, string> = {
  coaching: "bg-[#E8846B]/10 text-[#E8846B]",
  science: "bg-[#152A6E]/10 text-[#152A6E]",
  founder: "bg-[#7CB98B]/10 text-[#7CB98B]",
  community: "bg-[#F5A623]/10 text-[#F5A623]",
};

const filters: { value: Category; label: string }[] = [
  { value: "all", label: "All" },
  { value: "coaching", label: "Coaching Scripts" },
  { value: "science", label: "Parenting Science" },
  { value: "founder", label: "Founder Reflections" },
  { value: "community", label: "Community Stories" },
];

export function InsightsPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  useEffect(() => {
    document.title = "Insights | Mindtific";
  }, []);

  const filteredArticles = activeFilter === "all"
    ? articles
    : articles.filter((a) => a.category === activeFilter);

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-16 bg-gradient-to-b from-white to-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 text-center">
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
              <span className="text-sm font-semibold text-[#2D3436]">Insights</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight mb-6">
              Words for hard moments, science, and{" "}
              <span className="text-[#E8846B]">real stories</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              Free resources for the days you doubt yourself — and for raising a child who can bounce back from hard things.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters + Articles */}
      <section className="py-8 md:py-12">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          {/* Category Filters */}
          <div className="flex gap-2 mb-10 flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeFilter === filter.value
                    ? "bg-[#152A6E] text-white"
                    : "bg-white text-[#6B7280] hover:text-[#152A6E]"
                }`}
                style={activeFilter !== filter.value ? { boxShadow: 'var(--shadow-card)' } : { boxShadow: 'var(--shadow-button)' }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredArticles.map((article, index) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-[30px] p-8 group cursor-pointer"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                {/* Category badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[article.category]}`}>
                    {article.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1 text-[#9CA3AF] text-xs">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </div>
                </div>

                <h2 className="text-xl md:text-2xl font-bold text-[#2D3436] mb-3 group-hover:text-[#152A6E] transition-colors">
                  {article.title}
                </h2>

                <p className="text-[#6B7280] leading-relaxed mb-6">
                  {article.excerpt}
                </p>

                <div className="inline-flex items-center gap-2 text-[#152A6E] font-semibold text-sm group-hover:gap-3 transition-all">
                  Read more
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[#6B7280] text-lg">No articles in this category yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#E8ECF4] to-[#E8F5E9] rounded-[24px] p-8 md:p-12 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#2D3436] mb-3">
              Calm words for hard moments, every week
            </h2>
            <p className="text-lg text-[#6B7280] mb-6 max-w-2xl mx-auto">
              Practical scripts and honest insights that help you parent with more confidence and less guesswork.
            </p>
            <SignUpDialog>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all inline-flex items-center gap-2 cursor-pointer"
                style={{ boxShadow: 'var(--shadow-button)' }}
              >
                Join Mindtific
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </SignUpDialog>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
