import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaShieldAlt,
  FaStar,
  FaLock,
  FaArrowRight
} from "react-icons/fa";

/* ============================================================
   DEVELOPER: Edit chapters and PDF links here
   pdfUrl  → Replace with your actual hosted PDF URL
   locked  → Set true to show “Coming Soon” instead of download
   subtitle→ A descriptive line based on the title of the card
   gradient→ Tailwind gradient classes for card borders & accents
   ============================================================ */
const CHAPTERS = [
  {
    id: 1,
    title: "Number System",
    subtitle: "Master the fundamentals of natural numbers, integers, and divisibility rules.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-number-system-questions",
    gradient: "from-pink-500 via-rose-500 to-red-600",
    locked: false,
  },
  {
    id: 2,
    title: "Decimal Fractions",
    subtitle: "Learn essential concepts of BODMAS, fractions, decimals, and indices.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-decimal-fraction-questions",
    gradient: "from-blue-500 via-cyan-400 to-teal-400",
    locked: false,
  },
  {
    id: 3,
    title: "LCM & HCF",
    subtitle: "Solve problems effectively using prime factorization and Euclidean algorithms.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-hcf-and-lcm-of-numbers-and-polynomials-questions",
    gradient: "from-green-400 via-emerald-500 to-lime-500",
    locked: false,
  },
  {
    id: 4,
    title: "Percentage",
    subtitle: "Calculate percentage changes and solve dynamic population-based problems.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-percentage-questions",
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    locked: false,
  },
  {
    id: 5,
    title: "Ratio & Proportion",
    subtitle: "Understand simple ratios, compound ratios, and direct/inverse variation.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-ratio-proportion-and-variation-questions",
    gradient: "from-amber-400 via-orange-500 to-red-500",
    locked: false,
  },
  {
    id: 6,
    title: "Profit & Loss",
    subtitle: "Evaluate cost, selling price, profit margins, and successive discounts.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-profit-and-loss-questions",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    locked: false,
  },
  {
    id: 7,
    title: "Simple & Compound Interest",
    subtitle: "Calculate SI, CI, and understand complex half-yearly interest rates.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-simple-and-compound-interest-questions",
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    locked: false,
  },
  {
    id: 8,
    title: "Time, Speed, Distance",
    subtitle: "Analyze foundational speed concepts, train problems, and boat/stream scenarios.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-speed-time-and-distance-questions",
    gradient: "from-fuchsia-500 via-pink-500 to-rose-400",
    locked: false,
  },
  {
    id: 9,
    title: "Time & Work",
    subtitle: "Master work efficiency equations, pipe & cisterns, and unitary methods.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-work-time-and-unitary-method-questions",
    gradient: "from-teal-400 via-emerald-500 to-green-600",
    locked: false,
  },
  {
    id: 10,
    title: "Height and Distance",
    subtitle: "Apply linear and quadratic equations to calculate real-world elevations.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-height-and-distances-questions",
    gradient: "from-yellow-400 via-amber-500 to-orange-500",
    locked: false,
  },
  {
    id: 11,
    title: "Lines & Angles",
    subtitle: "Explore various types of angles, parallel line intersections, and geometric rules.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-lines-and-angles-questions",
    gradient: "from-indigo-400 via-purple-500 to-pink-500",
    locked: false,
  },
  {
    id: 12,
    title: "Triangles",
    subtitle: "Learn advanced congruence rules, similarity proofs, and the Pythagoras Theorem.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-triangles-questions",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    locked: false,
  },
  {
    id: 13,
    title: "Circles",
    subtitle: "Understand geometric circle basics, chord length properties, and tangents.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-circle-questions",
    gradient: "from-rose-400 via-red-500 to-pink-600",
    locked: false,
  },
  {
    id: 14,
    title: "Area & Perimeter",
    subtitle: "Calculate 2D properties of composite figures, quadrilaterals, and circles.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-area-and-perimeter-questions",
    gradient: "from-lime-400 via-green-500 to-emerald-600",
    locked: false,
  },
  {
    id: 15,
    title: "Volume & Surface Area",
    subtitle: "Determine dimensions and capacities of 3D shapes like cubes, cylinders, and spheres.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-volume-and-surface-area-questions",
    gradient: "from-purple-500 via-fuchsia-600 to-pink-600",
    locked: false,
  },
  {
    id: 16,
    title: "Trigonometry",
    subtitle: "Master fundamental trigonometric ratios, standard angle values, and core identities.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-trigonometric-ratios-and-trigonometric-identities-questions",
    gradient: "from-orange-400 via-red-500 to-rose-600",
    locked: false,
  },
  {
    id: 17,
    title: "Statistics",
    subtitle: "Analyze complex data patterns using mean, median, mode, variance, and graphs.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-statistics-questions",
    gradient: "from-sky-500 via-indigo-500 to-violet-500",
    locked: false,
  },
  {
    id: 18,
    title: "Set Theory",
    subtitle: "Understand set operations, distance formulas, midpoints, and line slopes.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-set-theory-questions",
    gradient: "from-teal-500 via-cyan-600 to-blue-600",
    locked: false,
  },
  {
    id: 19,
    title: "Average",
    subtitle: "Calculate combined averages, arithmetic progressions, and geometric progressions.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-average-questions",
    gradient: "from-pink-400 via-purple-500 to-indigo-600",
    locked: false,
  },
  {
    id: 20,
    title: "Square, Root and Surds",
    subtitle: "Solve complex mixtures, alligation methods, and difficult mathematical roots.",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-math-square-roots-and-surds-questions",
    gradient: "from-yellow-500 via-orange-500 to-red-600",
    locked: false,
  },
];

