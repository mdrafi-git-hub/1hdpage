import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaUserCheck, FaWhatsapp, FaTimes } from "react-icons/fa";

export const ThankYouModal = ({ isOpen, onClose, userName }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-3 sm:p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white w-full max-w-md sm:max-w-lg rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden relative border border-slate-100 p-4 sm:p-6 text-center max-h-[92vh] flex flex-col my-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-slate-400 hover:text-slate-600 transition-all bg-slate-100 hover:bg-slate-200 rounded-full p-1.5 sm:p-2 z-20 shadow-sm active:scale-95"
              aria-label="Close thank you popup"
            >
              <FaTimes className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Decorative Top Bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 via-blue-600 to-indigo-600" />

            <div className="overflow-y-auto pr-1 -mr-1 space-y-3 sm:space-y-4">
              {/* Animated Success Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-3 sm:border-4 border-emerald-100 shadow-inner shrink-0"
              >
                <FaCheckCircle className="w-6 h-6 sm:w-8 sm:h-8" />
              </motion.div>

              {/* Main Header */}
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Thank You{userName ? `, ${userName}` : ""}!
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-blue-600 mt-0.5">
                  Your consultation request has been received! 🎉
                </p>
              </div>

              {/* Highlight Message Box */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-left shadow-sm">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-md shadow-blue-200">
                    <FaUserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">
                      Developer will get in touch with you shortly
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                      Our technical lead is currently reviewing your project requirements and matching you with the ideal developer. We will reach out via WhatsApp or Email <span className="font-bold text-blue-700">within 1 hour</span>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Next Steps List */}
              <div className="space-y-1.5 text-left bg-slate-50 p-3 sm:p-3.5 rounded-xl border border-slate-100">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">What happens next?</div>

                <div className="flex items-center gap-2.5 text-[11px] sm:text-xs text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">1</div>
                  <span>Free initial technical assessment of your requirements</span>
                </div>
                <div className="flex items-center gap-2.5 text-[11px] sm:text-xs text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">2</div>
                  <span>Developer profile & portfolio shared directly with you</span>
                </div>
                <div className="flex items-center gap-2.5 text-[11px] sm:text-xs text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">3</div>
                  <span>Instant start — book as low as 1 hour of dev time</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 pt-1">
                <button
                  onClick={onClose}
                  className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-blue-200 active:scale-[0.98]"
                >
                  Got It, Thanks!
                </button>

                <a
                  href="https://wa.me/919940085858"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 sm:py-3 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-emerald-200 active:scale-[0.98] flex items-center justify-center gap-1.5"
                >
                  <FaWhatsapp className="text-base" />
                  Chat on WhatsApp Now
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ThankYouModal;
