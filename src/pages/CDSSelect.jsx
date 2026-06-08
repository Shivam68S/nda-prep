import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalculator,
  FaBookOpen,
  FaLandmark,
  FaYoutube,
  FaArrowRight
} from "react-icons/fa";

const CDSSelect = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const subjects = [
    {
      id: "MATH",
      title: "Mathematics Lectures",
      subtitle: "TACTICAL MODULE",
      description: "Complete chapter-wise concept lectures for Arithmetic and Algebra.",
      path: "/cds/mathematics/videos",
      icon: <FaCalculator />,
      color: "from-blue-700 to-indigo-800", // Dark Blue
      accent: "text-blue-700 dark:text-blue-400",
      launchBg: "bg-blue-700",
      tapGlow: "0px 0px 70px -10px rgba(29, 78, 216, 0.7)",
      innerGlow: "rgba(239, 246, 255, 0.95)",
      hoverBorder: "group-hover:border-blue-600",
      btnGlow: "group-hover:shadow-blue-600/40",
    },
    {
      id: "ENG",
      title: "English Lectures",
      subtitle: "TACTICAL MODULE",
      description: "Grammar, Vocabulary, and Comprehension visual training modules.",
      path: "/cds/english/videos",
      icon: <FaBookOpen />,
      color: "from-purple-600 to-fuchsia-700", // Purple
      accent: "text-purple-600 dark:text-purple-400",
      launchBg: "bg-purple-600",
      tapGlow: "0px 0px 70px -10px rgba(147, 51, 234, 0.7)",
      innerGlow: "rgba(250, 232, 255, 0.95)",
      hoverBorder: "group-hover:border-purple-500",
      btnGlow: "group-hover:shadow-purple-500/40",
    },
    {
      id: "GK",
      title: "General Knowledge",
      subtitle: "TACTICAL MODULE",
      description: "Tactical dossiers for History, Geography, Polity, and Global Affairs.",
      path: "/cds/gk/videos",
      icon: <FaLandmark />,
      color: "from-orange-500 to-amber-600", // Orange
      accent: "text-orange-600 dark:text-orange-400",
      launchBg: "bg-orange-500",
      tapGlow: "0px 0px 70px -10px rgba(249, 115, 22, 0.7)",
      innerGlow: "rgba(255, 251, 235, 0.95)",
      hoverBorder: "group-hover:border-orange-500",
      btnGlow: "group-hover:shadow-orange-500/40",
    },
  ];

  const handleStart = (subject) => {
    setIsLaunching(subject);
    setTimeout(() => {
      navigate(subject.path);
    }, 1200);
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden bg-[#f8fafc] dark:bg-[#020617] flex flex-col items-center py-16 px-6 transition-colors duration-700 text-gray-900 dark:text-white"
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

        {/* --- CENTERED APPLE-STYLE HEADER & PROTOCOL PILL --- */}
        <header className="text-center mb-16 w-full flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 border border-blue-100 dark:border-blue-900/30"
          >
            <FaYoutube className="text-base" />
            <span>Classroom Training Protocol</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2 mb-6"
          >
            Video <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-blue-500 opacity-20 animate-pulse"></span>
              {/* HEADING COLOR REMAINS THE SAME AS REQUESTED */}
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-400 dark:via-purple-400 dark:to-yellow-400 pb-2">
                Lectures
              </span>
            </span>
          </motion.h1>

          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Select a specialized visual module to begin your training.
          </p>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10 }}
              whileTap={{
                scale: 1.04,
                boxShadow: subject.tapGlow,
                backgroundColor: subject.innerGlow
              }}
              onClick={() => handleStart(subject)}
              className="group relative cursor-pointer outline-none"
            >
              <div className={`relative h-full min-h-[390px] overflow-hidden rounded-[2.5rem] border-[4px] border-black dark:border-white bg-white/80 dark:bg-gray-900/90 backdrop-blur-md p-9 flex flex-col transition-all duration-300 ${subject.hoverBorder}`}>

                {/* BACKGROUND WATERMARK */}
                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span className="text-[9rem] font-black opacity-[0.04] dark:opacity-[0.08] italic leading-tight pb-2 uppercase text-gray-900 dark:text-white transition-transform duration-700 group-hover:scale-110">
                    {subject.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-center mb-8">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center text-white text-2xl shadow-xl transition-transform group-hover:rotate-12`}>
                      {subject.icon}
                    </div>
                    <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${subject.color} opacity-40`} />
                  </div>

                  <div className="mb-8">
                    <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${subject.accent}`}>
                      {subject.subtitle}
                    </h3>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-3 tracking-tight break-words">
                      {subject.title}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-[14px] font-medium leading-relaxed line-clamp-3">
                      {subject.description}
                    </p>
                  </div>

                  {/* --- COMPACT BUTTON BOTTOM LEFT --- */}
                  <div className="mt-auto flex justify-start">
                    <div className={`h-9 px-4 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center gap-2 transition-all duration-500 overflow-hidden shadow-md ${subject.btnGlow} group-hover:pr-6`}>
                      <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Explore Model</span>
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

      {/* --- CLASSROOM SYNC OVERLAY --- */}
      <AnimatePresence>
        {isLaunching && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom bg-[#000000]`}
          >
            <div className={`absolute inset-0 opacity-40 bg-gradient-to-br ${isLaunching.color}`} />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10 text-center text-white p-10"
            >
              <FaYoutube className="text-[12rem] mx-auto mb-10 drop-shadow-2xl animate-pulse text-white/80" />
              <h2 className="text-6xl font-black tracking-tighter uppercase mb-3 break-words">Loading Classroom</h2>
              <p className="text-white/70 font-black text-lg uppercase tracking-[0.5em]">{isLaunching.title}</p>
              <div className="mt-14 w-80 h-2.5 bg-white/20 mx-auto rounded-full overflow-hidden border border-white/20">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  className="w-full h-full bg-white shadow-[0_0_30px_white]"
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

export default CDSSelect;