import React from "react";
import logo from "../assets/1HOUR DEVELOPER LOGO.png";

function Navbar() {
  return (
    <header className="w-full bg-white fixed top-0 left-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="1Hour Developer Logo" className="h-8 sm:h-10 w-auto" />
          </div>

          {/* CTA Only (Landing Page Focus) */}
          <a
            href="https://app.1hourdeveloper.com/developers"
            className="group relative inline-flex items-center justify-center gap-2 bg-[#2563EB] text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-xl text-sm sm:text-base font-semibold overflow-hidden transition-all duration-300 hover:bg-[#1D4ED8] hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
          >
            <span className="relative z-10">Book Developer</span>
            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-all duration-700 ease-out group-hover:translate-x-full" />
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-4 w-4 sm:h-5 sm:w-5 relative z-10 transform transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
