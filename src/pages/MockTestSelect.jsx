import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalculator, FaGlobeAmericas, FaChevronRight } from "react-icons/fa";

const MockTestSelect = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const tests = [
    {
      id: "MATHS",
      title: "Mathematics Mock",
      subtitle: "Full Length Practice",
      description:
        "Experience the real NDA environment with a 120-question comprehensive Mathematics simulation.",
      path: "/nda/mocktest1/maths",
      icon: <FaCalculator />,
      color: "from-red-600 via-rose-500 to-orange-600",
      accent: "text-rose-600",
      launchBg: "bg-rose-600",
      tapGlow: "0px 0px 70px -10px rgba(225, 29, 72, 0.6)",
      innerGlow: "rgba(255, 228, 230, 0.9)",
      hoverBorder: "group-hover:border-red-500",
    },
    {
      id: "GAT",
      title: "GAT Mock Test",
      subtitle: "General Ability Simulation",
      description:
        "Test your skills in English, Science, and GK with our expertly curated full-length GAT mock.",
      path: "/nda/mocktest/gat",
      icon: <FaGlobeAmericas />,
      color: "from-amber-400 via-yellow-500 to-orange-500",
      accent: "text-amber-600",
      launchBg: "bg-amber-500",
      tapGlow: "0px 0px 70px -10px rgba(245, 158, 11, 0.6)",
      innerGlow: "rgba(254, 243, 199, 0.9)",
      hoverBorder: "group-hover:border-amber-500",
    },
  ];

  const handleStart = (test) => {
    setIsLaunching(test.id);
    setTimeout(() => navigate(test.path), 900);
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-[#fafbff] dark:bg-[#050005] font-sans flex items-center justify-center transition-colors duration-700 py-10 px-4 sm:px-6 md:px-8">

      {/* ── MESH BACKGROUND ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-50 dark:opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #e0e7ff 0px, transparent 45%),
              radial-gradient(at 100% 0%, #fee2e2 0px, transparent 45%),
              radial-gradient(at 100% 100%, #e0f2fe 0px, transparent 45%),
              radial-gradient(at 0% 100%, #fce7f3 0px, transparent 45%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] sm:[background-size:32px_32px] opacity-20" />
      </div>

      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">

        {/* ── HEADER ── */}
        <header className="text-center mb-8 sm:mb-10 md:mb-14 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-red-900/20 text-blue-700 dark:text-red-300 text-[10px] sm:text-xs font-black tracking-[0.18em] uppercase mb-4 sm:mb-5 inline-block shadow-sm border border-blue-100 dark:border-red-900/30"
          >
            Exam Simulation 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2 px-2"
          >
            Select Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 inline-block pb-1">
              Mock Test
            </span>
          </motion.h1>
        </header>

        {/* ── CARDS GRID ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8 w-full max-w-5xl">
          {tests.map((test) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              whileTap={{
                scale: 1.04,
                boxShadow: test.tapGlow,
                backgroundColor: test.innerGlow,
              }}
              onClick={() => handleStart(test)}
              className="group relative cursor-pointer outline-none"
            >
              {/* ── CARD ── */}
              <div
                className={`relative overflow-hidden rounded-[1.8rem] sm:rounded-[2rem] md:rounded-[2.5rem] border-[3px] sm:border-[4px] border-black dark:border-white bg-white/80 dark:bg-gray-900/80 backdrop-blur-md p-6 sm:p-8 md:p-10 transition-all duration-300 ${test.hoverBorder}`}
              >
                {/* WATERMARK */}
                <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-4 pointer-events-none select-none">
                  <span className="text-[6rem] sm:text-[8rem] md:text-[11rem] font-black opacity-[0.04] dark:opacity-[0.08] italic transition-transform duration-700 group-hover:scale-110 inline-block text-gray-900 dark:text-white leading-tight uppercase">
                    {test.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center mb-6 sm:mb-8 md:mb-10">
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${test.color} flex items-center justify-center text-white text-2xl sm:text-3xl shadow-xl transition-transform group-hover:rotate-12`}
                    >
                      {test.icon}
                    </div>
                    <div
                      className={`h-1.5 sm:h-2 w-10 sm:w-14 rounded-full bg-gradient-to-r ${test.color} opacity-40`}
                    />
                  </div>

                  {/* Text */}
                  <div className="mb-8 sm:mb-10 md:mb-12">
                    <h3
                      className={`text-[10px] sm:text-xs font-black uppercase tracking-[0.22em] mb-1.5 sm:mb-2 ${test.accent}`}
                    >
                      {test.subtitle}
                    </h3>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-3 sm:mb-4 tracking-tight leading-tight">
                      {test.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base font-medium leading-relaxed max-w-xs">
                      {test.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="mt-auto flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-100 dark:bg-gray-800 px-2.5 sm:px-3 py-1 rounded-md whitespace-nowrap">
                      Exam Standard
                    </span>

                    <div className="h-10 sm:h-12 px-5 sm:px-7 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center gap-2 sm:gap-3 transition-all duration-300 group-hover:shadow-2xl group-active:scale-95 group-hover:pr-8 sm:group-hover:pr-10 shadow-lg shrink-0">
                      <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.14em] whitespace-nowrap">
                        Launch Test
                      </span>
                      <FaChevronRight className="text-[10px] sm:text-xs group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Light Sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none rounded-[inherit]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── LAUNCH OVERLAY ── */}
      <AnimatePresence>
        {isLaunching && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom ${
              tests.find((t) => t.id === isLaunching).launchBg
            }`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center text-white px-6"
            >
              <div className="text-[5rem] sm:text-[8rem] md:text-[12rem] font-black mb-2 italic opacity-20 leading-tight">
                {isLaunching}
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tighter uppercase">
                Initializing Test Engine...
              </h2>
              <div className="mt-6 sm:mt-8 w-20 sm:w-24 h-1.5 bg-white/20 mx-auto rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-full h-full bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default MockTestSelect;