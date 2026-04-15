const services = [
  {
    title: "Frontend Development",
    desc: "React, Next.js, Tailwind CSS for modern UI/UX.",
  },
  {
    title: "Backend Development",
    desc: "Node.js, Django, APIs & scalable systems.",
  },
  {
    title: "Full Stack Development",
    desc: "End-to-end solutions from UI to database.",
  },
  {
    title: "Mobile App Development",
    desc: "React Native apps for Android & iOS.",
  },
  {
    title: "UI/UX Design",
    desc: "User-focused designs that convert.",
  },
  {
    title: "SEO & Performance",
    desc: "Optimized websites for speed & ranking.",
  },
];

const Services = () => {
  return (
    <section className="relative py-16 px-4 md:px-10 bg-gray-100 overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/bg-services.jpg" // 👉 replace with your image
          alt="services"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
          Our Services
        </h2>
        <p className="text-gray-600 mt-3 text-sm md:text-base">
          Expert developers across every major tech discipline.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;