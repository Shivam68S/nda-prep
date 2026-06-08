import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaPenFancy, FaHistory, FaVideo, FaChevronRight, FaRocket } from "react-icons/fa";

const Gat = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const sections = [
    {
      id: "PRACTICE",
      title: "Practice Questions",
      subtitle: "Topic-wise Mastery",
      description: "Strengthen your GAT fundamentals with curated sets of Science and Humanities questions.",
      path: "/nda/gat/practice",
      icon: <FaPenFancy />,
      color: "from-indigo-500 via-purple-500 to-pink-500",
      accent: "text-indigo-600",
      launchBg: "bg-indigo-600",
      // NEON BOUNDARY CONFIG
      glowColor: "#6366f1", // Indigo
      tapGlow: "0px 0px 100px 20px rgba(99, 102, 241, 0.8)",
      innerGlow: "rgba(99, 102, 241, 0.1)",
    },
    {
      id: "PYQ",
      title: "Solved PYQs",
      subtitle: "Exam Trend Analysis",
      description: "Solve real NDA GAT papers from the last 20 years with expert-grade solutions.",
      path: "/nda/gat/pyqs",
      icon: <FaHistory />,
      color: "from-blue-500 via-indigo-500 to-purple-600",
      accent: "text-blue-600",
      launchBg: "bg-blue-600",
      // NEON BOUNDARY CONFIG
      glowColor: "#3b82f6", // Blue
      tapGlow: "0px 0px 100px 20px rgba(37, 99, 235, 0.8)",
      innerGlow: "rgba(37, 99, 235, 0.1)",
    },
    {
      id: "VIDEOS",
      title: "Video Lectures",
      subtitle: "Visual Retention",
      description: "Master complex English and GK concepts through high-quality visual explanation videos.",
      path: "/nda/gat/videos",
      icon: <FaVideo />,
      color: "from-amber-500 via-orange-500 to-yellow-500",
      accent: "text-amber-600",
      launchBg: "bg-amber-500",
      // NEON BOUNDARY CONFIG
      glowColor: "#f59e0b", // Amber
      tapGlow: "0px 0px 100px 20px rgba(245, 158, 11, 0.8)",
      innerGlow: "rgba(245, 158, 11, 0.1)",
    },
  ];

  const handleStart = (section) => {
    setIsLaunching(section.id);
    setTimeout(() => navigate(section.path), 900);
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-[#f0fafb] dark:bg-[#020617] font-sans flex flex-col items-center transition-colors duration-700 pb-10"
      style={{ paddingTop: "clamp(72px, 12vw, 96px)", paddingBottom: "clamp(40px, 8vw, 80px)" }}
    >

      {/* --- GREENISH-YELLOWISH-BLUE MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-40 dark:opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #ccfbf1 0px, transparent 40%), 
              radial-gradient(at 100% 0%, #fef9c3 0px, transparent 40%),
              radial-gradient(at 100% 100%, #e0f2fe 0px, transparent 40%),
              radial-gradient(at 0% 100%, #d1fae5 0px, transparent 40%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pt-10">

        {/* --- HEADER --- */}
        <header className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-xs font-black tracking-[0.2em] uppercase mb-5 inline-block shadow-sm border border-teal-200 dark:border-teal-800"
          >
            NDA GAT Specialization
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2"
            style={{
              fontSize: "clamp(1.9rem, 7.5vw, 5.5rem)",
              wordBreak: "break-word",
              overflowWrap: "break-word",
              maxWidth: "100%",
            }}
          >
            General Ability <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 pb-2">Test Portal</span>
          </motion.h1>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl mx-auto">
          {sections.map((section) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}

              // --- INTENSE NEON BOUNDARY GLOW ---
              whileTap={{
                scale: 1.1,
                zIndex: 50,
                borderColor: section.glowColor, // Boundary lines change color
                boxShadow: section.tapGlow,      // Outer neon spread
                backgroundColor: section.innerGlow,
                transition: { duration: 0.1 }
              }}

              onClick={() => handleStart(section)}
              className="group relative cursor-pointer outline-none"
            >
              {/* --- EDITORIAL BORDERED CARD --- */}
              <div className={`relative overflow-hidden rounded-[2.2rem] border-[3px] border-black dark:border-white bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-8 md:p-10 transition-all duration-300 group-hover:border-transparent h-full flex flex-col shadow-2xl group-active:border-transparent`}>

                {/* BACKGROUND WATERMARK */}
                <div className="absolute -bottom-4 -right-2 pointer-events-none select-none">
                  <span className="text-7xl md:text-8xl font-black opacity-[0.04] dark:opacity-[0.1] italic transition-transform duration-700 group-hover:scale-110 group-active:scale-125 inline-block text-gray-900 dark:text-white leading-tight pb-2 uppercase">
                    {section.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Bar Icon */}
                  <div className="flex justify-between items-center mb-8">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${section.color} flex items-center justify-center text-white text-2xl shadow-xl transition-transform group-hover:rotate-12`}>
                      {section.icon}
                    </div>
                    <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${section.color} opacity-40`} />
                  </div>

                  {/* Text Section */}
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

                  {/* Footer Section */}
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

        {/* --- MOTIVATIONAL FOOTER --- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-white/80 dark:bg-black/50 border-2 border-black dark:border-white px-8 py-4 rounded-3xl shadow-2xl backdrop-blur-xl">
            <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white shadow-lg">
              <FaRocket />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white leading-tight pb-2 mb-1">Consistency + Smart Practice</h4>
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400">Track progress daily for NDA Success 🚀</p>
            </div>
          </div>
        </motion.div>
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
              className="text-center text-white"
            >
              <div className="text-[10rem] font-black mb-2 italic opacity-20 leading-tight pb-2">{isLaunching}</div>
              <h2 className="text-3xl font-bold tracking-tighter uppercase italic break-words">Preparing Environment...</h2>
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

export default Gat;