import { motion } from "motion/react";
import { Smartphone, Monitor } from "lucide-react";
import { AppStoreBadge, APP_STORE_QR_URL } from "@/app/components/AppStoreBadge";
import { SignUpDialog } from "@/app/components/SignUpDialog";

export function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] pt-16 md:pt-20">
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#7CB98B] rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-[#2D3436]">Now Available on iOS</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight mb-4">
              Download<br />
              <span className="text-[#152A6E]">Mindtific</span>
            </h1>
            <p className="text-lg md:text-xl text-[#6B7280] max-w-xl mx-auto mb-12">
              The parenting app that helps you stop second-guessing — with calm words for hard moments and an honest view of how your child is growing.
            </p>
          </motion.div>

          {/* iOS Download Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-md mx-auto bg-white rounded-[28px] p-8 md:p-10 border border-[#E8ECF4] mb-6"
            style={{ boxShadow: "0 8px 32px rgba(21, 42, 110, 0.08)" }}
          >
            <div className="flex items-center justify-center w-16 h-16 bg-black rounded-2xl mx-auto mb-5">
              <svg viewBox="0 0 24 24" className="w-9 h-9" fill="white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-[#2D3436] mb-1">iOS App</h2>
            <p className="text-sm text-[#6B7280] mb-6">iPhone · iOS 16.0 or later · Free</p>

            <AppStoreBadge size="lg" className="w-full justify-center mb-8" />

            {/* QR Code */}
            <div className="border-t border-[#E8ECF4] pt-6">
              <p className="text-xs text-[#9CA3AF] mb-4 font-medium uppercase tracking-wide">Or scan to download</p>
              <div className="flex items-center justify-center">
                <div className="p-3 bg-white rounded-2xl border border-[#E8ECF4] inline-block">
                  <img
                    src={APP_STORE_QR_URL}
                    alt="QR code to download Mindtific on the App Store"
                    className="w-32 h-32"
                  />
                </div>
              </div>
              <p className="text-xs text-[#9CA3AF] mt-3">Point your iPhone camera at the code</p>
            </div>
          </motion.div>

          {/* Android Coming Soon Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="max-w-md mx-auto bg-[#F5F2EB] rounded-[28px] p-8 md:p-10 border border-[#E8ECF4] mb-16"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-[#E8ECF4] rounded-2xl mx-auto mb-5">
              <Smartphone className="w-8 h-8 text-[#9CA3AF]" />
            </div>

            <h2 className="text-2xl font-bold text-[#2D3436] mb-1">Android App</h2>
            <p className="text-sm text-[#6B7280] mb-6">Coming soon to Google Play</p>

            <SignUpDialog>
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#152A6E] text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#2E4A8E] transition-all cursor-pointer"
                style={{ boxShadow: "0 4px 12px rgba(21, 42, 110, 0.2)" }}
              >
                Notify me when it's ready
              </motion.button>
            </SignUpDialog>
          </motion.div>
        </div>
      </section>

      {/* App Preview Highlights */}
      <section className="py-12 md:py-16 bg-[#F5F2EB]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <h3 className="text-xl font-bold text-[#2D3436] text-center mb-10">What's inside the app</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "🎯", title: "Everyday Missions", desc: "Short, playful activities for kids aged 2–8, mostly away from the screen" },
              { icon: "💬", title: "Words for Hard Moments", desc: "Say, Do, Watch — one calm line when you need it most" },
              { icon: "📈", title: "Honest Progress", desc: "Watch five inner strengths grow — plateaus included, never a grade" },
              { icon: "🏆", title: "Celebrate Showing Up", desc: "Points, streaks, and 25 badges that reward practice, not perfection" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-white rounded-[20px] p-6 border border-[#E8ECF4]"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="text-sm font-bold text-[#2D3436] mb-1">{item.title}</div>
                <div className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Desktop CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 text-center">
          <Monitor className="w-10 h-10 text-[#9CA3AF] mx-auto mb-4" />
          <p className="text-[#6B7280] text-base max-w-md mx-auto">
            On desktop? Scan the QR code above with your iPhone camera, or visit this page on your phone to download directly.
          </p>
        </div>
      </section>
    </div>
  );
}
