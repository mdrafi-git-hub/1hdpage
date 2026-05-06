import React from "react";
import { motion } from "framer-motion";
import { FaClipboardList, FaBolt, FaRocket } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Share Your Requirements",
    desc: "Tell us exactly what you need — tech stack, timeline, and budget. Our smart form takes less than 60 seconds.",
    icon: (
      <FaClipboardList className="w-10 h-10" />
    ),
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50",
    textColor: "text-blue-600"
  },
  {
    id: 2,
    title: "Get Matched in 1 Hour",
    desc: "Our AI-assisted vetting system instantly matches you with an elite, pre-screened developer who fits your exact needs.",
    icon: (
      <FaBolt className="w-10 h-10" />
    ),
    color: "from-purple-500 to-indigo-500",
    bg: "bg-purple-50",
    textColor: "text-purple-600"
  },
  {
    id: 3,
    title: "Start Building Instantly",
    desc: "Onboard your dedicated developer immediately and start tracking progress the very same day. No red tape, no delays.",
    icon: (
      <FaRocket className="w-10 h-10" />
    ),
    color: "from-emerald-400 to-teal-500",
    bg: "bg-emerald-50",
    textColor: "text-emerald-600"
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

const HowItWorks = () => {
  return (
    <section className="relative w-full bg-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-slate-50 to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-sm font-bold tracking-wide uppercase mb-6 text-blue-600 shadow-sm"
          >
            Simple Process
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-6"
          >
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Works</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            From zero to an elite, pre-vetted developer seamlessly integrated into your team in under 60 minutes.
          </motion.p>
        </div>

        {/* Steps */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-8"
        >
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-100 via-purple-100 to-emerald-100" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={itemVariants}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Number/Icon Container */}
              <div className="relative z-10 mb-8">
                {/* Connecting Line Masking (creates a gap in the line behind the icon) */}
                <div className="absolute inset-0 bg-white scale-[1.3] -z-10 rounded-full hidden md:block" />
                
                <div className={`w-24 h-24 rounded-[2rem] ${step.bg} border-4 border-white shadow-xl shadow-slate-200/50 flex items-center justify-center transform group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-300 relative`}>
                  {/* Step Number Badge */}
                  <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br ${step.color} text-white font-bold text-sm flex items-center justify-center shadow-lg shadow-blue-900/20 ring-4 ring-white`}>
                    {step.id}
                  </div>
                  
                  {/* SVG Icon */}
                  <div className={`${step.textColor} transform group-hover:scale-110 transition-transform duration-300`}>
                    {step.icon}
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-slate-600 leading-relaxed max-w-sm mx-auto text-lg">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;