export default function CDSMathPractice() {
  const [downloading, setDownloading] = useState(null);

  const handleDownload = (ch) => {
    if (ch.locked) return;
    setDownloading(ch.id);
    setTimeout(() => {
      window.open(ch.pdfUrl, "_blank", "noopener,noreferrer");
      setDownloading(null);
    }, 600);
  };

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden font-sans 
    bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-gray-200 
    transition-colors duration-500">
      
      {/* --- BACKGROUND TEXTURES (Adaptive) --- */}
      
      {/* Deep Immersive Core for Dark Mode */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-0 dark:opacity-100
        bg-[radial-gradient(circle_at_center,rgba(20,20,30,1)_0%,rgba(5,5,5,1)_100%)] transition-opacity duration-500" />

      {/* Highly visible technical grid adapting to light/dark */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-[0.15]
        bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)]
        dark:bg-[linear-gradient(to_right,#6b7280_1px,transparent_1px),linear-gradient(to_bottom,#6b7280_1px,transparent_1px)]
        bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]" 
      />

      {/* Ambient background glows adapting to light/dark */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full 
      bg-blue-300/30 dark:bg-indigo-600/10 blur-[120px] pointer-events-none transition-colors duration-500" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full 
      bg-rose-200/40 dark:bg-rose-600/10 blur-[120px] pointer-events-none transition-colors duration-500" />

      {/* Content Container */}
      <div className="relative z-10">
        
        {/* ── HEADER ── */}
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center pt-24 px-6 mb-20">
          
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full mb-8
            bg-white dark:bg-zinc-900/80 
            border border-slate-200 dark:border-zinc-700/50 
            backdrop-blur-md shadow-lg dark:shadow-2xl transition-colors duration-500"
          >
            <FaStar className="text-amber-500 dark:text-amber-400 text-sm" />
            <span className="text-slate-800 dark:text-white text-xs font-black tracking-[0.25em] uppercase">
              CDS Mathematics
            </span>
            <FaShieldAlt className="text-blue-600 dark:text-blue-500 text-sm" />
          </motion.div>

          {/* Title - Perfectly Horizontal Alignment */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-tight mb-6
            bg-gradient-to-r from-orange-600 via-rose-600 to-purple-600 
            dark:from-amber-300 dark:via-orange-500 dark:to-rose-500 
            bg-clip-text text-transparent sm:whitespace-nowrap
            drop-shadow-[0_0_30px_rgba(244,63,94,0.15)] dark:drop-shadow-[0_0_40px_rgba(245,158,11,0.2)]"
          >
            Practice Modules.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-600 dark:text-zinc-400 text-lg sm:text-xl font-medium max-w-2xl leading-relaxed"
          >
            Access highly curated, exam-focused PDFs tailored for your rigorous preparation. {CHAPTERS.length} modules available.
          </motion.p>
        </div>

        {/* ── CHAPTER CARDS (Adaptive Neon Outline Design) ── */}
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="popLayout">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {CHAPTERS.map((ch, index) => (
                <motion.div
                  key={ch.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
                  onClick={() => handleDownload(ch)}
                  className={`group relative h-full flex ${
                    ch.locked ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                >
                  {/* Thick Gradient Border Wrapper */}
                  <div className={`p-[3px] w-full rounded-[2rem] bg-gradient-to-br ${ch.gradient} 
                  shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-lg 
                  transition-all duration-500 hover:shadow-[0_0_2rem_-0.5rem] 
                  group-hover:-translate-y-2`}>
                    
                    {/* Inner Card (Adapts seamlessly from Light to Dark) */}
                    <div className="bg-white/95 dark:bg-[#0a0a0c] backdrop-blur-xl rounded-[calc(2rem-3px)] h-full p-7 flex flex-col relative overflow-hidden transition-colors duration-500">
                      
                      {/* Ambient Inner Glow based on the card's specific gradient */}
                      <div className={`absolute -right-16 -top-16 w-48 h-48 rounded-full bg-gradient-to-br ${ch.gradient} opacity-[0.08] dark:opacity-20 blur-[40px] transition-opacity duration-500 group-hover:opacity-[0.15] dark:group-hover:opacity-40`} />

                      {/* Header row: Mod number */}
                      <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="flex flex-col">
                          <span className={`text-[10px] font-black uppercase tracking-widest bg-gradient-to-r ${ch.gradient} bg-clip-text text-transparent mb-1`}>
                            Module {String(ch.id).padStart(2, "0")}
                          </span>
                          {ch.locked && (
                            <span className="inline-flex items-center gap-1.5 text-[9px] font-black px-2 py-0.5 rounded-md 
                            bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400 
                            uppercase tracking-wider w-fit mt-1 border border-slate-200/50 dark:border-transparent">
                              <FaLock className="text-[8px]" /> Locked
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <div className="mb-8 relative z-10 flex-grow">
                        <h3 className="text-slate-900 dark:text-white font-black text-2xl leading-tight mb-3 tracking-tight group-hover:underline decoration-2 underline-offset-4 decoration-slate-300 dark:decoration-zinc-700 transition-all">
                          {ch.title}
                        </h3>
                        <p className="text-slate-600 dark:text-zinc-400 text-sm font-medium leading-relaxed">
                          {ch.subtitle}
                        </p>
                      </div>

                      {/* Action Area (Now a visual div instead of a button to prevent nesting interactives) */}
                      <div className="mt-auto relative z-10">
                        <div
                          className={`w-full py-4 rounded-xl font-black text-sm tracking-widest uppercase
                          flex items-center justify-center gap-3 overflow-hidden relative
                          transition-all duration-300
                          ${
                            ch.locked
                              ? "bg-slate-100 text-slate-400 border border-slate-200 dark:bg-zinc-900 dark:text-zinc-600 dark:border-zinc-800"
                              : "bg-slate-900 text-white group-hover:bg-slate-800 dark:bg-white dark:text-black dark:group-hover:bg-zinc-200 shadow-xl border-none"
                          }`}
                        >
                          {ch.locked ? (
                            <>
                              <FaLock className="text-xs" /> Unavailable
                            </>
                          ) : downloading === ch.id ? (
                            <>
                              <span className="inline-block animate-spin text-base">↻</span> Loading
                            </>
                          ) : (
                            <>
                             OPEN <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}