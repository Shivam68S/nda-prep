import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaDownload,
  FaShieldAlt,
  FaStar,
  FaLock,
  FaArrowRight
} from "react-icons/fa";

/* ============================================================
   DEVELOPER: Edit chapters and PDF links here
   pdfUrl  → Replace with your actual hosted PDF link
   locked  → Set true to show "Coming Soon" instead of download
   topics  → 3 sub-topic chips shown on each card
   gradient → Tailwind gradient classes for the card colour top
   ============================================================ */
const CHAPTERS = [
  {
    id: 1,
    title: "Spotting Errors -1",
    subtitle: "Subject-Verb, Tense, Preposition Errors",
    topics: ["Subject-Verb Agreement", "Tense Errors", "Preposition Errors"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-spotting-the-errors-part-1-Questions",
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    locked: false,
  },
  {
    id: 2,
    title: "Spotting Errors -2",
    subtitle: "Subject-Verb, Tense, Preposition Errors",
    topics: ["Subject-Verb Agreement", "Tense Errors", "Preposition Errors"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-spotting-the-errors-part-2-Questions",
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    locked: false,
  },
  {
    id: 3,
    title: "Spotting Errors -3",
    subtitle: "Subject-Verb, Tense, Preposition Errors",
    topics: ["Subject-Verb Agreement", "Tense Errors", "Preposition Errors"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-spotting-the-errors-part-3-Questions",
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    locked: false,
  },
  {
    id: 4,
    title: "Sentence Improvement -1",
    subtitle: "Choose the best version of the sentence",
    topics: ["Grammar Correction", "Better Phrasing", "Structural Fix"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-sentence-improvement-part-1-Questions",
    gradient: "from-indigo-500 via-blue-500 to-cyan-500",
    locked: false,
  },
  {
    id: 5,
    title: "Sentence Improvement -2",
    subtitle: "Choose the best version of the sentence",
    topics: ["Grammar Correction", "Better Phrasing", "Structural Fix"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-sentence-improvement-part-2-Questions",
    gradient: "from-indigo-500 via-blue-500 to-cyan-500",
    locked: false,
  },
  {
    id: 6,
    title: "Synonyms",
    subtitle: "Words with similar meanings",
    topics: ["Commonly Asked", "Advanced Vocabulary", "Context-Based"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-synonyms-Questions",
    gradient: "from-orange-400 via-orange-500 to-red-500",
    locked: false,
  },
  {
    id: 7,
    title: "Antonyms",
    subtitle: "Words with opposite meanings",
    topics: ["Common Antonyms", "Formal Words", "Advanced Level"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-antonyms-Questions",
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
    locked: false,
  },
  {
    id: 8,
    title: "Ordering Of Words -1",
    subtitle: "Rearrange words to form correct sentences",
    topics: ["Sentence Formation", "Word Order Rules", "Complex Structures"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-ordering-of-words-in-a-sentence-part-1-Questions",
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    locked: false,
  },
  {
    id: 9,
    title: "Ordering of Words -2",
    subtitle: "Rearrange words to form correct sentences",
    topics: ["Sentence Formation", "Word Order Rules", "Complex Structures"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-ordering-of-words-in-a-sentence-part-2-Questions",
    gradient: "from-yellow-400 via-orange-500 to-red-500",
    locked: false,
  },
  {
    id: 10,
    title: "Idioms & Phrases",
    subtitle: "Meaning and usage of common idioms",
    topics: ["Common Idioms", "Idiomatic Phrases", "Usage in Context"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-idioms-and-phrases-Questions",
    gradient: "from-pink-500 via-rose-500 to-red-600",
    locked: false,
  },
  {
    id: 11,
    title: "Ordering of Sentences -1",
    subtitle: "Rearrange sentences to form a logical paragraph",
    topics: ["Logical Sequence", "Coherence", "Cohesion"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-ordering-of-sentences-part-1-Questions",
    gradient: "from-violet-500 via-purple-500 to-indigo-600",
    locked: false,
  },
  {
    id: 12,
    title: "Ordering of Sentences -2",
    subtitle: "Rearrange sentences to form a logical paragraph",
    topics: ["Logical Sequence", "Coherence", "Cohesion"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-ordering-of-sentences-part-2-Questions",
    gradient: "from-teal-400 via-emerald-500 to-green-600",
    locked: false,
  },
  {
    id: 13,
    title: "Close Test -1",
    subtitle: "Fill in the blanks with appropriate words",
    topics: ["Fill in the Blanks", "Question Narration", "Tense Narration"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-cloze-test-part-1-Questions",
    gradient: "from-blue-600 via-indigo-600 to-purple-600",
    locked: false,
  },
  {
    id: 14,
    title: "Close Test -2",
    subtitle: "All 12 tenses with practice exercises",
    topics: ["Fill in the Blanks", "Question Narration", "Tense Narration"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-cloze-test-part-2-Questions",
    gradient: "from-fuchsia-500 via-pink-500 to-rose-500",
    locked: false,
  },
  {
    id: 15,
    title: "Sentence Completion",
    subtitle: "Complete sentences with correct words/phrases",
    topics: ["Grammar Based", "Vocabulary Based", "Context Based"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-sentence-completion-Questions",
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    locked: false,
  },
  {
    id: 16,
    title: "Sentence Improvement -1",
    subtitle: "Correct the underlined part of sentences",
    topics: ["Grammar Correction", "Better Phrasing", "Structural Fix"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-sentence-improvement-part-1-Questions",
    gradient: "from-cyan-400 via-sky-500 to-blue-600",
    locked: false,
  },
  {
    id: 17,
    title: "Sentence Improvement -2",
    subtitle: "Correct the underlined part of sentences",
    topics: ["Grammar Correction", "Better Phrasing", "Structural Fix"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-sentence-improvement-part-2-Questions",
    gradient: "from-green-500 via-emerald-500 to-teal-600",
    locked: false,
  },
  {
    id: 18,
    title: "Reading Comprehension -1",
    subtitle: "Passages with inference & vocabulary",
    topics: ["Main Idea", "Inference Questions", "Vocabulary in Context"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-reading-comprehension-part-1-Questions",
    gradient: "from-red-500 via-rose-500 to-pink-600",
    locked: false,
  },
  {
    id: 19,
    title: "Reading Comprehension -2",
    subtitle: "Passages with inference & vocabulary",
    topics: ["Main Idea", "Inference Questions", "Vocabulary in Context"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-reading-comprehension-part-2-Questions",
    gradient: "from-indigo-500 via-violet-500 to-purple-600",
    locked: false,
  },
  {
    id: 20,
    title: "Reading Comprehension -3",
    subtitle: "Passages with inference & vocabulary",
    topics: ["Main Idea", "Inference Questions", "Vocabulary in Context"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-reading-comprehension-part-3-Questions",
    gradient: "from-amber-400 via-orange-500 to-red-500",
    locked: false,
  },
  {
    id: 21,
    title: "Miscellaneous Practice",
    subtitle: "Full-length mixed grammar & vocabulary",
    topics: ["Grammar Mix", "Vocabulary Mix", "Previous Year Style"],
    pdfUrl: "https://www.examsnet.com/test/upsc-cds-english-miscellaneous-Questions",
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    locked: false,
  },
];

export default function CDSEnglishPractice() {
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
      bg-purple-300/30 dark:bg-purple-600/10 blur-[120px] pointer-events-none transition-colors duration-500" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full 
      bg-pink-200/40 dark:bg-pink-600/10 blur-[120px] pointer-events-none transition-colors duration-500" />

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
              CDS English
            </span>
            <FaShieldAlt className="text-purple-600 dark:text-purple-500 text-sm" />
          </motion.div>

          {/* Title - Perfectly Horizontal Alignment */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-tight mb-6
            bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 
            dark:from-purple-400 dark:via-pink-500 dark:to-rose-400 
            bg-clip-text text-transparent sm:whitespace-nowrap
            drop-shadow-[0_0_30px_rgba(219,39,119,0.15)] dark:drop-shadow-[0_0_40px_rgba(236,72,153,0.2)]"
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
                  className={`group relative h-full flex ${ch.locked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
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

                      {/* Topics Chips */}
                      <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                        {ch.topics.slice(0, 3).map((t, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-bold px-3 py-1.5 rounded-lg
                            bg-slate-100 dark:bg-zinc-900 
                            border border-slate-200/60 dark:border-zinc-800 
                            text-slate-600 dark:text-zinc-300 transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Button */}
                      <div className="mt-auto relative z-10">
                        <button
                          disabled={ch.locked}
                          className={`w-full py-4 rounded-xl font-black text-sm tracking-widest uppercase
                          flex items-center justify-center gap-3 overflow-hidden relative
                          transition-all duration-300 pointer-events-none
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
                        </button>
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