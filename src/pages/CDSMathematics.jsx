import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPencilAlt,
  FaHistory,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";

const CDSMathematics = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const sections = [
    {
      id: "PRACTICE",
      title: "Practice Questions",
      subtitle: "Topic-wise Mastery",
      description: "Solved practice sets covering Arithmetic, Algebra, and Geometry.",
      path: "/cds/mathematics/practice",
      icon: <FaPencilAlt />,
      color: "from-blue-600 to-indigo-600",
      accent: "text-blue-600 dark:text-blue-400",
      launchBg: "bg-blue-600",
      tapGlow: "0px 0px 70px -10px rgba(37, 99, 235, 0.7)",
      innerGlow: "rgba(239, 246, 255, 0.95)",
      hoverBorder: "group-hover:border-blue-500",
    },
    {
      id: "PYQS",
      title: "Previous Year Papers",
      subtitle: "UPSC Standard",
      description: "Analyze and solve actual CDS Mathematics papers from last 10 years.",
      path: "/cds/mathematics/pyqs",
      icon: <FaHistory />,
      color: "from-purple-600 to-fuchsia-600",
      accent: "text-purple-600 dark:text-purple-400",
      launchBg: "bg-purple-600",
      tapGlow: "0px 0px 70px -10px rgba(168, 85, 247, 0.7)",
      innerGlow: "rgba(250, 245, 255, 0.95)",
      hoverBorder: "group-hover:border-purple-500",
    },
    {
      id: "VIDEOS",
      title: "Video Lectures",
      subtitle: "Visual Learning",
      description: "Top-rated YouTube lectures curated for conceptual clarity.",
      path: "/cds/mathematics/videos",
      icon: <FaYoutube />,
      color: "from-rose-500 to-pink-600",
      accent: "text-rose-600 dark:text-rose-400",
      launchBg: "bg-rose-600",
      tapGlow: "0px 0px 70px -10px rgba(244, 63, 94, 0.7)",
      innerGlow: "rgba(255, 241, 242, 0.95)",
      hoverBorder: "group-hover:border-rose-500",
    },
  ];

  const handleStart = (section) => {
    setIsLaunching(section.id);
    setTimeout(() => navigate(section.path), 1000);
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden bg-[#fdfaff] dark:bg-[#030005] flex flex-col items-center py-16 px-6 transition-colors duration-700"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif' }}
    >

      {/* --- PURPLE-PINK-BLUE MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-60 dark:opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #f5f3ff 0px, transparent 50%), 
              radial-gradient(at 100% 0%, #fdf2f8 0px, transparent 50%),
              radial-gradient(at 100% 100%, #e0f2fe 0px, transparent 50%),
              radial-gradient(at 0% 100%, #fae8ff 0px, transparent 50%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#d8b4fe_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">

        {/* --- CENTERED GLOWING HEADER --- */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-purple-100 dark:border-purple-900/30 shadow-sm"
          >
            Mathematics Module
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2 mb-4"
          >
            CDS <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-fuchsia-500 opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 pb-2">Mathematics</span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Arithmetic · Algebra · Geometry · Trigonometry
          </p>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              whileTap={{
                scale: 1.05,
                boxShadow: section.tapGlow,
                backgroundColor: section.innerGlow
              }}
              onClick={() => handleStart(section)}
              className="group relative cursor-pointer outline-none"
            >
              {/* --- BORDERED CARD CONTAINER --- */}
              <div className={`relative h-full min-h-[360px] overflow-hidden rounded-[2.5rem] border-[4px] border-black dark:border-white bg-white/80 dark:bg-gray-900/90 backdrop-blur-md p-6 sm:p-8 flex flex-col transition-all duration-300 ${section.hoverBorder}`}>

                {/* LARGE BACKGROUND WATERMARK */}
                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span className="text-[9rem] font-black opacity-[0.04] dark:opacity-[0.08] italic transition-transform duration-700 group-hover:scale-110 leading-tight pb-2 uppercase text-gray-900 dark:text-white">
                    {section.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Bar Icon */}
                  <div className="flex justify-between items-center mb-8">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${section.color} flex items-center justify-center text-white text-xl sm:text-2xl shadow-xl transition-transform group-hover:rotate-12`}>
                      {section.icon}
                    </div>
                    <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${section.color} opacity-40`} />
                  </div>

                  {/* Text Content */}
                  <div className="mb-8">
                    <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${section.accent}`}>
                      {section.subtitle}
                    </h3>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight break-words">
                      {section.title}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-[14px] font-medium leading-relaxed line-clamp-3">
                      {section.description}
                    </p>
                  </div>

                  {/* --- COMPACT BUTTON BOTTOM LEFT --- */}
                  <div className="mt-auto flex justify-start">
                    <div className="h-8 px-3 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center gap-2 transition-all duration-500 overflow-hidden shadow-md group-hover:pr-5">
                      <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">Explore</span>
                      <motion.div className="transition-transform duration-300 group-hover:translate-x-1">
                        <FaArrowRight className="text-[8px]" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Animated Light Sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- THEMED LAUNCH OVERLAY --- */}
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
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4 break-words">Loading Assets...</h2>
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

export default CDSMathematics;