const steps = [
  {
    id: 1,
    icon: "📋",
    title: "Share Your Requirement",
    desc: "Tell us what you need — tech stack, timeline, and budget. Takes 30 seconds.",
  },
  {
    id: 2,
    icon: "🎯",
    title: "Get Matched in 1 Hour",
    desc: "We match you with a pre-vetted developer who fits your exact needs.",
  },
  {
    id: 3,
    icon: "🚀",
    title: "Start Building Instantly",
    desc: "Onboard your developer and start your project the same day. No delays.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-gray-100 py-16 px-4 md:px-10">
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-blue-500 font-semibold tracking-wide text-sm uppercase">
          Simple Process
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2">
          How It Works
        </h2>
        <p className="text-gray-500 mt-3 text-sm md:text-base">
          From zero to developer in under 60 minutes.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition duration-300"
          >
            {/* Icon */}
            <div className="text-4xl mb-4">{step.icon}</div>

            {/* Number Circle */}
            <div className="w-10 h-10 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">
              {step.id}
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;