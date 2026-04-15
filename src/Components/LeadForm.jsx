import { useState } from "react";

const LeadForm = () => {
  const [budget, setBudget] = useState("Under ₹50K");

  return (
    <section className="bg-white py-16 px-4 md:px-10">
      <div className="max-w-3xl mx-auto text-center">
        
        {/* Top Text */}
        <p className="text-blue-600 text-sm font-semibold uppercase tracking-wide">
          Get Started Free
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">
          Get a Developer Now
        </h2>

        <p className="text-gray-500 mt-3 text-sm md:text-base">
          Fill in the form below — our team will call you back within 30 minutes.
        </p>

        {/* Form Card */}
        <div className="mt-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-10 text-left shadow-sm">
          
          {/* Title */}
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            📩 Book Your Free Consultation
          </h3>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Rahul Sharma"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="text"
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Requirement */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Project Requirement
            </label>
            <textarea
              rows="4"
              placeholder="Tell us briefly — e.g. Need a React developer for an e-commerce site, 2 months"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Budget */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Budget
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {["Under ₹50K", "₹50K – ₹1L", "₹1L+"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setBudget(item)}
                  className={`py-2 rounded-lg border text-sm font-medium transition ${
                    budget === item
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold text-lg hover:bg-blue-700 transition duration-300">
            🚀 Get Free Consultation
          </button>

          {/* Footer Note */}
          <p className="text-xs text-gray-400 text-center mt-4">
            🔒 100% Confidential · No spam · No commitment
          </p>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;