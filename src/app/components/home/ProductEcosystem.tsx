import { motion } from "motion/react";
import { useRef } from "react";
import { Book, Smartphone, Users, ArrowRight, BookOpen, Heart, Star, Play, CheckCircle } from "lucide-react";
import { AppStoreBadge, APP_STORE_QR_URL } from "@/app/components/AppStoreBadge";

const products = [
  {
    id: 1,
    title: "The Workbooks",
    description: "Physical activity booklets that build critical thinking and problem-solving. Designed to detect when your child is struggling so you can step in at the right moment.",
    icon: Book,
    gradient: "from-[#152A6E] to-[#7CB98B]",
  },
  {
    id: 2,
    title: "The Parent Coaching App",
    description: "Get real-time alerts when your child is stuck, with a short script telling you exactly what to ask. No guesswork — just the right question at the right time.",
    icon: Smartphone,
    gradient: "from-[#E8846B] to-[#F5A623]",
  },
  {
    id: 3,
    title: "AI Home Device (Coming Soon)",
    description: "A privacy-focused device that runs entirely in your home — no data sent to the cloud. More sophisticated coaching guidance while keeping your family's information private.",
    icon: Users,
    gradient: "from-[#7CB98B] to-[#152A6E]",
  },
];

// Custom product visualizations
function AnalogBookVisual() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#E8ECF4] to-[#F5F0E8] flex items-center justify-center p-8">
      <div className="relative">
        {/* Book 1 - Back */}
        <motion.div
          initial={{ rotate: -8, x: -20 }}
          whileInView={{ rotate: -5, x: -15 }}
          transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 w-48 h-64 bg-gradient-to-br from-[#7CB98B] to-[#5A9A6E] rounded-[12px] shadow-2xl"
          style={{ transform: 'perspective(600px) rotateY(15deg)' }}
        >
          <div className="p-6 h-full flex flex-col">
            <BookOpen className="w-10 h-10 text-white/80 mb-auto" />
            <div className="space-y-2">
              <div className="w-20 h-1 bg-white/60 rounded" />
              <div className="w-16 h-1 bg-white/60 rounded" />
            </div>
          </div>
        </motion.div>
        
        {/* Book 2 - Middle */}
        <motion.div
          initial={{ rotate: 0, x: 0, y: 10 }}
          whileInView={{ rotate: 0, x: 0, y: 5 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="absolute top-2 left-6 w-48 h-64 bg-gradient-to-br from-[#152A6E] to-[#2E4A8E] rounded-[12px] shadow-2xl"
        >
          <div className="p-6 h-full flex flex-col">
            <div className="text-white/90 font-bold text-sm mb-2">MINDTIFIC</div>
            <Star className="w-8 h-8 text-[#E8846B] mb-auto" />
            <div className="space-y-2">
              <div className="text-white/70 text-xs">Learning Activities</div>
              <div className="w-full h-1 bg-white/30 rounded" />
              <div className="w-3/4 h-1 bg-white/30 rounded" />
              <div className="w-2/3 h-1 bg-white/30 rounded" />
            </div>
          </div>
        </motion.div>
        
        {/* Book 3 - Front */}
        <motion.div
          initial={{ rotate: 5, x: 40, y: 20 }}
          whileInView={{ rotate: 3, x: 35, y: 15 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative w-48 h-64 bg-gradient-to-br from-[#E8846B] to-[#D67358] rounded-[12px] shadow-2xl"
          style={{ transform: 'perspective(600px) rotateY(-10deg)' }}
        >
          <div className="p-6 h-full flex flex-col">
            <Heart className="w-10 h-10 text-white/90 mb-3" />
            <div className="text-white font-semibold text-lg mb-auto">
              Activity<br />Guide
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-white/80" />
                <div className="w-16 h-0.5 bg-white/60 rounded" />
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-white/80" />
                <div className="w-20 h-0.5 bg-white/60 rounded" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ParentAppVisual() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#FDF6F0] to-[#E8ECF4] flex items-center justify-center p-8">
      <div className="relative">
        {/* Phone frame */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-64 h-[500px] bg-[#2D3436] rounded-[48px] p-3 shadow-2xl"
        >
          {/* Screen */}
          <div className="w-full h-full bg-[#FDFBF7] rounded-[36px] overflow-hidden">
            {/* Status bar */}
            <div className="bg-[#FDFBF7] px-6 pt-3 pb-2 flex justify-between items-center">
              <div className="text-xs font-semibold text-[#2D3436]">9:41</div>
              <div className="flex gap-1">
                <div className="w-4 h-3 bg-[#152A6E] rounded-sm" />
                <div className="w-4 h-3 bg-[#152A6E] rounded-sm" />
                <div className="w-4 h-3 bg-[#7CB98B] rounded-sm" />
              </div>
            </div>
            
            {/* Header */}
            <div className="px-6 py-4 bg-gradient-to-br from-[#152A6E] to-[#2E4A8E]">
              <div className="text-white/70 text-xs mb-1">Coaching Alert</div>
              <div className="text-white font-bold text-lg">Emma needs you</div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              {/* Alert card */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="bg-gradient-to-br from-[#FEF3E2] to-[#F5D4CB] rounded-[16px] p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#E8846B] to-[#D67358] flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">!</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#2D3436] text-sm mb-1">Stuck on Problem 3</div>
                    <div className="text-xs text-[#6B7280]">Pattern recognition activity</div>
                  </div>
                </div>
              </motion.div>

              {/* Script card */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="bg-white rounded-[16px] p-4 shadow-sm"
              >
                <div className="text-xs font-semibold text-[#7CB98B] mb-2">Try saying:</div>
                <div className="text-sm text-[#2D3436] italic">"Can you show me what you tried first?"</div>
              </motion.div>

              {/* Second script */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-white rounded-[16px] p-4 shadow-sm"
              >
                <div className="text-xs font-semibold text-[#7CB98B] mb-2">Then ask:</div>
                <div className="text-sm text-[#2D3436] italic">"What do you notice about these two shapes?"</div>
              </motion.div>

              {/* Success indicator */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="bg-gradient-to-br from-[#E8F5E9] to-[#E8ECF4] rounded-[16px] p-4"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#7CB98B]" />
                  <div className="flex-1 text-sm text-[#2D3436] font-medium">Emma solved it herself</div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function LearningCompanionVisual() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#E8F5E9] to-[#E8ECF4] flex items-center justify-center p-8">
      <div className="relative">
        {/* Main companion device */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-72 h-80"
        >
          {/* Base */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-6 bg-[#2D3436] rounded-full opacity-20 blur-md" />
          
          {/* Device body */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-64 h-72 bg-gradient-to-br from-[#FDFBF7] to-[#F5F0E8] rounded-[32px] shadow-2xl mx-auto"
          >
            {/* Top section - face/screen */}
            <div className="p-8">
              <div className="w-full h-40 bg-gradient-to-br from-[#152A6E] to-[#2E4A8E] rounded-[24px] flex items-center justify-center relative overflow-hidden">
                {/* Friendly interface elements */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <Users className="w-16 h-16 text-white/90" />
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-[#7CB98B] rounded-full flex items-center justify-center"
                  >
                    <Heart className="w-4 h-4 text-white" />
                  </motion.div>
                </motion.div>
                
                {/* Decorative dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-[#E8846B] rounded-full"
                  />
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                    className="w-2 h-2 bg-[#E8846B] rounded-full"
                  />
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
                    className="w-2 h-2 bg-[#E8846B] rounded-full"
                  />
                </div>
              </div>
            </div>
            
            {/* Bottom section - controls */}
            <div className="px-8 pb-8 space-y-3">
              <div className="flex gap-3">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex-1 h-12 bg-gradient-to-br from-[#7CB98B] to-[#5A9A6E] rounded-[16px] flex items-center justify-center"
                >
                  <BookOpen className="w-5 h-5 text-white" />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex-1 h-12 bg-gradient-to-br from-[#E8846B] to-[#D67358] rounded-[16px] flex items-center justify-center"
                >
                  <Play className="w-5 h-5 text-white" />
                </motion.div>
              </div>
              
              <div className="h-10 bg-white/50 rounded-[14px] flex items-center justify-center">
                <motion.div
                  animate={{ width: ["40%", "80%", "40%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1 bg-gradient-to-r from-[#152A6E] to-[#7CB98B] rounded-full"
                />
              </div>
            </div>
          </motion.div>
          
          {/* Floating particles */}
          <motion.div
            animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-8 -right-4 w-8 h-8 bg-[#E8846B] rounded-full opacity-20"
          />
          <motion.div
            animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-1/2 -left-6 w-6 h-6 bg-[#7CB98B] rounded-full opacity-20"
          />
        </motion.div>
      </div>
    </div>
  );
}

export function ProductEcosystem() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const productVisuals = [
    <AnalogBookVisual />,
    <ParentAppVisual />,
    <LearningCompanionVisual />
  ];

  return (
    <section ref={containerRef} className="relative py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
            What You Get
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Workbooks for your child, coaching for you — so every struggle becomes a learning moment instead of a frustration
          </p>
        </motion.div>

        {/* Horizontal Scroll on Desktop */}
        <div className="hidden lg:block">
          <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="flex-shrink-0 w-[450px] bg-white rounded-[20px] overflow-hidden group"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="relative h-[280px] overflow-hidden">
                  {productVisuals[index]}
                  
                  {/* Floating icon */}
                  <div className="absolute bottom-4 left-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center`}>
                      <product.icon className="w-6 h-6 text-white" strokeWidth={2} />
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-[#2D3436] mb-3">
                    {product.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed mb-4">
                    {product.description}
                  </p>
                  
                  <button className="inline-flex items-center gap-2 text-[#152A6E] font-semibold hover:gap-3 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Vertical Stack on Mobile & Tablet */}
        <div className="lg:hidden space-y-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-[20px] overflow-hidden"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="relative h-[220px] overflow-hidden">
                {productVisuals[index]}
                
                {/* Floating icon */}
                <div className="absolute bottom-3 left-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center`}>
                    <product.icon className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#2D3436] mb-2">
                  {product.title}
                </h3>
                <p className="text-[#6B7280] text-sm leading-relaxed mb-3">
                  {product.description}
                </p>
                
                <button className="inline-flex items-center gap-2 text-[#152A6E] font-semibold text-sm hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-br from-[#E8ECF4] to-[#E8F5E9] rounded-[24px] p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-semibold text-[#2D3436] mb-3">
              Stop guessing. Start coaching.
            </h3>
            <p className="text-lg text-[#6B7280] mb-8">
              Give your child the skills AI can't replace — with the guidance you need to help them get there
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <AppStoreBadge size="lg" />
              <div className="flex items-center gap-3">
                <img
                  src={APP_STORE_QR_URL}
                  alt="QR code to download Mindtific on the App Store"
                  className="w-16 h-16 rounded-xl border border-[#D1D5DB]"
                />
                <div className="text-left">
                  <div className="text-sm font-semibold text-[#2D3436]">Scan to download</div>
                  <div className="text-sm text-[#6B7280]">Free · iOS</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}