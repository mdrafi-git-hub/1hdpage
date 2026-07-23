import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaPhone, FaCommentAlt, FaRocket, FaCheckCircle } from "react-icons/fa";
import { submitConsultation } from "../services/consultationService";
import { ThankYouModal } from "./ThankYouModal";

const LeadForm = () => {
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
      setIsThankYouOpen(true);
    } else {
      alert("There was an issue submitting your request. Please try again or contact us via WhatsApp.");
    }
  };

  return (
    <section className="relative py-12 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-slate-50 overflow-hidden">
      {/* Background Orbs - Adjusted for better mobile positioning */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-[500px] md:w-[800px] h-[500px] md:h-[800px] rounded-full bg-blue-100/40 blur-[80px] md:blur-[120px]" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-purple-100/30 blur-[80px] md:blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row gap-10 sm:gap-16 lg:gap-20 items-center lg:items-start">

        {/* Left Side: Copy & Trust - Centered on mobile, Left on desktop */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-1/2 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/60 border border-blue-200 text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-6 sm:mb-8 text-blue-700 shadow-sm backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            Start Your Project
          </div>

          <h2 className="text-2xl min-[400px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Tell Us What You Need. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">We'll Find the Right Developer.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 mb-8 sm:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Share your project requirements, and our team will help you connect with the right software developer for your needs.
          </p>

          <div className="space-y-4 sm:space-y-5 flex flex-col items-center lg:items-start">
            {[
              "200+ Tech Skills",
              "Top 1% Of On-Demand Devs",
              "3,000+ Vetted Developers",
              "Zero Hiring Or Placement Fees"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3 sm:gap-4 group w-full max-w-sm sm:max-w-none justify-start">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                  <FaCheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <span className="text-sm sm:text-base md:text-lg font-semibold text-slate-800">{text}</span>
              </div>
            ))}
          </div>

          {/* Trust badges - Stacked slightly on tiny screens */}
          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center gap-6 pt-8 border-t border-slate-200 lg:justify-start">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((id) => (
                <img
                  key={id}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 sm:border-4 border-white shadow-sm object-cover"
                  src={`https://i.pravatar.cc/100?img=${id + 10}`}
                  alt="User"
                />
              ))}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 sm:border-4 border-white shadow-sm bg-blue-600 flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                +500
              </div>
            </div>
            <div className="text-center sm:text-left text-xs sm:text-sm text-slate-500 font-medium">
              Trusted by <span className="text-slate-900 font-bold">500+</span> companies <br className="hidden sm:block" /> for critical software projects
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="lg:w-1/2 w-full max-w-lg mx-auto"
        >
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 p-5 sm:p-8 relative overflow-hidden">
            {/* Form decorative accent */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600" />

            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Book a Consultation</h3>
              <p className="text-slate-500 text-xs sm:text-sm">Start your journey with us today</p>
            </div>

            <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
              {/* Name Field */}
              <div className="relative">
                <label className="block text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Your Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <FaUser className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 sm:pl-11 pr-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm sm:text-base text-slate-900 placeholder:text-slate-400 font-medium"
                    placeholder="Rahul Sharma"
                  />
                </div>
              </div>

              {/* Email & Phone Row - Stacked on small mobile, Grid on larger */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div className="relative">
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Email</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <FaEnvelope className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 sm:pl-11 pr-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm sm:text-base text-slate-900 placeholder:text-slate-400 font-medium"
                      placeholder="rahul@work.com"
                    />
                  </div>
                </div>
                <div className="relative">
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Phone</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <FaPhone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 sm:pl-11 pr-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm sm:text-base text-slate-900 placeholder:text-slate-400 font-medium"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </div>

              {/* Requirement Field */}
              <div className="relative">
                <label className="block text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Project Details</label>
                <div className="relative">
                  <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none text-slate-400">
                    <FaCommentAlt className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <textarea
                    required
                    rows="3"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full pl-10 sm:pl-11 pr-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-none text-sm sm:text-base text-slate-900 placeholder:text-slate-400 font-medium"
                    placeholder="Briefly describe your requirements..."
                  ></textarea>
                </div>
              </div>

              {/* Budget Selection - Improved grid for tiny screens */}
              <div>
                <label className="block text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 ml-1">Budget Range</label>
                <div className="grid grid-cols-2 min-[400px]:grid-cols-3 gap-2 sm:gap-3">
                  {["Under ₹50K", "₹50K – ₹1L", "₹1L+"].map((option, idx) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setBudget(option)}
                      className={`py-2.5 sm:py-3 px-1 rounded-lg sm:rounded-xl text-[10px] min-[400px]:text-xs sm:text-sm font-bold transition-all border-2 ${budget === option
                          ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200"
                          : "bg-white text-slate-600 border-slate-100 hover:border-blue-200 hover:bg-slate-50"
                        } ${idx === 2 ? 'col-span-2 min-[400px]:col-span-1' : ''}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Terms and Privacy Policy Checkbox */}
              <div className="flex items-start gap-2.5 my-1 text-left">
                <input
                  type="checkbox"
                  id="form-agree-terms"
                  required
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0 accent-blue-600"
                />
                <label htmlFor="form-agree-terms" className="text-xs sm:text-sm text-slate-600 cursor-pointer select-none leading-snug">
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
                className={`w-full group relative flex justify-center items-center gap-3 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-white transition-all overflow-hidden ${isSubmitting ? "bg-slate-400" : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-xl shadow-blue-200"
                  }`}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 sm:w-6 sm:h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <FaRocket className="text-sm sm:text-base group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    <span className="text-sm sm:text-base">Get Free Consultation</span>
                  </>
                )}
                <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </button>

              <p className="text-center text-[9px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                🔒 100% Secure & Confidential
              </p>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Thank You Popup Modal */}
      <ThankYouModal
        isOpen={isThankYouOpen}
        onClose={() => setIsThankYouOpen(false)}
        userName={submittedName}
      />
    </section>
  );
};

export default LeadForm;

