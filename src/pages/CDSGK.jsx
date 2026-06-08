import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPencilAlt,
  FaHistory,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";

const CDSGeneralKnowledge = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const sections = [
    {
      id: "PRACTICE",
      title: "Practice Questions",
      subtitle: "Topic-wise Mastery",
      description: "Extensive sets covering History, Geography, Polity, and Economy.",
      path: "/cds/gk/practice",
      icon: <FaPencilAlt />,
      color: "from-amber-500 to-orange-600",
      accent: "text-amber-600 dark:text-amber-400",
      launchBg: "bg-amber-600",
      tapGlow: "0px 0px 70px -10px rgba(245, 158, 11, 0.7)",
      innerGlow: "rgba(255, 251, 235, 0.95)",
      hoverBorder: "group-hover:border-amber-500",
    },
    {
      id: "PYQS",
      title: "Previous Year Papers",
      subtitle: "UPSC Standard",
      description: "Solved GK papers from past CDS exams to master current trends.",
      path: "/cds/gk/pyqs",
      icon: <FaHistory />,
      color: "from-emerald-500 to-teal-600",
      accent: "text-emerald-600 dark:text-emerald-400",
      launchBg: "bg-emerald-600",
      tapGlow: "0px 0px 70px -10px rgba(16, 185, 129, 0.7)",
      innerGlow: "rgba(236, 253, 245, 0.95)",
      hoverBorder: "group-hover:border-emerald-500",
    },
    {
      id: "VIDEOS",
      title: "YouTube Reference",
      subtitle: "Visual Learning",
      description: "Handpicked video lectures for static GK and Current Affairs.",
      path: "/cds/gk/videos",
      icon: <FaYoutube />,
      color: "from-red-500 to-orange-500",
      accent: "text-red-600 dark:text-red-400",
      launchBg: "bg-red-600",
      tapGlow: "0px 0px 70px -10px rgba(239, 68, 68, 0.7)",
      innerGlow: "rgba(254, 242, 242, 0.95)",
      hoverBorder: "group-hover:border-red-500",
    },
  ];

  const handleStart = (section) => {
    setIsLaunching(section.id);
    setTimeout(() => navigate(section.path), 1000);
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden bg-[#fffdfa] dark:bg-[#050200] flex flex-col items-center py-16 px-6 transition-colors duration-700"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif' }}
    >

      {/* --- ORANGISH-YELLOW MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-60 dark:opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #fff7ed 0px, transparent 50%), 
              radial-gradient(at 100% 0%, #fef3c7 0px, transparent 50%),
              radial-gradient(at 100% 100%, #ffedd5 0px, transparent 50%),
              radial-gradient(at 0% 100%, #fffbeb 0px, transparent 50%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#fcd34d_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.12]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">

        {/* --- CENTERED GLOWING HEADER --- */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-amber-100 dark:border-amber-900/30 shadow-sm"
          >
            General Knowledge Module
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2 mb-4"
          >
            CDS <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-orange-400 opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-red-600 pb-2">GK Hub</span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            History · Geography · Polity · Economy · Current Affairs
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
              whileHover={{ y: -10 }}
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
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4 break-words">Accessing Tactical Hub...</h2>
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

export default CDSGeneralKnowledge;