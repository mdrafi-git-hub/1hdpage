import React from "react";

function ReadyToStart() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-9xl text-center bg-[#41537d] rounded-2xl sm:rounded-3xl py-12 sm:py-14 md:py-16 px-6 sm:px-10 text-white">
        {/* Icon */}
        <div className="text-2xl sm:text-3xl mb-4">🚀</div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          Ready to Start <br className="hidden sm:block" /> Building?
        </h2>

        {/* Subtext */}
        <p className="mt-4 text-gray-300 text-sm sm:text-base md:text-lg">
          Get matched with a pre-vetted developer in 1 hour. No hassle, no commitment.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 transition-all duration-200 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold">
            Get Started Now
          </button>

          <button className="w-full sm:w-auto bg-green-500 hover:bg-green-600 transition-all duration-200 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold flex items-center justify-center gap-2">
            💬 WhatsApp Us
          </button>
        </div>

        {/* Footer */}
        <p className="mt-8 text-xs sm:text-sm text-gray-400">
          © 2025 1HourDeveloper · All rights reserved · Privacy Policy
        </p>
      </div>
    </section>
  );
}

export default ReadyToStart;
