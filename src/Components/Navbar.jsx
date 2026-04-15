import React from "react";

function Navbar() {
  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="w-full bg-white fixed top-0 left-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-lg sm:text-xl font-bold text-slate-900">
            1HourDeveloper
          </div>

          {/* CTA Only (Landing Page Focus) */}
          <button
            onClick={scrollToForm}
            className="bg-[#2563EB] text-white px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base font-semibold hover:bg-[#1D4ED8] transition-all active:scale-95"
          >
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
