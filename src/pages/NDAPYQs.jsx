import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaShieldAlt, FaGlobeAmericas, FaChevronRight } from "react-icons/fa";

const PYQs = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const exams = [
    {
      id: "MATHS",
      title: "Mathematics PYQs",
      subtitle: "National Defence Academy",
      description: "Master the frontline with 20+ years of comprehensive NDA Mathematics questions and solutions.",
      path: "/nda/mathematics/pyq",
      icon: <FaShieldAlt />,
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
      title: "GAT PYQs",
      subtitle: "General Ability Test",
      description: "Strategize your success with curated archives of English and GK specifically for defense aspirants.",
      path: "/nda/gat/pyqs",
      icon: <FaGlobeAmericas />,
      // Yellowish Theme
      color: "from-amber-400 via-yellow-500 to-orange-500",
      accent: "text-amber-600",
      launchBg: "bg-amber-500",
      tapGlow: "0px 0px 70px -10px rgba(245, 158, 11, 0.6)",
      innerGlow: "rgba(254, 243, 199, 0.9)",
      hoverBorder: "group-hover:border-amber-500",
    },
  ];

  const handleStart = (exam) => {
    setIsLaunching(exam.id);
    setTimeout(() => navigate(exam.path), 900);
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-[#fffdf5] dark:bg-[#0a0500] font-sans flex flex-col items-center transition-colors duration-700"
      style={{ paddingTop: "clamp(72px, 12vw, 96px)", paddingBottom: "clamp(40px, 8vw, 80px)" }}
    >

      {/* --- REDDISH-YELLOW MESH BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-40 dark:opacity-25"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #fee2e2 0px, transparent 45%),
              radial-gradient(at 100% 0%, #fef3c7 0px, transparent 45%),
              radial-gradient(at 50% 50%, #fffaf0 0px, transparent 100%)
            `
          }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] contrast-150" />
      </div>

      <div className="relative z-10 w-full max-w-6xl px-8 flex flex-col items-center">

        {/* --- MEDIUM SCALE HEADER --- */}
        <header className="text-center mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 text-xs font-black tracking-[0.2em] uppercase mb-5 inline-block shadow-sm"
          >
            Premium Resource Hub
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
            Select Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 pb-2">Exam Archive</span>
          </motion.h1>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          {exams.map((exam) => (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              // --- CLICK GLOW & SCALE EFFECT ---
              whileTap={{
                scale: 1.06,
                boxShadow: exam.tapGlow,
                backgroundColor: exam.innerGlow
              }}
              onClick={() => handleStart(exam)}
              className="group relative cursor-pointer outline-none"
            >
              {/* --- BORDERED CARD CONTAINER --- */}
              <div className={`relative overflow-hidden rounded-[2.5rem] border-[4px] border-black dark:border-white bg-white/90 dark:bg-gray-900/90 shadow-2xl p-10 md:p-12 transition-all duration-300 ${exam.hoverBorder}`}>

                {/* LARGE BACKGROUND WATERMARK */}
                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span className="text-[10rem] md:text-[12rem] font-black opacity-[0.05] dark:opacity-[0.08] italic transition-transform duration-700 group-hover:scale-110 group-active:scale-125 inline-block text-gray-900 dark:text-white leading-tight pb-2">
                    {exam.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center mb-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${exam.color} flex items-center justify-center text-white text-3xl shadow-xl transition-transform group-hover:rotate-12 group-active:scale-110`}>
                      {exam.icon}
                    </div>
                    <div className={`h-2 w-14 rounded-full bg-gradient-to-r ${exam.color} opacity-40`} />
                  </div>

                  {/* Content Section */}
                  <div className="mb-12">
                    <h3 className={`text-xs font-black uppercase tracking-[0.25em] mb-2 ${exam.accent}`}>
                      {exam.subtitle}
                    </h3>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight break-words">
                      {exam.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-base font-medium leading-relaxed max-w-[320px]">
                      {exam.description}
                    </p>
                  </div>

                  {/* Footer Section */}
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-md">
                        Officer Grade Solutions
                      </span>
                    </div>

                    {/* Launch Button (Contrast Theme) */}
                    <div className={`h-12 px-7 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center gap-3 transition-all duration-300 group-hover:shadow-2xl group-active:scale-95 group-hover:pr-10`}>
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
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom ${exams.find(e => e.id === isLaunching).launchBg}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center text-white"
            >
              <div className="text-[12rem] font-black mb-2 italic opacity-20 leading-tight pb-2">{isLaunching}</div>
              <h2 className="text-3xl font-bold tracking-tighter uppercase break-words">Syncing Archives...</h2>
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

export default PYQs;