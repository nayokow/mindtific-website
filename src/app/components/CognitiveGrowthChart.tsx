import { LineChart, Line, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { motion } from "motion/react";
import { TrendingUp } from "lucide-react";

const mockData = [
  { month: "Jan", value: 20 },
  { month: "Feb", value: 28 },
  { month: "Mar", value: 35 },
  { month: "Apr", value: 48 },
  { month: "May", value: 62 },
  { month: "Jun", value: 75 },
  { month: "Jul", value: 85 },
  { month: "Aug", value: 90 },
];

export function CognitiveGrowthChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm font-semibold text-[#2D3436] mb-1">
            Growth Journey
          </p>
          <p className="text-xs text-[#6B7280]">
            Tracking wonderful moments of development
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#E8F5E9] px-3 py-2 rounded-full">
          <div className="w-2 h-2 rounded-full bg-[#7CB98B] animate-pulse" />
          <span className="text-xs font-medium text-[#7CB98B]">Active</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={mockData}>
          <XAxis 
            dataKey="month" 
            stroke="#E8ECF4" 
            tick={{ fill: '#6B7280', fontSize: 11 }}
            axisLine={{ stroke: '#E8ECF4' }}
          />
          <YAxis 
            stroke="#E8ECF4" 
            tick={{ fill: '#6B7280', fontSize: 11 }}
            axisLine={{ stroke: '#E8ECF4' }}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#152A6E" 
            strokeWidth={3} 
            dot={{ fill: '#7CB98B', r: 4, strokeWidth: 2, stroke: '#ffffff' }}
            activeDot={{ r: 6, fill: '#7CB98B', strokeWidth: 2, stroke: '#ffffff' }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-3 gap-4 pt-6 border-t border-[#E8ECF4]">
        <div className="text-center">
          <p className="text-xs text-[#6B7280] mb-1 font-medium">Current</p>
          <p className="text-2xl font-bold text-[#2D3436]">90</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-[#6B7280] mb-1 font-medium">Growth</p>
          <div className="flex items-center justify-center gap-1">
            <TrendingUp className="w-4 h-4 text-[#7CB98B]" />
            <p className="text-2xl font-bold text-[#7CB98B]">+70%</p>
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs text-[#6B7280] mb-1 font-medium">Journey</p>
          <p className="text-2xl font-bold text-[#2D3436]">8 mos</p>
        </div>
      </div>
    </motion.div>
  );
}
