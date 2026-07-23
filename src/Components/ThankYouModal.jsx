import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaClock, FaUserCheck, FaWhatsapp, FaTimes, FaRocket } from "react-icons/fa";

export const ThankYouModal = ({ isOpen, onClose, userName }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white w-full max-w-lg rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden relative border border-slate-100 p-6 sm:p-8 text-center"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 text-slate-400 hover:text-slate-600 transition-all bg-slate-100 hover:bg-slate-200 rounded-full p-2 z-20 shadow-sm active:scale-95"
              aria-label="Close thank you popup"
            >
              <FaTimes className="w-4 h-4" />
            </button>

            {/* Decorative Top Bar */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 via-blue-600 to-indigo-600" />

            {/* Animated Success Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
              className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5 border-4 border-emerald-100 shadow-inner"
            >
              <FaCheckCircle className="w-8 h-8 sm:w-10 sm:h-10" />
            </motion.div>

            {/* Main Header */}
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
              Thank You{userName ? `, ${userName}` : ""}!
            </h3>

            <p className="text-sm sm:text-base font-semibold text-blue-600 mb-4 sm:mb-5">
              Your consultation request has been received! 🎉
            </p>

            {/* Highlight Message Box */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl sm:rounded-2xl p-4 sm:p-5 mb-5 text-left shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-md shadow-blue-200">
                  <FaUserCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-1">
                    Developer will get in touch with you shortly
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Our technical lead is currently reviewing your project requirements and matching you with the ideal developer. We will reach out via WhatsApp or Email <span className="font-bold text-blue-700">within 1 hour</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Next Steps List */}
            <div className="space-y-2.5 text-left mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">What happens next?</div>
              
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0">1</div>
                <span>Free initial technical assessment of your requirements</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0">2</div>
                <span>Developer profile & portfolio shared directly with you</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0">3</div>
                <span>Instant start — book as low as 1 hour of dev time</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={onClose}
                className="w-full py-3 sm:py-3.5 px-6 rounded-xl sm:rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base transition-all shadow-lg shadow-blue-200 active:scale-[0.98]"
              >
                Got It, Thanks!
              </button>
              
              <a
                href="https://wa.me/919940085858"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-emerald-200 active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-lg" />
                Chat on WhatsApp Now
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ThankYouModal;
