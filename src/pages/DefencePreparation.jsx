import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaVideo, FaClipboardList, FaFileAlt, FaChevronRight } from "react-icons/fa";

const features = [
  {
    title: "PYQs",
    description: "Access a decade of past year questions with step-by-step video solutions.",
    icon: <FaFileAlt />,
    color: "from-indigo-500 to-purple-600",
    hoverBorder: "group-hover:border-indigo-500 dark:group-hover:border-indigo-500",
    hoverShadow: "group-hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.6)]",
    path: "/pyqs",
  },
  {
    title: "Mock Tests",
    description: "Real-time exam simulation with AI-driven performance analytics.",
    icon: <FaClipboardList />,
    color: "from-blue-500 to-cyan-500",
    hoverBorder: "group-hover:border-blue-500 dark:group-hover:border-blue-500",
    hoverShadow: "group-hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.6)]",
    path: "/mock-test",
  },
  {
    title: "Video Lectures",
    description: "Conceptual clarity through 4K high-quality expert-led modules.",
    icon: <FaVideo />,
    color: "from-rose-500 to-orange-500",
    hoverBorder: "group-hover:border-rose-500 dark:group-hover:border-rose-500",
    hoverShadow: "group-hover:shadow-[0_0_40px_-10px_rgba(244,63,94,0.6)]",
    path: "/videos",
  },
];

export default function DefencePreparation() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen transition-colors duration-500 
      bg-slate-50 dark:bg-[#030712] 
      text-slate-900 dark:text-slate-100 overflow-hidden relative">
      
      {/* ================= DYNAMIC BACKGROUND ================= */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        
        {/* --- LIGHT THEME --- */}
        <div className="absolute inset-0 dark:opacity-0 transition-opacity duration-1000">
          <div className="absolute top-[0%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200/60 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-200/60 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_80%,transparent_100%)]" />
        </div>

        {/* --- DARK THEME --- */}
        <div className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-1000">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/15 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150" />
        </div>
        
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center pt-32 pb-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* Animated Badge */}
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full 
              bg-white/80 dark:bg-slate-900/50 backdrop-blur-md 
              border border-slate-200 dark:border-slate-800 
              text-indigo-600 dark:text-indigo-400 text-xs font-bold tracking-widest uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Official Prep Platform 2026
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8">
            <span className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-white dark:via-slate-200 dark:to-slate-500 bg-clip-text text-transparent">
              Master Your Defense <br className="hidden md:block" /> Career Goals.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-12">
            The premium all-in-one ecosystem for NDA & CDS aspirants. 
            Structured learning, data-driven insights, and elite resources.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-5">
            <button
              onClick={() => navigate("/nda")}
              className="px-8 py-4 rounded-2xl font-bold text-white 
                bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400
                shadow-[0_20px_50px_rgba(79,70,229,0.3)] hover:shadow-indigo-500/40
                transition-all active:scale-95 flex items-center gap-2"
            >
              Start NDA Prep <FaChevronRight className="text-xs" />
            </button>

            {/* UPDATED CDS BUTTON (RED) */}
            <button
              onClick={() => navigate("/cds")}
              className="px-8 py-4 rounded-2xl font-bold text-white 
                bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500
                shadow-[0_20px_50px_rgba(220,38,38,0.3)] hover:shadow-red-500/40
                transition-all active:scale-95 flex items-center gap-2"
            >
              Start CDS Prep <FaChevronRight className="text-xs" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* ================= BENTO FEATURES ================= */}
      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              onClick={() => navigate(feature.path)}
              className="group cursor-pointer"
            >
              <div className={`relative h-full p-8 rounded-[2rem] overflow-hidden
                bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl
                border-[3px] border-slate-200 dark:border-slate-700
                ${feature.hoverBorder} ${feature.hoverShadow}
                transition-all duration-500 shadow-xl shadow-slate-200/50 dark:shadow-none`}
              >
                <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-10 blur-2xl group-hover:opacity-30 transition-opacity`} />
                
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} 
                  flex items-center justify-center text-2xl text-white shadow-lg mb-6
                  group-hover:scale-110 transition-transform duration-500`}>
                  {feature.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-3 dark:text-white transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  Access Now <FaChevronRight className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      <footer className="relative z-10 py-10 text-center text-slate-400 dark:text-slate-600 text-sm font-medium tracking-widest uppercase">
        Built for the brave • © 2026 DefencePrep
      </footer>
    </main>
  );
}
