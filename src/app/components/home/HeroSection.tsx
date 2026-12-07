import { motion } from "motion/react";
import { Heart, BarChart3, Compass, ArrowRight, Sparkles } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { Link } from "react-router";
import { AppStoreBadge, APP_STORE_QR_URL } from "@/app/components/AppStoreBadge";

export function HeroSection() {
  return (
    <section className="min-h-screen pt-16 md:pt-20 flex items-center bg-[#FDFBF7]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6 md:space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full"
            >
              <span className="w-2 h-2 bg-[#7CB98B] rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-[#2D3436]">Confidence for parents. Resilience for kids.</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight">
              Know you're doing enough.<br />
              <span className="text-[#E8846B]">Raise a kid who can handle hard things.</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6B7280] leading-relaxed max-w-xl">
              Mindtific ends the guessing. Everyday moments of play give you the words to say, an honest record of what you actually saw, and one clear next step. You stop second-guessing — and your child builds a strength that doesn't depend on applause.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/quiz">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                  style={{ boxShadow: 'var(--shadow-button)' }}
                >
                  Discover Your Parenting Style
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>

              <Link to="/how-it-works">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white text-[#152A6E] px-8 py-4 rounded-2xl font-semibold border-2 border-[#E8ECF4] hover:border-[#152A6E] transition-all w-full sm:w-auto"
                >
                  See How It Works
                </motion.button>
              </Link>
            </div>

            {/* App Store download */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex items-center gap-5 pt-2"
            >
              <AppStoreBadge size="md" />
              <div className="hidden md:flex items-center gap-3">
                <img
                  src={APP_STORE_QR_URL}
                  alt="QR code to download Mindtific on the App Store"
                  className="w-20 h-20 rounded-lg border border-[#E8ECF4]"
                />
                <div>
                  <div className="text-xs font-semibold text-[#2D3436]">Scan to download</div>
                  <div className="text-xs text-[#6B7280]">Free · iOS</div>
                </div>
              </div>
            </motion.div>

            {/* Key differentiators */}
            <div className="flex items-center gap-6 pt-6 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E8846B] to-[#F5A623] flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#2D3436]">Honest Progress</div>
                  <div className="text-sm text-[#6B7280]">Never graded or compared</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#152A6E] to-[#7CB98B] flex items-center justify-center">
                  <Compass className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#2D3436]">One Next Step</div>
                  <div className="text-sm text-[#6B7280]">Not another to-do list</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7CB98B] to-[#5A9E6F] flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" fill="white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#2D3436]">Words for Hard Moments</div>
                  <div className="text-sm text-[#6B7280]">Say · Do · Watch</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative h-[500px] lg:h-[600px]"
          >
            {/* Main hero image */}
            <motion.div
              className="absolute inset-0 rounded-[30px] overflow-hidden"
              style={{ boxShadow: '0 20px 60px rgba(21, 42, 110, 0.15)' }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758598737990-83994c6a19d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJlbnQlMjBjaGlsZCUyMHJlYWRpbmclMjBib29rJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzcwMDQ2MzQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Parent and child reading together"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating card - alert notification */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl z-10"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E8846B] to-[#F5A623] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-[#6B7280]">You noticed this week</div>
                  <div className="text-sm font-bold text-[#2D3436]">Calmed down on her own</div>
                </div>
              </div>
            </motion.div>

            {/* Floating card - coaching script */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl z-10"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7CB98B] to-[#5A9E6F] flex items-center justify-center">
                  <span className="text-white text-lg font-bold">💬</span>
                </div>
                <div>
                  <div className="text-xs text-[#6B7280]">Try saying</div>
                  <div className="text-sm font-bold text-[#2D3436]">"That was hard. What could you try?"</div>
                </div>
              </div>
            </motion.div>

            {/* Decorative gradient orbs */}
            <div className="absolute -z-10 top-1/4 -right-12 w-48 h-48 bg-[#E8846B]/10 rounded-full blur-3xl" />
            <div className="absolute -z-10 bottom-1/4 -left-12 w-48 h-48 bg-[#7CB98B]/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}