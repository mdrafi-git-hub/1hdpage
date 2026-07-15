import React, { useState } from "react";
import { LeadModal } from "./LeadModal";
import { FaBolt, FaArrowRight, FaWhatsapp } from "react-icons/fa";

function ReadyToStart() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="w-full bg-slate-50 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200">
      <div className="max-w-4xl mx-auto text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-6">
          <FaBolt className="w-8 h-8" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">
          Skip Full-Time Hiring. Book the Right Software Developer.
        </h2>

        {/* Subtext */}
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          Choose from 3,000+ skilled software developers, book the right expert for your technical requirements, and get your work done without the commitment of full-time hiring.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => setIsModalOpen(true)}
            className="group w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl text-base font-semibold transition-all shadow-sm flex items-center justify-center gap-2 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Book a Developer</span>
            <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
          </button>

          {/* <button className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3.5 rounded-xl text-base font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm">
            <FaWhatsapp className="w-5 h-5" />
            WhatsApp Us
          </button> */}
        </div>

        {/* Footer */}
        <p className="mt-12 text-sm text-slate-400">
          © 2026 1Hour Developer · All rights reserved
        </p>
      </div>

      {/* LEAD FORM MODAL */}
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}

export default ReadyToStart;
