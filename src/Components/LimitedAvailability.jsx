
import React from "react";

function LimitedAvailability() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-xl sm:max-w-2xl text-center bg-white rounded-2xl sm:rounded-3xl py-10 sm:py-12 md:py-14 px-5 sm:px-8 md:px-10 shadow-sm">
        {/* Icon */}
        <div className="text-xl sm:text-2xl mb-3 sm:mb-4">⚡</div>

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#8B4513] leading-tight">
          Limited Developer <br className="hidden sm:block" /> Availability
        </h2>

        {/* Badge */}
        <div className="mt-4 sm:mt-5 inline-flex items-center gap-2 border border-orange-300 bg-white/70 text-orange-600 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium">
          <span className="w-2 h-2 bg-orange-300 rounded-full"></span>
          Only 5 slots remaining this week
        </div>

        {/* Description */}
        <p className="mt-4 sm:mt-5 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed">
          Our developers get booked fast. Secure your slot before it's gone.
        </p>

        {/* Button */}
        <button className="mt-5 sm:mt-6 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all duration-200 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-semibold shadow-md">
          Get Started Now – Free Consultation
        </button>
      </div>
    </section>
  );
}

export default LimitedAvailability;