import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalculator, FaBookOpen, FaChevronRight } from "react-icons/fa";

const NDASelect = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const subjects = [
    {
      id: "MATHS",
      title: "Maths Lectures",
      subtitle: "Complete NDA Concept",
      description: "Step-by-step video solutions and concepts for high-speed algebra, calculus, and trigonometry.",
      path: "/nda/mathematics/videos",
      icon: <FaCalculator />,
      // Reddish Theme
      color: "from-red-600 via-rose-500 to-orange-600",
      accent: "text-rose-600",
      launchBg: "bg-rose-600",
      tapGlow: "0px 0px 70px -10px rgba(225, 29, 72, 0.6)",
      innerGlow: "rgba(255, 228, 230, 0.9)",
      hoverBorder: "group-hover:border-red-500",
    },
    {
      id: "GAT",
      title: "GAT Lectures",
      subtitle: "General Ability Track",
      description: "Visual learning for English, Science, and GK archives designed for maximum retention.",
      path: "/nda/gat/videos",
      icon: <FaBookOpen />,
      // Yellowish Theme
      color: "from-amber-400 via-yellow-500 to-orange-500",
      accent: "text-amber-600",
      launchBg: "bg-amber-500",
      tapGlow: "0px 0px 70px -10px rgba(245, 158, 11, 0.6)",
      innerGlow: "rgba(254, 243, 199, 0.9)",
      hoverBorder: "group-hover:border-amber-500",
    },
  ];

  const handleStart = (subject) => {
    setIsLaunching(subject.id);
    setTimeout(() => navigate(subject.path), 900);
  };

  return (
    <div className="h-screen w-full relative overflow-hidden bg-[#fafbff] dark:bg-[#050005] font-sans flex items-center justify-center transition-colors duration-700">

      {/* --- BLUISH-RED MESH BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-50 dark:opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #e0e7ff 0px, transparent 45%), 
              radial-gradient(at 100% 0%, #fee2e2 0px, transparent 45%),
              radial-gradient(at 100% 100%, #e0f2fe 0px, transparent 45%),
              radial-gradient(at 0% 100%, #fce7f3 0px, transparent 45%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] contrast-125" />
      </div>

      <div className="relative z-10 w-full max-w-6xl px-8 flex flex-col items-center">

        {/* --- ONE LINER HEADER (Bluish-Red Gradient) --- */}
        <header className="text-center mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-red-900/20 text-blue-700 dark:text-red-300 text-xs font-black tracking-[0.2em] uppercase mb-5 inline-block shadow-sm border border-blue-100 dark:border-red-900/30"
          >
            Video Archive 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2"
          >
            Select Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 pb-2">Video Track</span>
          </motion.h1>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          {subjects.map((subject) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              // --- CLICK GLOW & SCALE ---
              whileTap={{
                scale: 1.06,
                boxShadow: subject.tapGlow,
                backgroundColor: subject.innerGlow
              }}
              onClick={() => handleStart(subject)}
              className="group relative cursor-pointer outline-none"
            >
              {/* --- BORDERED CARD CONTAINER --- */}
              <div className={`relative overflow-hidden rounded-[2.5rem] border-[4px] border-black dark:border-white bg-white/80 dark:bg-gray-900/80 backdrop-blur-md p-10 md:p-12 transition-all duration-300 ${subject.hoverBorder}`}>

                {/* LARGE BACKGROUND WATERMARK */}
                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span className="text-[10rem] md:text-[12rem] font-black opacity-[0.04] dark:opacity-[0.08] italic transition-transform duration-700 group-hover:scale-110 group-active:scale-125 inline-block text-gray-900 dark:text-white leading-tight pb-2 uppercase">
                    {subject.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center mb-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center text-white text-3xl shadow-xl transition-transform group-hover:rotate-12`}>
                      {subject.icon}
                    </div>
                    <div className={`h-2 w-14 rounded-full bg-gradient-to-r ${subject.color} opacity-40`} />
                  </div>

                  {/* Text Section */}
                  <div className="mb-12">
                    <h3 className={`text-xs font-black uppercase tracking-[0.25em] mb-2 ${subject.accent}`}>
                      {subject.subtitle}
                    </h3>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight break-words">
                      {subject.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-base font-medium leading-relaxed max-w-[320px]">
                      {subject.description}
                    </p>
                  </div>

                  {/* Footer Section */}
                  <div className="mt-auto flex items-center justify-between">

                    {/* Launch Button (Contrast Theme) */}
                    <div className={`h-12 px-7 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center gap-3 transition-all duration-300 group-hover:shadow-2xl group-active:scale-95 group-hover:pr-10 shadow-lg`}>
                      <span className="text-xs font-black uppercase tracking-[0.15em]">Launch</span>
                      <FaChevronRight className="text-xs group-hover:translate-x-2 transition-transform" />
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
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom ${subjects.find(s => s.id === isLaunching).launchBg}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center text-white"
            >
              <div className="text-[12rem] font-black mb-2 italic opacity-20 leading-tight pb-2">{isLaunching}</div>
              <h2 className="text-3xl font-bold tracking-tighter uppercase break-words">Streaming Concept...</h2>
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

export default NDASelect;