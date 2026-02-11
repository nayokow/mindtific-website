import { motion } from "motion/react";
import { BookOpen, AlertCircle, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function MethodologySection() {
  const steps = [
    {
      icon: BookOpen,
      number: "01",
      title: "Kid works through the workbook",
      description: "Your child works through physical activity booklets designed to build critical thinking — no screens involved.",
      gradient: "from-[#152A6E] to-[#5B7BC4]",
    },
    {
      icon: AlertCircle,
      number: "02",
      title: "You get an alert when they're stuck",
      description: "The workbook detects struggle points and sends you a real-time notification: \"Emma is stuck on problem 3.\"",
      gradient: "from-[#E8846B] to-[#F5A623]",
    },
    {
      icon: MessageCircle,
      number: "03",
      title: "The app tells you what to say",
      description: "You get a short coaching script — exactly what to ask so your child thinks through it themselves, without you giving the answer.",
      gradient: "from-[#7CB98B] to-[#5A9E6F]",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-semibold text-[#2D3436]">How It Works</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-6">
            Here's How<br />
            <span className="text-[#E8846B]">It Works</span>
          </h2>

          <p className="text-lg md:text-xl text-[#6B7280] max-w-3xl mx-auto">
            The workbook detects when kids are struggling. The app tells parents exactly what to say. You coach your child through it in 5 seconds.
          </p>
        </motion.div>

        {/* Three Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Connection line (hidden on mobile, shown on desktop between cards) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-[#E8ECF4] to-transparent -translate-x-1/2 z-0" />
              )}

              <div className="relative bg-[#FDFBF7] rounded-[24px] p-8 hover:shadow-lg transition-shadow duration-300 h-full">
                {/* Number badge */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-white border-2 border-[#E8ECF4] flex items-center justify-center shadow-md">
                  <span className="text-lg font-bold text-[#152A6E]">{step.number}</span>
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-6 mt-4 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-[#2D3436] mb-3">
                  {step.title}
                </h3>

                <p className="text-[#6B7280] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link to="/methodology">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#152A6E] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#2E4A8E] transition-all inline-flex items-center gap-2"
              style={{ boxShadow: 'var(--shadow-button)' }}
            >
              Explore Our Full Methodology
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
