import React from "react";

const PROBLEMS = [
  'Lengthy hiring process ',
  'High recruitment costs',
  'Long-term commitments',
  'Limited Technical Skills',
  'Time-consuming interviews'
]

const SOLUTIONS = [
  'Browse & Book Instantly',
  'Flexible Hourly Booking',
  'Pay Only As Needed',
  '200+ Technical Skills',
  'Start Working Immediately'
]

// Cross icon
function CrossIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <rect width="20" height="20" rx="4" fill="#FCA5A5" />
      <path d="M6 6l8 8M14 6l-8 8" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

// Check icon
function CheckIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <rect width="20" height="20" rx="4" fill="#4ADE80" />
      <path d="M5 10.5l3.5 3.5L15 7" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Problem card
function ProblemCard() {
  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-8 flex-1">
      <div className="flex items-center gap-3 mb-6">
        <CrossIcon size={24} />
        <span className="text-lg font-bold text-red-600">
          Traditional Hiring
        </span>
      </div>

      <ul className="space-y-4">
        {PROBLEMS.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <CrossIcon size={18} />
            <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Solution card
function SolutionCard() {
  return (
    <div className="bg-green-50 border border-green-200 rounded-2xl p-8 flex-1">
      <div className="flex items-center gap-3 mb-6">
        <CheckIcon size={24} />
        <span className="text-lg font-bold text-green-700">
          With 1Hour Developer
        </span>
      </div>

      <ul className="space-y-4">
        {SOLUTIONS.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <CheckIcon size={18} />
            <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ProblemSolution() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        <p className="text-center text-xs font-semibold tracking-widest uppercase text-blue-600 mb-2">
          Why 1Hour Developer?
        </p>

        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">
          Book the Right Software Developer for Every Technical Task.
        </h2>

        <p className="text-center text-sm sm:text-base text-slate-500 mb-10">
          Whether you need to deploy an app, fix a bug, build a new feature, or develop a website or mobile app, book an expert software developer in minutes and get your technical work done without hiring a full-time developer.
        </p>

        {/* Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* VS Divider */}
          <div className="hidden md:flex absolute inset-y-0 left-1/2 -translate-x-1/2 items-center justify-center">
            <div className="bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
              VS
            </div>
          </div>

          {/* Problem */}
          <div className="transform transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <ProblemCard />
          </div>

          {/* Solution */}
          <div className="transform transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <SolutionCard />
          </div>
        </div>

      </div>
    </section>
  )
}
