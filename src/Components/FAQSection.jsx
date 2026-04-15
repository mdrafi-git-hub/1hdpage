import { useState } from "react";

const faqs = [
  {
    question: "How fast can I get a developer?",
    answer:
      "You can get matched with a developer within 24–48 hours depending on your requirements.",
  },
  {
    question: "What is the minimum budget?",
    answer:
      "Our minimum engagement budget starts from flexible pricing based on project scope.",
  },
  {
    question: "How are developers vetted?",
    answer:
      "All developers go through strict technical screening, interviews, and background checks.",
  },
  {
    question: "Is there a contract lock-in?",
    answer:
      "No, we offer flexible contracts with no long-term lock-in.",
  },
  {
    question: "What if the developer isn't a good fit?",
    answer:
      "We provide quick replacements to ensure you always have the right talent.",
  },
];

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-blue-600 text-sm font-semibold tracking-wide uppercase">
          Got Questions?
        </p>
        <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="mt-10 max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl shadow-sm transition-all duration-300"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-5 py-4 text-left"
            >
              <span className="text-gray-800 text-sm sm:text-base md:text-lg font-medium">
                {faq.question}
              </span>

              {/* Simple Arrow without any library */}
              <span
                className={`text-gray-500 text-xl transition-transform duration-300 ${
                  activeIndex === index ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 px-5 ${
                activeIndex === index ? "max-h-40 pb-4" : "max-h-0"
              }`}
            >
              <p className="text-gray-600 text-sm sm:text-base">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQSection;
