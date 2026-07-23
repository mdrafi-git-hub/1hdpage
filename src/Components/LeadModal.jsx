import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUser, FaEnvelope, FaPhone, FaCommentAlt, FaRocket, FaTimes } from "react-icons/fa";
import { submitConsultation } from "../services/consultationService";
import { ThankYouModal } from "./ThankYouModal";

export const LeadModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [budget, setBudget] = useState("Under ₹50K");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreedToTerms) {
      alert("Please agree to the Privacy Policy and Terms & Conditions.");
      return;
    }

    setIsSubmitting(true);
    const result = await submitConsultation({
      name,
      email,
      phone,
      details,
      budget,
    });
    setIsSubmitting(false);

    if (result.success) {
      setSubmittedName(name);
      setName("");
      setEmail("");
      setPhone("");
      setDetails("");
      setBudget("Under ₹50K");
      setAgreedToTerms(false);
      onClose(); // Close the input modal
      setIsThankYouOpen(true); // Open the thank you modal
    } else {
      alert("There was an issue submitting your request. Please try again or contact us via WhatsApp.");
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-lg rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden relative border border-slate-100 flex flex-col"
            >
              {/* Close Button / Exit */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 text-slate-400 hover:text-slate-600 transition-all bg-slate-100 hover:bg-slate-200 rounded-full p-2 z-20 shadow-sm active:scale-95"
                aria-label="Close"
              >
                <FaTimes className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              </button>

              {/* Form decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600" />
              <div className="p-5 sm:p-7">
                <div className="text-center mb-3 sm:mb-5 mt-1 sm:mt-0">
                  <h3 className="text-lg sm:text-2xl font-bold text-slate-900 mb-0.5">Book Your Free Consultation </h3>
                  <p className="text-slate-500 text-[10px] sm:text-sm">Tell us about your project, and we'll get back to you within 1 hour to connect you with
                    the right software developer.</p>
                </div>

                <form className="space-y-2.5 sm:space-y-4" onSubmit={handleSubmit}>
                  {/* Name Field */}
                  <div className="relative">
                    <label className="block text-[9px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 ml-1">Your Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <FaUser className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-9 sm:pl-11 pr-4 py-2 sm:py-2.5 rounded-lg sm:rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-xs sm:text-base text-slate-900 placeholder:text-slate-400 font-medium"
                        placeholder="Rahul Sharma"
                      />
                    </div>
                  </div>

                  {/* Email & Phone Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-4">
                    <div className="relative">
                      <label className="block text-[9px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 ml-1">Email</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                          <FaEnvelope className="w-3 h-3 sm:w-4 sm:h-4" />
                        </div>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-9 sm:pl-11 pr-4 py-2 sm:py-2.5 rounded-lg sm:rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-xs sm:text-base text-slate-900 placeholder:text-slate-400 font-medium"
                          placeholder="rahul@work.com"
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <label className="block text-[9px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 ml-1">Phone</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                          <FaPhone className="w-3 h-3 sm:w-4 sm:h-4" />
                        </div>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-9 sm:pl-11 pr-4 py-2 sm:py-2.5 rounded-lg sm:rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-xs sm:text-base text-slate-900 placeholder:text-slate-400 font-medium"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Requirement Field */}
                  <div className="relative">
                    <label className="block text-[9px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 ml-1">Project Details</label>
                    <div className="relative">
                      <div className="absolute top-2.5 left-0 pl-4 flex items-start pointer-events-none text-slate-400">
                        <FaCommentAlt className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                      <textarea
                        required
                        rows="1"
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        className="w-full pl-9 sm:pl-11 pr-4 py-2 sm:py-2.5 rounded-lg sm:rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-none text-xs sm:text-base text-slate-900 placeholder:text-slate-400 font-medium"
                        placeholder="Briefly describe your requirements..."
                      ></textarea>
                    </div>
                  </div>

                  {/* Budget Selection - Improved grid for tiny screens */}
                  <div>
                    <label className="block text-[9px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Budget Range</label>
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {["Under ₹50K", "₹50K – ₹1L", "₹1L+"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setBudget(option)}
                          className={`py-1.5 sm:py-2.5 px-1 rounded-lg sm:rounded-xl text-[9px] min-[400px]:text-xs sm:text-sm font-bold transition-all border-2 ${budget === option
                              ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200"
                              : "bg-white text-slate-600 border-slate-100 hover:border-blue-200 hover:bg-slate-50"
                            }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  {/* Terms and Privacy Policy Checkbox */}
                  <div className="flex items-start gap-2 sm:gap-2.5 my-1 text-left">
                    <input
                      type="checkbox"
                      id="modal-agree-terms"
                      required
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0 accent-blue-600"
                    />
                    <label htmlFor="modal-agree-terms" className="text-[10px] sm:text-xs text-slate-600 cursor-pointer select-none leading-tight sm:leading-snug">
                      I agree to the{" "}
                      <a
                        href="/privacypolicies"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline font-medium hover:text-blue-800"
                      >
                        Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a
                        href="/terms-conditions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline font-medium hover:text-blue-800"
                      >
                        Terms &amp; Conditions
                      </a>
                      <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full group relative flex justify-center items-center gap-3 py-2.5 sm:py-3.5 rounded-lg sm:rounded-2xl font-bold text-white transition-all overflow-hidden ${isSubmitting ? "bg-slate-400" : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-xl shadow-blue-200"
                      }`}
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 sm:w-6 sm:h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <FaRocket className="text-xs sm:text-base group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        <span className="text-xs sm:text-base">Get Free Consultation</span>
                      </>
                    )}
                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  </button>

                  <p className="text-center text-[8px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    🔒 100% Secure & Confidential
                  </p>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thank You Popup Modal */}
      <ThankYouModal
        isOpen={isThankYouOpen}
        onClose={() => setIsThankYouOpen(false)}
        userName={submittedName}
      />
    </>
  );
};



