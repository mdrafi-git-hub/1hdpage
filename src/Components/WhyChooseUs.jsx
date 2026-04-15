const features = [
  "No Hiring Hassle — we handle sourcing, vetting, and matching",
  "Pre-vetted Developers with verified portfolios and skill tests",
  "Flexible Hiring — weekly, monthly, or per-project",
  "Start in 1 Hour — the fastest developer hiring in India",
  "No Long-term Contracts — scale up or down anytime",
  "Dedicated Support — your success manager is always reachable",
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-10">
      {/* Container */}
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Small Heading */}
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
          Why Choose Us
        </p>

        {/* Main Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
          Every Advantage, Zero <br className="hidden md:block" />
          Compromise
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-left hover:shadow-md transition duration-300"
            >
              {/* Check Icon */}
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-green-100 text-green-600 font-bold">
                ✓
              </div>

              {/* Text */}
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;