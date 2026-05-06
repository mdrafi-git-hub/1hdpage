import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How fast can I get a developer?",
    answer:
      "You can get matched with a developer within 24–48 hours. Our extensive pre-vetted talent pool allows us to drastically reduce the typical hiring cycle while maintaining elite quality.",
  },
  {
    question: "What is the minimum budget?",
    answer:
      "Our minimum engagement budget starts from flexible pricing based on project scope. We offer weekly, monthly, and project-based milestones tailored to fit your specific financial requirements.",
  },
  {
    question: "How are developers vetted?",
    answer:
      "All developers go through strict technical screening, rigorous live coding interviews, and deep background checks. Only the top 1% of applicants make it into our active talent pool.",
  },
  {
    question: "Is there a contract lock-in?",
    answer:
      "No, we offer completely flexible contracts with no long-term lock-in or hidden penalties. You have the total freedom to scale your team up or down as your business needs dictate.",
  },
  {
    question: "What if the developer isn't a good fit?",
    answer:
      "We provide quick, seamless replacements at absolutely no extra cost to ensure you always have the right talent for your project. We also offer a 1-week risk-free trial period.",
  },
];

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-slate-50 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-200/30 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200 text-sm font-bold tracking-wide uppercase mb-6 text-blue-700 shadow-sm"
          >
            Got Questions?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight"
          >
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Questions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Everything you need to know about our developer hiring process, pricing, and how we ensure top-tier quality.
          </motion.p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isActive 
                    ? "bg-white border-blue-200 shadow-lg shadow-blue-900/5" 
                    : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-md"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none"
                >
                  <span className={`text-lg font-bold transition-colors duration-300 ${isActive ? "text-blue-600" : "text-slate-900"}`}>
                    {faq.question}
                  </span>

                  <div className={`shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isActive ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-400"}`}>
                    <motion.svg 
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-5 h-5" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </div>
                </button>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                        <p className="text-slate-600 text-lg leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>


      </div>
    </section>
  );
}

export default FAQSection;
