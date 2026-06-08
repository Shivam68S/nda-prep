import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaGraduationCap, FaBook, FaChevronRight } from "react-icons/fa";

const VideoLectures = () => {
  const navigate = useNavigate();
  const [isLaunching, setIsLaunching] = useState(null);

  const exams = [
    {
      id: "NDA",
      title: "NDA Lectures",
      subtitle: "Officer Grade Visuals",
      description: "Watch comprehensive NDA Mathematics & GAT lectures designed for high-speed concept clarity.",
      path: "/nda/video-lectures",
      icon: <FaGraduationCap />,
      color: "from-red-600 via-rose-500 to-orange-600",
      accent: "text-rose-600",
      launchBg: "bg-rose-600",
      tapGlow: "0px 0px 70px -10px rgba(225, 29, 72, 0.6)",
      innerGlow: "rgba(255, 228, 230, 0.9)",
      hoverBorder: "group-hover:border-rose-500",
    },
    {
      id: "CDS",
      title: "CDS Lectures",
      subtitle: "Tactical Concept Bank",
      description: "Watch CDS Mathematics & English lectures curated by toppers to sharpen your competitive edge.",
      path: "/cds/select",
      icon: <FaBook />,
      color: "from-fuchsia-600 via-purple-500 to-pink-500",
      accent: "text-fuchsia-600",
      launchBg: "bg-fuchsia-600",
      tapGlow: "0px 0px 70px -10px rgba(192, 38, 211, 0.6)",
      innerGlow: "rgba(250, 232, 255, 0.9)",
      hoverBorder: "group-hover:border-fuchsia-500",
    },
  ];

  const handleStart = (exam) => {
    setIsLaunching(exam.id);
    setTimeout(() => navigate(exam.path), 900);
  };

  return (
    <div
      className="min-h-screen w-full relative bg-[#fffafd] dark:bg-[#080005] font-sans transition-colors duration-700"
      style={{ overflowX: "hidden", boxSizing: "border-box" }}
    >

      {/* --- MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 opacity-60 dark:opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #fce7f3 0px, transparent 45%),
              radial-gradient(at 100% 0%, #fae8ff 0px, transparent 45%),
              radial-gradient(at 100% 100%, #fee2e2 0px, transparent 45%),
              radial-gradient(at 0% 100%, #ede9fe 0px, transparent 45%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
      </div>

      {/* --- SCROLLABLE CONTENT WRAPPER --- */}
      <div
        className="relative z-10 w-full flex flex-col items-center"
        style={{
          /* Push content below the fixed navbar on mobile.
             clamp: 72px on tiny screens → 80px on desktop */
          paddingTop: "clamp(72px, 12vw, 96px)",
          paddingBottom: "clamp(40px, 8vw, 80px)",
          paddingLeft: "clamp(14px, 5vw, 32px)",
          paddingRight: "clamp(14px, 5vw, 32px)",
          boxSizing: "border-box",
          maxWidth: "100vw",
        }}
      >

        {/* --- HEADER --- */}
        <header
          className="text-center w-full"
          style={{ marginBottom: "clamp(28px, 6vw, 56px)" }}
        >
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-300 font-black uppercase mb-5 inline-block shadow-sm border border-pink-100 dark:border-pink-900/30"
            style={{
              fontSize: "clamp(9px, 2.5vw, 12px)",
              letterSpacing: "0.18em",
            }}
          >
            Visual Learning 2026
          </motion.div>

          {/* Main heading — KEY FIX:
              old: text-5xl md:text-7xl (fixed Tailwind sizes that overflow on 360-412px)
              new: clamp-based fluid size + word-wrap safety net              */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-900 dark:text-white font-black tracking-tighter leading-tight pb-2"
            style={{
              fontSize: "clamp(1.9rem, 7.5vw, 5.5rem)",
              lineHeight: 1.0,
              wordBreak: "break-word",
              overflowWrap: "break-word",
              /* Ensure it never bleeds past the container */
              maxWidth: "100%",
            }}
          >
            Select Your{" "}
            {/* On very small screens, break onto its own line */}
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-purple-600 to-pink-600"
              style={{ display: "inline-block" }}
            >
              Video Track
            </span>
          </motion.h1>
        </header>

        {/* --- CARDS GRID --- */}
        <div
          className="w-full"
          style={{
            display: "grid",
            /* Single column on mobile, two on ≥640px */
            gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
            gap: "clamp(14px, 3.5vw, 32px)",
            maxWidth: 1100,
            boxSizing: "border-box",
          }}
        >
          {exams.map((exam) => (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              whileTap={{ scale: 1.04, boxShadow: exam.tapGlow }}
              onClick={() => handleStart(exam)}
              className="group relative cursor-pointer outline-none"
              style={{ minWidth: 0, boxSizing: "border-box" }}
            >
              {/* Card */}
              <div
                className={`relative overflow-hidden rounded-[2rem] border-[3px] border-black dark:border-white bg-white/80 dark:bg-gray-900/80 backdrop-blur-md transition-all duration-300 ${exam.hoverBorder}`}
                style={{ padding: "clamp(20px, 6vw, 48px)", boxSizing: "border-box" }}
              >

                {/* Watermark */}
                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span className="font-black italic opacity-[0.04] dark:opacity-[0.08] inline-block text-gray-900 dark:text-white leading-tight pb-2 uppercase group-hover:scale-110 transition-transform duration-700"
                    style={{ fontSize: "clamp(5rem, 20vw, 12rem)" }}
                  >
                    {exam.id}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col h-full">

                  {/* Top bar */}
                  <div className="flex justify-between items-center" style={{ marginBottom: "clamp(20px, 5vw, 40px)" }}>
                    <div
                      className={`rounded-2xl bg-gradient-to-br ${exam.color} flex items-center justify-center text-white shadow-xl transition-transform group-hover:rotate-12`}
                      style={{ width: "clamp(48px, 12vw, 64px)", height: "clamp(48px, 12vw, 64px)", fontSize: "clamp(18px, 5vw, 28px)" }}
                    >
                      {exam.icon}
                    </div>
                    <div className={`h-2 rounded-full bg-gradient-to-r ${exam.color} opacity-40`} style={{ width: "clamp(32px, 8vw, 56px)" }} />
                  </div>

                  {/* Text */}
                  <div style={{ marginBottom: "clamp(24px, 6vw, 48px)" }}>
                    <h3
                      className={`font-black uppercase ${exam.accent}`}
                      style={{
                        fontSize: "clamp(9px, 2.5vw, 12px)",
                        letterSpacing: "0.24em",
                        marginBottom: 8,
                      }}
                    >
                      {exam.subtitle}
                    </h3>
                    <h2
                      className="font-extrabold text-gray-900 dark:text-white tracking-tight"
                      style={{
                        fontSize: "clamp(1.4rem, 5vw, 2.5rem)",
                        marginBottom: 12,
                        wordBreak: "break-word",
                      }}
                    >
                      {exam.title}
                    </h2>
                    <p
                      className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed"
                      style={{ fontSize: "clamp(13px, 3vw, 16px)", maxWidth: 320 }}
                    >
                      {exam.description}
                    </p>
                  </div>

                  {/* Launch button */}
                  <div className="mt-auto">
                    <div
                      className="rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center gap-3 shadow-lg group-hover:shadow-2xl group-active:scale-95 transition-all duration-300"
                      style={{
                        display: "inline-flex",
                        height: "clamp(40px, 10vw, 48px)",
                        padding: "0 clamp(18px, 5vw, 28px)",
                      }}
                    >
                      <span
                        className="font-black uppercase"
                        style={{ fontSize: "clamp(10px, 2.5vw, 12px)", letterSpacing: "0.15em" }}
                      >
                        Launch
                      </span>
                      <FaChevronRight
                        className="group-hover:translate-x-2 transition-transform"
                        style={{ fontSize: "clamp(10px, 2.5vw, 12px)" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Shimmer sweep */}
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
              className="text-center text-white px-6"
            >
              <div
                className="font-black italic opacity-20 leading-tight pb-2"
                style={{ fontSize: "clamp(5rem, 25vw, 12rem)", marginBottom: 8 }}
              >
                {isLaunching}
              </div>
              <h2
                className="font-bold tracking-tighter uppercase"
                style={{ fontSize: "clamp(1.2rem, 5vw, 2rem)" }}
              >
                Preparing Classroom...
              </h2>
              <div className="mt-8 w-24 h-1.5 bg-white/20 mx-auto rounded-full overflow-hidden">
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
        *, *::before, *::after { box-sizing: border-box; }
        html, body { overflow-x: hidden; max-width: 100vw; }

        @keyframes shimmer {
          100% { transform: translateX(200%); }
        }

        /* iOS Safari full-height */
        @supports (-webkit-touch-callout: none) {
          .min-h-screen { min-height: -webkit-fill-available; }
        }

        /* Disable sticky hover states on touch screens */
        @media (hover: none) {
          .group:hover { transform: none !important; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .001ms !important;
            transition-duration: .001ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default VideoLectures;