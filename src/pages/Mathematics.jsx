import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaPenFancy, FaHistory, FaVideo, FaExclamationTriangle, FaChevronRight } from "react-icons/fa";

const Mathematics = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const sections = [
    {
      id: "PRACTICE",
      title: "Practice Questions",
      subtitle: "Chapter-wise sets",
      description: "Structured question sets designed to build rock-solid mathematical fundamentals.",
      path: "/nda/mathematics/practice",
      icon: <FaPenFancy />,
      color: "from-emerald-500 via-green-500 to-teal-400",
      accent: "text-emerald-600",
      launchBg: "bg-emerald-600",
      // EXTREME GLOW CONFIG
      tapGlow: "0px 0px 120px 20px rgba(16, 185, 129, 0.9)",
      innerGlow: "rgba(16, 185, 129, 0.2)",
    },
    {
      id: "PYQ",
      title: "Solved PYQs",
      subtitle: "Real Exam Archives",
      description: "20+ years of NDA Mathematics questions with officer-grade detailed solutions.",
      path: "/nda/mathematics/pyq",
      icon: <FaHistory />,
      color: "from-indigo-500 via-purple-500 to-fuchsia-500",
      accent: "text-indigo-600",
      launchBg: "bg-indigo-600",
      // EXTREME GLOW CONFIG
      tapGlow: "0px 0px 120px 20px rgba(79, 70, 229, 0.9)",
      innerGlow: "rgba(79, 70, 229, 0.2)",
    },
    {
      id: "VIDEOS",
      title: "Video Lectures",
      subtitle: "Visual Learning",
      description: "Concept explanation video lectures designed for deep clarity and retention.",
      path: "/nda/mathematics/videos",
      icon: <FaVideo />,
      color: "from-rose-500 via-pink-500 to-orange-500",
      accent: "text-rose-600",
      launchBg: "bg-rose-600",
      // EXTREME GLOW CONFIG
      tapGlow: "0px 0px 120px 20px rgba(225, 29, 72, 0.9)",
      innerGlow: "rgba(225, 29, 72, 0.2)",
    },
  ];

  const handleStart = (section) => {
    setIsLaunching(section.id);
    setTimeout(() => navigate(section.path), 900);
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-[#fafbff] dark:bg-[#030005] font-sans transition-colors duration-700 pb-20 flex flex-col items-center"
      style={{ paddingTop: "clamp(72px, 12vw, 96px)", paddingBottom: "clamp(40px, 8vw, 80px)" }}
    >

      {/* --- PRO MULTI-COLOR MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-50 dark:opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #fae8ff 0px, transparent 35%), 
              radial-gradient(at 100% 0%, #e0f2fe 0px, transparent 35%),
              radial-gradient(at 100% 100%, #fef9c3 0px, transparent 35%),
              radial-gradient(at 0% 100%, #dcfce7 0px, transparent 35%),
              radial-gradient(at 50% 50%, #fee2e2 0px, transparent 100%)
            `
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] contrast-125" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pt-16 md:pt-20">

        {/* --- HEADER --- */}
        <header className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs font-black tracking-[0.2em] uppercase mb-5 inline-block shadow-sm border border-blue-100 dark:border-blue-900/30"
          >
            NDA Core Mathematics
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2 mb-8"
            style={{
              fontSize: "clamp(1.9rem, 7.5vw, 5.5rem)",
              wordBreak: "break-word",
              overflowWrap: "break-word",
              maxWidth: "100%",
            }}
          >
            Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 pb-2">Mathematics</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-4 bg-white/80 dark:bg-black/50 border-2 border-black dark:border-white px-6 py-3 rounded-2xl shadow-xl backdrop-blur-md">
              <FaExclamationTriangle className="text-orange-500 text-xl shrink-0" />
              <p className="text-sm font-bold text-gray-800 dark:text-gray-200 text-left leading-snug">
                REQUISITE: Ensure Class 11 & 12 basics are mastered before attempting these advanced officer-grade modules.
              </p>
            </div>
          </motion.div>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {sections.map((section) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}

              // --- THE INTENSE GLOW TAP EFFECT ---
              whileTap={{
                scale: 1.1,
                zIndex: 50,
                boxShadow: section.tapGlow,
                backgroundColor: section.innerGlow,
                transition: { duration: 0.1 }
              }}

              onClick={() => handleStart(section)}
              className="group relative cursor-pointer outline-none"
            >
              {/* --- BORDERED CARD CONTAINER --- */}
              <div className={`relative overflow-hidden rounded-[2.2rem] border-[3px] border-black dark:border-white bg-white/90 dark:bg-gray-900/80 backdrop-blur-md p-8 md:p-10 transition-all duration-300 group-hover:border-transparent group-active:border-white h-full flex flex-col shadow-2xl`}>

                {/* BACKGROUND WATERMARK */}
                <div className="absolute -bottom-4 -right-2 pointer-events-none select-none">
                  <span className="text-7xl md:text-8xl font-black opacity-[0.04] dark:opacity-[0.08] italic transition-transform duration-700 group-hover:scale-110 group-active:scale-125 inline-block text-gray-900 dark:text-white leading-tight pb-2 uppercase">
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

                  <div className="mb-10">
                    <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${section.accent}`}>
                      {section.subtitle}
                    </h3>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight leading-tight break-words">
                      {section.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-relaxed italic">
                      "{section.description}"
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-end">
                    <div className={`h-10 px-6 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center gap-3 transition-all duration-300 group-hover:shadow-2xl group-active:scale-95 group-hover:pr-8 shadow-lg`}>
                      <span className="text-[10px] font-black uppercase tracking-[0.15em]">Enter</span>
                      <FaChevronRight className="text-[10px] group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Animated Light Sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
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
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom ${sections.find(s => s.id === isLaunching).launchBg}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center text-white p-10"
            >
              <div className="text-[10rem] font-black mb-2 italic opacity-20 leading-tight pb-2">{isLaunching}</div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase italic break-words">Loading Track...</h2>
              <div className="mt-8 w-24 h-1.5 bg-white/20 mx-auto rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-full h-full bg-white"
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

export default Mathematics;