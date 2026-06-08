import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBook,
  FaLanguage,
  FaGlobe,
  FaClipboardCheck,
  FaBookOpen,
  FaUserTie,
  FaArrowRight,
} from "react-icons/fa";

const CDS = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const sections = [
    {
      id: "MATH",
      title: "Mathematics",
      subtitle: "Tactical Calculus",
      description: "Master Arithmetic, Algebra, and Trigonometry with speed-focused modules.",
      path: "/cds/mathematics",
      icon: <FaBook />,
      color: "from-blue-600 to-indigo-600",
      accent: "text-blue-600 dark:text-blue-400",
      launchBg: "bg-blue-600",
      tapGlow: "0px 0px 70px -10px rgba(37, 99, 235, 0.7)",
      innerGlow: "rgba(239, 246, 255, 0.95)",
      hoverBorder: "group-hover:border-blue-500",
      btnGlow: "group-hover:shadow-blue-500/40",
    },
    {
      id: "ENGLISH",
      title: "English",
      subtitle: "Linguistic Precision",
      description: "Refine your grammar, vocabulary, and reading comprehension skills.",
      path: "/cds/english",
      icon: <FaLanguage />,
      color: "from-fuchsia-600 to-purple-700",
      accent: "text-fuchsia-600 dark:text-fuchsia-400",
      launchBg: "bg-fuchsia-600",
      tapGlow: "0px 0px 70px -10px rgba(192, 38, 211, 0.7)",
      innerGlow: "rgba(250, 232, 255, 0.95)",
      hoverBorder: "group-hover:border-fuchsia-500",
      btnGlow: "group-hover:shadow-fuchsia-500/40",
    },
    {
      id: "GK",
      title: "General Knowledge",
      subtitle: "Global Awareness",
      description: "Strategic insights into History, Geography, Polity, and Current Affairs.",
      path: "/cds/gk",
      icon: <FaGlobe />,
      color: "from-orange-500 to-amber-600",
      accent: "text-orange-600 dark:text-orange-400",
      launchBg: "bg-orange-600",
      tapGlow: "0px 0px 70px -10px rgba(249, 115, 22, 0.7)",
      innerGlow: "rgba(255, 251, 235, 0.95)",
      hoverBorder: "group-hover:border-orange-500",
      btnGlow: "group-hover:shadow-orange-500/40",
    },
    {
      id: "MOCK",
      title: "Mock Tests",
      subtitle: "Exam Simulation",
      description: "Real-time full-length CDS mock tests with deep performance analytics.",
      path: "/cds/mocktest",
      icon: <FaClipboardCheck />,
      color: "from-emerald-500 to-teal-600",
      accent: "text-emerald-600 dark:text-emerald-400",
      launchBg: "bg-emerald-600",
      tapGlow: "0px 0px 70px -10px rgba(16, 185, 129, 0.7)",
      innerGlow: "rgba(236, 253, 245, 0.95)",
      hoverBorder: "group-hover:border-emerald-500",
      btnGlow: "group-hover:shadow-emerald-500/40",
    },
    {
      id: "BOOK",
      title: "Reference Books",
      subtitle: "Curated Library",
      description: "Access a digital vault of highly recommended textbooks and resources.",
      path: "/book-reference",
      icon: <FaBookOpen />,
      color: "from-indigo-600 to-violet-700",
      accent: "text-indigo-600 dark:text-indigo-400",
      launchBg: "bg-indigo-600",
      tapGlow: "0px 0px 70px -10px rgba(79, 70, 229, 0.7)",
      innerGlow: "rgba(238, 242, 255, 0.95)",
      hoverBorder: "group-hover:border-indigo-500",
      btnGlow: "group-hover:shadow-indigo-500/40",
    },
    {
      id: "SSB",
      title: "SSB Interview",
      subtitle: "Officer Intelligence",
      description: "Preparation for PPDT, TAT, and Psychological evaluation rounds.",
      path: "/nda/ssb-guide",
      icon: <FaUserTie />,
      color: "from-rose-500 to-red-600",
      accent: "text-rose-600 dark:text-rose-400",
      launchBg: "bg-rose-600",
      tapGlow: "0px 0px 70px -10px rgba(225, 29, 72, 0.7)",
      innerGlow: "rgba(255, 241, 242, 0.95)",
      hoverBorder: "group-hover:border-rose-500",
      btnGlow: "group-hover:shadow-rose-500/40",
    },
  ];

  const handleStart = (section) => {
    setIsLaunching(section.id);
    setTimeout(() => navigate(section.path), 1000);
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden bg-[#f8fafc] dark:bg-[#020617] flex flex-col items-center py-16 px-6 transition-colors duration-700"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif' }}
    >

      {/* --- BLUISH-GREENISH MESH BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-70 dark:opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #e0f2fe 0px, transparent 50%), 
              radial-gradient(at 100% 0%, #d1fae5 0px, transparent 50%),
              radial-gradient(at 100% 100%, #ecfeff 0px, transparent 50%),
              radial-gradient(at 0% 100%, #f0fdf4 0px, transparent 50%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">

        {/* --- CENTERED APPLE-STYLE HEADER --- */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-blue-100 dark:border-blue-900/30"
          >
            Combined Defence Services 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2 mb-4"
          >
            CDS <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-cyan-400 opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 pb-2">Preparation Hub</span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Strategic training modules designed for the next generation of officers.
          </p>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10 }}
              whileTap={{
                scale: 1.04,
                boxShadow: section.tapGlow,
                backgroundColor: section.innerGlow
              }}
              onClick={() => handleStart(section)}
              className="group relative cursor-pointer outline-none"
            >
              <div className={`relative h-full min-h-[390px] overflow-hidden rounded-[2.5rem] border-[4px] border-black dark:border-white bg-white/80 dark:bg-gray-900/90 backdrop-blur-md p-9 flex flex-col transition-all duration-300 ${section.hoverBorder}`}>

                {/* BACKGROUND WATERMARK */}
                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span className="text-[9rem] font-black opacity-[0.04] dark:opacity-[0.08] italic leading-tight pb-2 uppercase text-gray-900 dark:text-white transition-transform duration-700 group-hover:scale-110">
                    {section.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-center mb-8">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${section.color} flex items-center justify-center text-white text-2xl shadow-xl transition-transform group-hover:rotate-12`}>
                      {section.icon}
                    </div>
                    <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${section.color} opacity-40`} />
                  </div>

                  <div className="mb-8">
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-3 tracking-tight break-words">
                      {section.title}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-[14px] font-medium leading-relaxed line-clamp-3">
                      {section.description}
                    </p>
                  </div>

                  {/* --- COMPACT BUTTON BOTTOM LEFT --- */}
                  <div className="mt-auto flex justify-start">
                    <div className={`h-9 px-4 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center gap-2 transition-all duration-500 overflow-hidden shadow-md ${section.btnGlow} group-hover:pr-6`}>
                      <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Explore</span>
                      <motion.div
                        variants={{ hover: { x: 5 } }}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <FaArrowRight className="text-[9px]" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Light Sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- LAUNCH OVERLAY --- */}
      <AnimatePresence>
        {isLaunching && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom ${sections.find(e => e.id === isLaunching).launchBg}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-white p-10"
            >
              <div className="text-[10rem] font-black mb-2 italic opacity-20 leading-tight pb-2">{isLaunching}</div>
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4 break-words">Initializing Module...</h2>
              <div className="mt-10 w-48 h-1 bg-white/20 mx-auto rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="w-full h-full bg-white shadow-[0_0_15px_white]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default CDS;