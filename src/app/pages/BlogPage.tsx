import { motion } from "motion/react";
import { BookOpen, Calendar, User, ArrowRight } from "lucide-react";

export function BlogPage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-white to-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full mb-6"
            >
              <BookOpen className="w-4 h-4 text-[#2D3436]" />
              <span className="text-sm font-semibold text-[#2D3436]">Our Blog</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight mb-6">
              Insights on Parenting &<br />
              <span className="text-[#E8846B]">Child Development</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#6B7280] leading-relaxed">
              Research-backed articles, practical tips, and stories from families using Mindtific to transform learning at home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Content Area - WordPress Integration */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          {/* Placeholder for WordPress content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[30px] p-8 md:p-16 text-center"
            style={{ boxShadow: '0 4px 24px rgba(21, 42, 110, 0.08)' }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#152A6E] to-[#7CB98B] flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-[#2D3436] mb-4">
              Blog Coming Soon
            </h2>
            
            <p className="text-lg text-[#6B7280] mb-8 max-w-2xl mx-auto">
              We're preparing valuable content about parenting, child development, and meaningful learning. This section will be powered by WordPress for easy content management.
            </p>

            {/* Integration Info */}
            <div className="bg-[#E8F5E9] rounded-2xl p-6 max-w-2xl mx-auto">
              <p className="text-sm text-[#2D3436] leading-relaxed">
                <strong>For WordPress Integration:</strong> This page is ready for your WordPress blog to be embedded or linked. You can install WordPress in a subdirectory (e.g., /blog) or use the WordPress REST API to display posts here.
              </p>
            </div>

            {/* Sample Blog Categories */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Parenting Tips", icon: User, color: "from-[#E8846B] to-[#F5A623]" },
                { title: "Child Development", icon: Calendar, color: "from-[#7CB98B] to-[#5A9E6F]" },
                { title: "Learning Activities", icon: BookOpen, color: "from-[#152A6E] to-[#5B7BC4]" },
              ].map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="bg-[#FDFBF7] rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mx-auto mb-4`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-[#2D3436]">{category.title}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 bg-gradient-to-br from-[#152A6E] via-[#2E4A8E] to-[#152A6E] rounded-[30px] p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Decorative gradient orbs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8846B]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#7CB98B]/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Stay Updated
              </h3>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Subscribe to receive our latest articles on parenting, learning, and child development
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-2xl text-[#2D3436] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#E8846B]"
                />
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#E8846B] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#F5A623] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  style={{ boxShadow: '0 8px 24px rgba(232, 132, 107, 0.3)' }}
                >
                  Subscribe
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
