import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalculator, FaGlobe, FaClipboardCheck,
  FaBook, FaUserTie, FaPenFancy, FaArrowRight
} from "react-icons/fa";

const NDA = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const cards = [
    {
      id: "MATHS",
      title: "Mathematics",
      subtitle: "Concepts & PYQs",
      description: "Complete roadmap for NDA Algebra, Calculus, and Trigonometry.",
      path: "/nda/mathematics",
      icon: <FaCalculator />,
      // Deep Indigo Theme
      color: "from-indigo-600 to-blue-700",
      accent: "text-indigo-600 dark:text-indigo-400",
      launchBg: "bg-indigo-600",
      tapGlow: "0px 0px 70px -10px rgba(79, 70, 229, 0.7)",
      innerGlow: "rgba(238, 242, 255, 0.95)",
      hoverBorder: "group-hover:border-indigo-500",
    },
    {
      id: "GAT",
      title: "General Ability",
      subtitle: "English & GK",
      description: "Science, History, Geography and Current Affairs hub.",
      path: "/nda/gat",
      icon: <FaGlobe />,
      // Purple / Magenta Theme
      color: "from-purple-600 to-fuchsia-700",
      accent: "text-purple-600 dark:text-purple-400",
      launchBg: "bg-purple-600",
      tapGlow: "0px 0px 70px -10px rgba(168, 85, 247, 0.7)",
      innerGlow: "rgba(250, 245, 255, 0.95)",
      hoverBorder: "group-hover:border-purple-500",
    },
    {
      id: "MOCK",
      title: "Mock Tests",
      subtitle: "Full Simulation",
      description: "Practice exams designed on the latest UPSC pattern.",
      path: "/nda/mocktest1",
      icon: <FaClipboardCheck />,
      // Rose / Pink Theme
      color: "from-rose-500 to-pink-600",
      accent: "text-rose-600 dark:text-rose-400",
      launchBg: "bg-rose-500",
      tapGlow: "0px 0px 70px -10px rgba(244, 63, 94, 0.7)",
      innerGlow: "rgba(255, 241, 242, 0.95)",
      hoverBorder: "group-hover:border-rose-500",
    },
    {
      id: "BOOKS",
      title: "Reference Books",
      subtitle: "Top Recommendations",
      description: "The essential reading list for NDA toppers and aspirants.",
      path: "/nda/reference-books",
      icon: <FaBook />,
      // Sky Blue / Azure Theme
      color: "from-sky-500 to-blue-600",
      accent: "text-sky-600 dark:text-sky-400",
      launchBg: "bg-sky-600",
      tapGlow: "0px 0px 70px -10px rgba(14, 165, 233, 0.7)",
      innerGlow: "rgba(240, 249, 255, 0.95)",
      hoverBorder: "group-hover:border-sky-500",
    },
    {
      id: "SSB",
      title: "SSB Guide",
      subtitle: "Officer Selection",
      description: "Psychology, GTO, and Interview preparation roadmap.",
      path: "/nda/ssb-guide",
      icon: <FaUserTie />,
      // Fuchsia / Hot Pink Theme
      color: "from-fuchsia-500 to-pink-500",
      accent: "text-fuchsia-600 dark:text-fuchsia-400",
      launchBg: "bg-fuchsia-600",
      tapGlow: "0px 0px 70px -10px rgba(217, 70, 239, 0.7)",
      innerGlow: "rgba(253, 244, 255, 0.95)",
      hoverBorder: "group-hover:border-fuchsia-500",
    },
    {
      id: "GUIDE",
      title: "Written Guide",
      subtitle: "Strategy Hub",
      description: "How to clear the written exam in your first attempt.",
      path: "/nda/written-guide",
      icon: <FaPenFancy />,
      // Violet / Royal Theme
      color: "from-violet-500 to-purple-600",
      accent: "text-violet-600 dark:text-violet-400",
      launchBg: "bg-violet-600",
      tapGlow: "0px 0px 70px -10px rgba(139, 92, 246, 0.7)",
      innerGlow: "rgba(245, 243, 255, 0.95)",
      hoverBorder: "group-hover:border-violet-500",
    },
  ];

  const handleStart = (card) => {
    setIsLaunching(card.id);
    setTimeout(() => navigate(card.path), 1000);
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden bg-[#fdfaff] dark:bg-[#030005] flex flex-col items-center py-16 px-6 transition-colors duration-700"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}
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

        {/* --- CENTERED APPLE-STYLE HEADER --- */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-purple-100 dark:border-purple-900/30 shadow-sm"
          >
            Officer Training Portal 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight pb-2 mb-4"
          >
            NDA <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-fuchsia-500 opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 pb-2"> Preparation Hub </span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Comprehensive roadmap for future defenders of the nation.
          </p>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              whileTap={{
                scale: 1.05,
                boxShadow: card.tapGlow,
                backgroundColor: card.innerGlow
              }}
              onClick={() => handleStart(card)}
              className="group relative cursor-pointer outline-none"
            >
              {/* --- BORDERED CARD CONTAINER --- */}
              <div className={`relative h-full min-h-[400px] overflow-hidden rounded-[2.5rem] border-[4px] border-black dark:border-white bg-white/80 dark:bg-gray-900/90 backdrop-blur-md p-10 flex flex-col transition-all duration-300 ${card.hoverBorder}`}>

                {/* LARGE BACKGROUND WATERMARK */}
                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span className="text-[9rem] font-black opacity-[0.04] dark:opacity-[0.08] italic transition-transform duration-700 group-hover:scale-110 leading-tight pb-2 uppercase text-gray-900 dark:text-white">
                    {card.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Bar Icon */}
                  <div className="flex justify-between items-center mb-10">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white text-2xl shadow-xl transition-transform group-hover:rotate-12`}>
                      {card.icon}
                    </div>
                    <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${card.color} opacity-40`} />
                  </div>

                  {/* Text Content */}
                  <div className="mb-8">
                    <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${card.accent}`}>
                      {card.subtitle}
                    </h3>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-3 tracking-tight break-words">
                      {card.title}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-[14px] font-semibold leading-relaxed line-clamp-3">
                      {card.description}
                    </p>
                  </div>

                  {/* --- COMPACT BUTTON BOTTOM LEFT --- */}
                  <div className="mt-auto flex justify-start">
                    <div className={`h-9 px-4 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center gap-2 transition-all duration-500 overflow-hidden shadow-md group-hover:pr-6`}>
                      <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Explore</span>
                      <motion.div className="transition-transform duration-300 group-hover:translate-x-1">
                        <FaArrowRight className="text-[9px]" />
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
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom ${cards.find(e => e.id === isLaunching).launchBg}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-white p-10"
            >
              <div className="text-[10rem] font-black mb-2 italic opacity-20 leading-tight pb-2">{isLaunching}</div>
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4 break-words">Initializing Portal...</h2>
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

export default NDA;