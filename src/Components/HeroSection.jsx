import React from "react";
import heroImage from "../assets/1HDImage.png";

const WHATSAPP_LINK = "https://wa.me/9492919173";

export const HeroSection = () => {
  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full pt-28 pb-16 from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Hire a Developer in{" "}
            <span className="text-[#2563EB]">1 Hour</span> 🚀
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Hire expert developers instantly and launch your website, landing page,
            or business idea faster than ever. No delays. No hassle.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={scrollToForm}
              className="bg-[#2563EB] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1D4ED8] transition-all active:scale-95"
            >
              Book Developer
            </button>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-[#25D366] text-[#25D366] px-6 py-3 rounded-xl font-semibold hover:bg-[#25D366] hover:text-white transition-all"
            >
              WhatsApp Us
            </a>
          </div>

          {/* TRUST POINTS */}
          <div className="flex flex-wrap gap-6 pt-4 text-sm text-slate-500">
            <div>⚡ Fast Delivery</div>
            <div>💼 Professional Developers</div>
            <div>💰 Affordable Pricing</div>
          </div>
        </div>

        {/* RIGHT IMAGE / UI */}
        <div className="relative">
          <div className="bg-white rounded-2xl shadow-xl p-4">
            <img
  src={heroImage}
  alt="Hero UI Preview"
  className="rounded-xl w-full h-auto object-cover"
/>
          </div>

          {/* FLOATING CARD */}
          <div className="absolute -bottom-6 -left-6 bg-white shadow-lg rounded-xl px-4 py-3 text-sm font-medium">
            ⭐ 4.9/5 Client Satisfaction
          </div>
        </div>
      </div>
    </section>
  );
};




