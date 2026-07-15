import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How does 1Hour Developer work?",
    answer:
      "Simply browse experienced software developers based on your technical requirements, choose the right expert, and book them by the hour. Connect directly through a one-on-one session to discuss your project and start working immediately. Whether you need to fix a bug, build a new feature, deploy an application, or complete any technical task, you can get it done without hiring a full-time developer.",
  },
  {
    question: "What types of projects and technologies do your developers support?",
    answer:
      "Our developers can help with website development, mobile app development, AI applications, frontend and backend development, Full Stack development, WordPress, API integrations, cloud deployment, DevOps, database development, bug fixing, performance optimization, UI improvements, feature development, eCommerce platforms, CMS solutions, hosting, server configuration, payment gateway integration, and many other technical tasks across 200+ technical skills.",
  },
  {
    question: "How do I choose the right developer, and are they verified?",
    answer:
      "Browse detailed developer profiles to review their technical skills, experience, ratings, and areas of expertise before booking. Our platform gives you access to 3,000+ experienced software developers across 200+ technical skills, helping you confidently choose the right expert for your project.",
  },
  {
    question: "Can I book a developer for just one hour, and continue working with the same developer later?",
    answer:
      "Yes. You can book a software developer for as little as one hour and pay only for the time you need. If you're happy with the developer's work, you can easily book additional sessions with the same developer based on their availability or choose another expert if your project requirements change. There's no long-term hiring commitment.",
  },
  {
    question: "How quickly can I get started, and how do payments work?",
    answer:
      "Booking is fast and simple. Browse developer profiles, select the right expert, and schedule a session at a convenient time. All payments are securely processed through the 1Hour Developer platform, providing a safe, transparent, and reliable experience for both clients and developers",
  },
  {
    question: "Why should I choose 1Hour Developer instead of hiring a full-time developer?",
    answer:
      "1Hour Developer makes it easy to find experienced software developers without the hassle of hiring full-time employees. Whether you need help with a website, mobile app, bug fix, deployment, or any technical task, you can quickly connect with the right developer, pay only for the time you need, and get your work done faster."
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
            Need Help?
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
            Everything you need to know before booking a developer. Browse our FAQs (Frequently Asked Questions) to learn how 1Hour Developer works.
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
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isActive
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
