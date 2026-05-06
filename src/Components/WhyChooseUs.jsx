import React from "react";
import { motion } from "framer-motion";
import { FiLink, FiAward, FiCalendar, FiZap, FiUnlock, FiHeadphones } from "react-icons/fi";

const features = [
  {
    title: "No Hiring Hassle",
    desc: "We handle the heavy lifting of sourcing, vetting, and matching so you can focus entirely on building your product without the headache of recruitment.",
    icon: <FiLink className="w-8 h-8" />,
    className: "md:col-span-2 md:row-span-2 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100",
    iconColor: "text-blue-600 bg-blue-100",
  },
  {
    title: "Pre-vetted Experts",
    desc: "Every developer undergoes rigorous technical skill tests and strict portfolio verification to ensure quality.",
    icon: <FiAward className="w-8 h-8" />,
    className: "md:col-span-1 md:row-span-2 bg-white",
    iconColor: "text-emerald-600 bg-emerald-100",
  },
  {
    title: "Flexible Hiring",
    desc: "Hire on your own terms—choose between weekly, monthly, or per-project.",
    icon: <FiCalendar className="w-8 h-8" />,
    className: "md:col-span-1 md:row-span-1 bg-white",
    iconColor: "text-orange-600 bg-orange-100",
  },
  {
    title: "Start in 1Hour",
    desc: "Experience the fastest developer onboarding process in the industry. Go from zero to coding in exactly 60 minutes.",
    icon: <FiZap className="w-8 h-8" />,
    className: "md:col-span-2 md:row-span-1 bg-slate-900 border-slate-800 text-white",
    iconColor: "text-yellow-400 bg-yellow-400/20",
  },
  {
    title: "No Long-term Contracts",
    desc: "Total freedom to scale your engineering team up or down anytime without massive penalties or lock-ins.",
    icon: <FiUnlock className="w-8 h-8" />,
    className: "md:col-span-2 md:row-span-1 bg-white",
    iconColor: "text-purple-600 bg-purple-100",
  },
  {
    title: "Dedicated Support",
    desc: "Your success manager is always just a message away.",
    icon: <FiHeadphones className="w-8 h-8" />,
    className: "md:col-span-1 md:row-span-1 bg-gradient-to-br from-rose-50 to-pink-50 border-pink-100",
    iconColor: "text-pink-600 bg-pink-100",
  },
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            Why Companies <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Choose Us</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600">
            We've eliminated the friction from traditional hiring so you can focus entirely on shipping great products.
          </motion.p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]"
        >
          {features.map((feature, idx) => {
            const isDark = feature.className?.includes('text-white');
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`group border rounded-3xl p-8 flex flex-col justify-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${feature.className || 'bg-white border-slate-200'}`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 ${feature.iconColor}`}>
                  {feature.icon}
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {feature.title}
                </h3>
                <p className={`leading-relaxed md:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}