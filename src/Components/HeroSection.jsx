import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LeadModal } from "./LeadModal";
import { FaArrowRight, FaBolt, FaBriefcase, FaGlobe, FaStar, FaRocket, FaWhatsapp } from "react-icons/fa";
import appDevImg from "../assets/app_dev.jpg";
import webDevImg from "../assets/web_dev.jpg";
import saasImg from "../assets/saas.jpg";
import deployImg from "../assets/deployment.jpg";

const images = [
  { src: appDevImg, title: "App Development" },
  { src: webDevImg, title: "Web Development" },
  { src: saasImg, title: "SaaS Solutions" },
  { src: deployImg, title: "Cloud Deployment" }
];

const WHATSAPP_LINK = "https://wa.me/9940085858";
const BOOKING_URL = "https://app.1hourdeveloper.com/developers";

export const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Text Animation variants
  const textContainer = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.04 * i },
    }),
  };

  const textVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } },
  };

  return (
    <section className="relative w-full pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-400/20 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-10 items-center justify-items-center lg:justify-items-stretch">

        {/* LEFT / CENTER CONTENT */}
        <div className="space-y-8 z-10 relative flex flex-col items-center lg:items-start w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={textContainer}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <motion.div variants={textVariant} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 border border-blue-200 text-blue-700 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Highly Skilled Developers Available Across 200+ Technical Skills
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight text-center lg:text-left">
              <motion.span variants={textVariant} className="block">Book On-demand Software Developer</motion.span>
              <motion.span variants={textVariant} className="block mt-2">
                in{' '}
                <motion.span
                  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600 bg-[length:200%_auto]"
                >
                  Minutes
                </motion.span>
              </motion.span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-2xl lg:max-w-lg text-center lg:text-left"
          >
            Hire expert software developers in minutes, not weeks. Browse experienced
            developers, choose the right expert, and get your website, app, code, deployment, or any technical
            task done without the cost and commitment of hiring a full-time developer.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full"
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="group relative inline-flex items-center justify-center gap-2 bg-[#2563EB] text-white px-8 py-3.5 rounded-xl text-base font-semibold overflow-hidden transition-all duration-300 hover:bg-[#1D4ED8] hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto"
            >
              <span className="relative z-10">Get Free Consultation</span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-all duration-700 ease-out group-hover:translate-x-full" />
              <FaArrowRight className="relative z-10 transform transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href="https://wa.me/919940085858"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-3.5 rounded-xl text-base font-semibold overflow-hidden transition-all duration-300 hover:bg-[#20ba56] hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto"
            >
              <FaWhatsapp className="relative z-10 text-2xl group-hover:scale-110 transition-transform duration-300" />
              <span className="relative z-10">WhatsApp</span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-all duration-700 ease-out group-hover:translate-x-full" />
            </a>


          </motion.div>

          {/* TRUST POINTS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-4 pt-6 w-full"
          >
            {[
              { icon: <FaBolt className="text-yellow-500" />, text: "200+ Technical Skills" },
              { icon: <FaBriefcase className="text-blue-500" />, text: "Minimum 1 Hour Booking" },
              { icon: <FaGlobe className="text-emerald-500" />, text: "Start Immediately" },
            ].map((point, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-700 font-medium">
                <div className="w-8 h-8 rounded-full bg-slate-200/50 flex items-center justify-center text-sm shadow-sm border border-slate-200">
                  {point.icon}
                </div>
                {point.text}
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT IMAGE / UI */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-xl lg:max-w-lg lg:ml-auto mt-8 lg:mt-0"
        >
          {/* Main Image Container */}
          <div className="relative z-10 bg-white rounded-[2rem] shadow-2xl p-2 border border-slate-100 h-[300px] sm:h-[400px]">
            <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={images[currentImage].src}
                    alt={images[currentImage].title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Elegant Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Service Title */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <motion.div
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="text-white font-extrabold text-2xl sm:text-3xl tracking-tight drop-shadow-lg"
                    >
                      {images[currentImage].title}
                    </motion.div>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.8, duration: 0.6 }}
                      className="h-1 w-12 bg-blue-500 mt-3 rounded-full origin-left"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 shadow-inner pointer-events-none" />
            </div>
          </div>

          {/* FLOATING CARD - SATISFACTION */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-2 sm:-left-8 z-20 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl p-4 border border-slate-100 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[32, 44, 68].map((imgId, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${imgId}`} alt="client" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                >
                  {images[currentImage].title}
                </motion.div>
              </AnimatePresence>
              <div className="flex items-center gap-1 font-extrabold text-slate-900">
                <FaStar className="text-yellow-400 text-lg" /> 4.9/5
              </div>
            </div>
          </motion.div>

          {/* FLOATING CARD - SPEED */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -top-6 -right-2 sm:-right-6 z-20 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl p-4 border border-slate-100 flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <FaRocket className="text-xl" />
            </div>
            <div>
              <div className="text-slate-900 font-extrabold text-lg leading-none mb-1">1Hour</div>
              <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wide">Developer</div>
            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* LEAD FORM MODAL */}
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
