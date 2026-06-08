import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGlobe,
  FaStar,
  FaLock,
  FaArrowRight
} from "react-icons/fa";

/* ============================================================
   DEVELOPER: Edit chapters and PDF links here
   pdfUrl  → Replace with your actual hosted PDF link
   locked  → Set true to show "Coming Soon" badge
   gradient → Tailwind gradient for card colour top
   ============================================================ */
const CHAPTERS = [
  {
    id: 1,
    title: "History -1",
    subtitle: "Indus Valley, Vedic Age, Maurya, Gupta",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-history-questions-part-1",
    gradient: "from-yellow-500 via-orange-500 to-red-500",
    locked: false,
  },
  {
    id: 2,
    title: "History -2",
    subtitle: "Delhi Sultanate, Mughals, Marathas, Vijayanagara",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-history-questions-part-2",
    gradient: "from-orange-500 via-red-500 to-rose-600",
    locked: false,
  },
  {
    id: 3,
    title: "Geography -1",
    subtitle: "British Rule, Freedom Struggle, Independence",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-geography-questions-part-1",
    gradient: "from-red-500 via-rose-500 to-pink-600",
    locked: false,
  },
  {
    id: 4,
    title: "Geography -2",
    subtitle: "Mountains, Rivers, Climate, Soils, Vegetation",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-geography-questions-part-2",
    gradient: "from-amber-400 via-orange-500 to-red-500",
    locked: false,
  },
  {
    id: 5,
    title: "Geography -3",
    subtitle: "Continents, Oceans, Countries, Natural Features",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-geography-questions-part-3",
    gradient: "from-yellow-400 via-amber-500 to-orange-600",
    locked: false,
  },
  {
    id: 6,
    title: "Polity -1",
    subtitle: "Constitution, Parliament, Judiciary, Elections",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-polity-questions-part-1",
    gradient: "from-orange-400 via-orange-600 to-red-600",
    locked: false,
  },
  {
    id: 7,
    title: "Polity -2",
    subtitle: "Governance, Administration, Public Policy",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-polity-questions-part-2",
    gradient: "from-red-400 via-orange-500 to-yellow-500",
    locked: false,
  },
  {
    id: 8,
    title: "Polity -3",
    subtitle: "Motion, Force, Light, Sound, Electricity",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-polity-questions-part-3",
    gradient: "from-yellow-500 via-red-500 to-rose-500",
    locked: false,
  },
  {
    id: 9,
    title: "Economy -1",
    subtitle: "Basic Concepts, Sectors, Budget, Taxation",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-economy-questions-part-1",
    gradient: "from-orange-500 via-amber-600 to-yellow-600",
    locked: false,
  },
  {
    id: 10,
    title: "Economy -2",
    subtitle: "Market Structures, Economic Policies, Financial Markets",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-economy-questions-part-2",
    gradient: "from-red-500 via-orange-500 to-amber-500",
    locked: false,
  },
  {
    id: 11,
    title: "Physics",
    subtitle: "Physics Questions",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-science-physics-questions-part-1",
    gradient: "from-amber-500 via-yellow-500 to-orange-400",
    locked: false,
  },
  {
    id: 12,
    title: "Chemistry -1",
    subtitle: "Elements, Compounds, Acids, Bases, Metals",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-science-chemistry-questions-part-1",
    gradient: "from-yellow-600 via-orange-600 to-red-600",
    locked: false,
  },
  {
    id: 13,
    title: "Chemistry -2",
    subtitle: "Ecosystems, Biodiversity, Climate, Conservation",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-science-chemistry-questions-part-2",
    gradient: "from-orange-500 via-red-500 to-rose-500",
    locked: false,
  },
  {
    id: 14,
    title: "Biology -1",
    subtitle: "Cell Structure, Genetics, Evolution, Human Body",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-science-biology-questions-part-1",
    gradient: "from-red-500 via-amber-500 to-yellow-500",
    locked: false,
  },
  {
    id: 15,
    title: "Biology -2",
    subtitle: "Human Body, Diseases, Health, Nutrition",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-science-biology-questions-part-2",
    gradient: "from-amber-600 via-orange-600 to-red-700",
    locked: false,
  },
  {
    id: 16,
    title: "General Knowledge -1",
    subtitle: "Olympics, World Cup, Indian Sports, Records",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-general-knowledge-questions-1",
    gradient: "from-yellow-500 via-orange-500 to-amber-600",
    locked: false,
  },
  {
    id: 17,
    title: "General Knowledge -2",
    subtitle: "Leaders, Scientists, Artists, Nobel Laureates",
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-gs-general-knowledge-questions-2",
    gradient: "from-orange-400 via-red-500 to-rose-600",
    locked: false,
  },
];

