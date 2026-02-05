import { motion } from "motion/react";
import { BookOpen, Heart } from "lucide-react";

export function GapSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#E8ECF4] to-[#E8F5E9] mb-8"
          >
            <Heart className="w-8 h-8 text-[#152A6E]" />
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3436] mb-6 leading-tight">
            While AI teaches syntax,<br />
            <span className="text-[#152A6E]">we nurture sentiment</span>
          </h2>
          
          <p className="text-lg md:text-xl text-[#6B7280] leading-relaxed max-w-2xl mx-auto mb-12">
            In a world of algorithms, the most human skills matter most. Mindtific helps parents cultivate emotional intelligence, creativity, and connection through hands-on learning.
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { 
                icon: "🌱", 
                title: "Physical Learning", 
                description: "Tactile activities that build real-world understanding" 
              },
              { 
                icon: "❤️", 
                title: "Deeper Bonds", 
                description: "Quality time that strengthens parent-child connection" 
              },
              { 
                icon: "🧠", 
                title: "Critical Thinking", 
                description: "Skills that prepare children for an AI-powered future" 
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="bg-gradient-to-br from-[#E8ECF4] to-[#E8F5E9] rounded-[20px] p-6 text-center"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-[#2D3436] mb-2">{feature.title}</h3>
                <p className="text-sm text-[#6B7280]">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Decorative divider */}
          <motion.div
            className="mt-16 h-1 bg-gradient-to-r from-transparent via-[#7CB98B] to-transparent rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
