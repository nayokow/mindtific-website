import { motion } from "motion/react";
import { BookOpen, Heart, Users, TrendingUp, Clock, Target, Play, CheckCircle2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from "recharts";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { SignUpDialog } from "@/app/components/SignUpDialog";

export function MethodologyPage() {
  const steps = [
    {
      icon: BookOpen,
      iconBg: "from-[#152A6E] to-[#5B7BC4]",
      number: "1",
      title: "Read Together",
      description: "Start with our beautifully illustrated physical books. Reading aloud sparks imagination and deepens your connection.",
      details: [
        "Age-appropriate stories designed by educators",
        "Tactile learning that builds comprehension",
        "Quality bonding time without screens"
      ]
    },
    {
      icon: Heart,
      iconBg: "from-[#E8846B] to-[#F5A623]",
      number: "2",
      title: "Play & Learn",
      description: "Extend the story with our interactive app. Your child eagerly returns to reading after fun, purposeful screen-based activities.",
      details: [
        "Games that reinforce story concepts",
        "Multi-sensory engagement",
        "Screen time with educational purpose"
      ]
    },
    {
      icon: Users,
      iconBg: "from-[#7CB98B] to-[#5A9E6F]",
      number: "3",
      title: "Track Progress",
      description: "Check your parent dashboard to see real-time growth. Our insights help you support what matters, one week at a time.",
      details: [
        "Developmental milestone tracking",
        "Personalized activity suggestions",
        "Celebrate growth without pressure"
      ]
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      iconColor: "text-[#7CB98B]",
      iconBg: "bg-[#7CB98B]/10",
      title: "Deeper Retention",
      description: "Studies show mixed-media learning increases retention by 60% compared to screens alone.",
    },
    {
      icon: Heart,
      iconColor: "text-[#E8846B]",
      iconBg: "bg-[#E8846B]/10",
      title: "Emotional Safety",
      description: "Your presence during learning creates a calming, emotionally safe space for deeper engagement.",
    },
    {
      icon: Clock,
      iconColor: "text-[#152A6E]",
      iconBg: "bg-[#152A6E]/10",
      title: "Quality Screen Time",
      description: "Transform passive consumption into active participation—the screen becomes a tool, not a replacement.",
    },
    {
      icon: Target,
      iconColor: "text-[#9B86F5]",
      iconBg: "bg-[#9B86F5]/10",
      title: "Developmental Focus",
      description: "Activities designed around key developmental windows ensure optimal growth at every stage.",
    },
  ];

  // Skill growth data
  const activityData = [
    { name: "Creativity", value: 85, color: "#E8846B" },
    { name: "Adaptability", value: 65, color: "#7CB98B" },
    { name: "Critical Thinking", value: 75, color: "#152A6E" },
    { name: "EQ", value: 80, color: "#9B86F5" },
  ];

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-white to-[#FDFBF7]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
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
                <span className="text-sm font-semibold text-[#2D3436]">Our Methodology</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3436] leading-tight">
                Learning Together,<br />
                <span className="text-[#E8846B]">Not Just Screentime</span>
              </h1>
              
              <p className="text-lg md:text-xl text-[#6B7280] leading-relaxed">
                Our methodology brings parents back into the learning loop. We combine digital schooling with tangible activities for physical skills and parental guidance.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <SignUpDialog>
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all cursor-pointer"
                    style={{ boxShadow: 'var(--shadow-button)' }}
                  >
                    Get Early Access
                  </motion.button>
                </SignUpDialog>
                
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white text-[#152A6E] px-8 py-4 rounded-2xl font-semibold border-2 border-[#152A6E] hover:bg-[#E8ECF4] transition-all inline-flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" fill="#152A6E" />
                  Watch Video
                </motion.button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E8846B] to-[#F5A623] flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" fill="white" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-[#2D3436]">10,000+</div>
                    <div className="text-xs text-[#6B7280]">Families</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#152A6E] to-[#7CB98B] flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-[#2D3436]">50,000+</div>
                    <div className="text-xs text-[#6B7280]">Activities</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center"
            >
              <motion.div
                className="relative z-10 w-full h-full rounded-[30px] overflow-hidden"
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
                  src="https://images.unsplash.com/photo-1758687126380-cc2214b028e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBsZWFybmluZyUyMGFjdGl2aXR5JTIwcXVhbGl0eSUyMHRpbWV8ZW58MXx8fHwxNzcwMTMyNjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Family learning together"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Decorative gradient orbs */}
              <div className="absolute top-1/4 -right-12 w-48 h-48 bg-[#E8846B]/10 rounded-full blur-3xl" />
              <div className="absolute bottom-1/4 -left-12 w-48 h-48 bg-[#7CB98B]/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Simple Steps Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-4">
              Simple Steps to Smarter Play
            </h2>
            
            <p className="text-lg md:text-xl text-[#6B7280] max-w-3xl mx-auto">
              No complicated setups. Just a seamless blend of analog play and the best tech designed for busy families.
            </p>
          </motion.div>

          {/* Three Steps with Details */}
          <div className="space-y-16 mb-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-start gap-4 mb-6">
                    <div 
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.iconBg} flex items-center justify-center relative flex-shrink-0`}
                      style={{ boxShadow: '0 4px 16px rgba(21, 42, 110, 0.15)' }}
                    >
                      <step.icon className="w-10 h-10 text-white" />
                      
                      {/* Small number badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white border-2 border-[#152A6E] flex items-center justify-center">
                        <span className="text-sm font-bold text-[#152A6E]">{step.number}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-[#2D3436] mb-3">
                        {step.title}
                      </h3>

                      <p className="text-lg text-[#6B7280] leading-relaxed mb-6">
                        {step.description}
                      </p>

                      <ul className="space-y-3">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[#7CB98B] flex-shrink-0 mt-0.5" />
                            <span className="text-[#6B7280]">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="bg-[#FDFBF7] rounded-[24px] p-8 md:p-12" style={{ boxShadow: '0 4px 24px rgba(21, 42, 110, 0.06)' }}>
                    <div className="aspect-square bg-gradient-to-br from-[#E8ECF4] to-[#E8F5E9] rounded-2xl flex items-center justify-center">
                      <step.icon className={`w-24 h-24 text-[#152A6E]/20`} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Why Human-in-the-Loop Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#FDFBF7] rounded-[30px] p-8 md:p-12"
          >
            <div className="mb-12">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2D3436] mb-4">
                Why 'Human-in-the-Loop'?
              </h3>
              <p className="text-lg text-[#6B7280] max-w-2xl">
                Technology is a tool, not a replacement. Research proves that meaningful human connection is irreplaceable in a child's formative years.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              {/* Left: Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className={`w-12 h-12 rounded-xl ${benefit.iconBg} flex items-center justify-center flex-shrink-0`}>
                      <benefit.icon className={`w-6 h-6 ${benefit.iconColor}`} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#2D3436] mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-sm text-[#6B7280] leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right: Activity Snapshot Chart */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-[24px] p-6 md:p-8 lg:sticky lg:top-8"
                style={{ boxShadow: '0 4px 24px rgba(21, 42, 110, 0.08)' }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-lg font-bold text-[#2D3436]">Skill Growth</h4>
                  <span className="text-xs font-semibold text-[#7CB98B] bg-[#E8F5E9] px-3 py-1 rounded-full">
                    TRACKING
                  </span>
                </div>

                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityData} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF4" vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                        ticks={[0, 25, 50, 75, 100]}
                      />
                      <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                        {activityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <p className="text-xs text-[#6B7280] text-center mt-4 italic">
                  Track your child's growth across the skills that matter most
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#152A6E] via-[#2E4A8E] to-[#152A6E] rounded-[30px] p-8 md:p-16 text-center relative overflow-hidden"
          >
            {/* Decorative gradient orbs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8846B]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#7CB98B]/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Transform Learning?
              </h3>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Join thousands of families building smarter, kinder minds through meaningful connection
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#E8846B] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#F5A623] transition-all"
                  style={{ boxShadow: '0 8px 24px rgba(232, 132, 107, 0.3)' }}
                >
                  Get Your First Kit
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent text-white px-8 py-4 rounded-2xl font-semibold border-2 border-white hover:bg-white/10 transition-all"
                >
                  View Sample Lesson
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}