export default function CDSGKPractice() {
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
      
      <div className="absolute inset-0 z-0 pointer-events-none opacity-0 dark:opacity-100
        bg-[radial-gradient(circle_at_center,rgba(30,20,10,1)_0%,rgba(5,5,5,1)_100%)] transition-opacity duration-500" />

      <div className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-[0.15]
        bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)]
        dark:bg-[linear-gradient(to_right,#6b7280_1px,transparent_1px),linear-gradient(to_bottom,#6b7280_1px,transparent_1px)]
        bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]" 
      />

      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full 
      bg-yellow-300/30 dark:bg-yellow-600/10 blur-[120px] pointer-events-none transition-colors duration-500" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full 
      bg-red-200/40 dark:bg-red-600/10 blur-[120px] pointer-events-none transition-colors duration-500" />

      {/* Content Container */}
      <div className="relative z-10">
        
        {/* ── HEADER ── */}
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center pt-24 px-6 mb-20">
          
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
              CDS General Knowledge
            </span>
            <FaGlobe className="text-orange-600 dark:text-orange-500 text-sm" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-tight mb-6
            bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 
            dark:from-yellow-400 dark:via-orange-500 dark:to-red-500 
            bg-clip-text text-transparent sm:whitespace-nowrap
            drop-shadow-[0_0_30px_rgba(249,115,22,0.15)] dark:drop-shadow-[0_0_40px_rgba(249,115,22,0.2)]"
          >
            Practice Modules.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-600 dark:text-zinc-400 text-lg sm:text-xl font-medium max-w-2xl leading-relaxed"
          >
            Access highly curated, exam-focused PDFs tailored for your rigorous preparation. {CHAPTERS.length} modules available.
          </motion.p>
        </div>

        {/* ── CHAPTER CARDS ── */}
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
                  <div className={`p-[3px] w-full rounded-[2rem] bg-gradient-to-br ${ch.gradient} 
                  shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-lg 
                  transition-all duration-500 hover:shadow-[0_0_2rem_-0.5rem] 
                  group-hover:-translate-y-2`}>
                    
                    <div className="bg-white/95 dark:bg-[#0a0a0c] backdrop-blur-xl rounded-[calc(2rem-3px)] h-full p-7 flex flex-col relative overflow-hidden transition-colors duration-500">
                      
                      <div className={`absolute -right-16 -top-16 w-48 h-48 rounded-full bg-gradient-to-br ${ch.gradient} opacity-[0.08] dark:opacity-20 blur-[40px] transition-opacity duration-500 group-hover:opacity-[0.15] dark:group-hover:opacity-40`} />

                      {/* Header row: Mod number */}
                      <div className="flex justify-between items-start mb-8 relative z-10">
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
                      <div className="mb-6 relative z-10 flex-grow">
                        <h3 className="text-slate-900 dark:text-white font-black text-2xl leading-tight mb-2 tracking-tight">
                          {ch.title}
                        </h3>
                        <p className="text-slate-500 dark:text-zinc-400 text-sm font-medium leading-snug">
                          {ch.subtitle}
                        </p>
                      </div>

                      {/* Title Topic Chip */}
                      <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                        <span
                          className="text-[10px] font-bold px-3 py-1.5 rounded-lg
                          bg-slate-100 dark:bg-zinc-900 
                          border border-slate-200/60 dark:border-zinc-800 
                          text-slate-600 dark:text-zinc-300 transition-colors uppercase tracking-wider"
                        >
                          {ch.title.split('-')[0].trim()} Section
                        </span>
                      </div>

                      {/* Action Button (Changed to div to let outer click handler work) */}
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
                              OPEN <FaArrowRight className="text-xs" />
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