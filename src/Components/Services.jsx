import React from "react";
import { motion } from "framer-motion";
import { FiCode, FiServer, FiLayers, FiSmartphone, FiLayout, FiZap } from "react-icons/fi";

const services = [
  {
    title: "Frontend Development",
    desc: "Build modern and responsive web interfaces.",
    icon: <FiCode className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Backend Development",
    desc: "Develop secure and scalable server-side applications.",
    icon: <FiServer className="w-8 h-8" />,
    color: "from-purple-500 to-indigo-500"
  },
  {
    title: "Full Stack Development",
    desc: "Get complete web application development support.",
    icon: <FiLayers className="w-8 h-8" />,
    color: "from-emerald-400 to-teal-500"
  },
  {
    title: "Mobile App Development",
    desc: "Build Android and iOS applications.",
    icon: <FiSmartphone className="w-8 h-8" />,
    color: "from-orange-400 to-red-500"
  },
  {
    title: "Cloud Deployment",
    desc: "Deploy applications with confidence.",
    icon: <FiLayout className="w-8 h-8" />,
    color: "from-pink-500 to-rose-400"
  },
  {
    title: "API Integration",
    desc: "Connect applications and third-party services.",
    icon: <FiZap className="w-8 h-8" />,
    color: "from-amber-400 to-orange-500"
  },
  {
    title: "Database Development",
    desc: "Design and manage reliable databases.",
    icon: <FiCode className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "DevOps",
    desc: "Improve deployment and infrastructure workflows.",
    icon: <FiServer className="w-8 h-8" />,
    color: "from-purple-500 to-indigo-500"
  },
  {
    title: "Website Maintenance",
    desc: "Keep your website updated and running smoothly.",
    icon: <FiLayers className="w-8 h-8" />,
    color: "from-emerald-400 to-teal-500"
  },
  {
    title: "Bug Fixing",
    desc: "Resolve technical issues quickly.",
    icon: <FiSmartphone className="w-8 h-8" />,
    color: "from-orange-400 to-red-500"
  },
  {
    title: "WordPress Development",
    desc: "Build and maintain WordPress websites.",
    icon: <FiLayout className="w-8 h-8" />,
    color: "from-pink-500 to-rose-400"
  },
  {
    title: "AI Development",
    desc: "Develop AI-powered applications and features.",
    icon: <FiZap className="w-8 h-8" />,
    color: "from-amber-400 to-orange-500"
  },
];

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 20 } }
  };

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 overflow-hidden">

      {/* Abstract Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-200/40 rounded-[100%] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-200/30 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-sm font-bold tracking-wide uppercase mb-6 text-blue-600 shadow-sm">
            TECHNICAL SKILLS
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Find the Right Software Developer for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Every Project</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500">
            Choose from 3000+ skilled software developers across 200+ technical skills and book the right developer for your technical requirements.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 overflow-hidden transform hover:-translate-y-1"
            >
              {/* Subtle hover gradient overlay */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.03] bg-gradient-to-br ${service.color} transition-opacity duration-500 pointer-events-none`} />

              {/* Icon Container */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} text-white flex items-center justify-center shadow-lg shadow-slate-200 mb-8 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500`}>
                {service.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed relative z-10">
                {service.desc}
              </p>

              {/* Bottom Decorative Line */}
              <div className="absolute bottom-0 left-8 right-8 h-[3px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-x-0 group-hover:scale-x-100" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;