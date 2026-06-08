import React, { useRef, useState } from "react";
import Layout from "../components/Layout";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  FaFilePdf, FaExternalLinkAlt, FaCalculator,
  FaAtom, FaFlask, FaLeaf, FaLanguage, FaLandmark, FaGlobe,
  FaBalanceScale, FaChartLine, FaPencilRuler, FaChartBar, FaStickyNote,
  FaBolt, FaScroll,
} from "react-icons/fa";

// ─── Theme Config ─────────────────────────────────────────────────────────────
const pdfThemes = [
  { color: "#6366f1", shadowColor: "99,102,241", icon: FaScroll, label: "General", gradient: "from-indigo-500 to-blue-600" },
  { color: "#a855f7", shadowColor: "168,85,247", icon: FaCalculator, label: "Maths", gradient: "from-purple-500 to-violet-600" },
  { color: "#ec4899", shadowColor: "236,72,153", icon: FaAtom, label: "Physics", gradient: "from-pink-500 to-rose-600" },
  { color: "#10b981", shadowColor: "16,185,129", icon: FaFlask, label: "Chemistry", gradient: "from-emerald-500 to-teal-600" },
  { color: "#84cc16", shadowColor: "132,204,22", icon: FaLeaf, label: "Biology", gradient: "from-lime-500 to-green-600" },
  { color: "#0ea5e9", shadowColor: "14,165,233", icon: FaLanguage, label: "English", gradient: "from-sky-500 to-blue-600" },
  { color: "#0ea5e9", shadowColor: "14,165,233", icon: FaLanguage, label: "English", gradient: "from-sky-400 to-indigo-600" },
  { color: "#f59e0b", shadowColor: "245,158,11", icon: FaLandmark, label: "History", gradient: "from-amber-500 to-orange-600" },
  { color: "#14b8a6", shadowColor: "20,184,166", icon: FaGlobe, label: "Geography", gradient: "from-teal-500 to-cyan-600" },
  { color: "#ef4444", shadowColor: "239,68,68", icon: FaBalanceScale, label: "Polity", gradient: "from-red-500 to-rose-600" },
  { color: "#d946ef", shadowColor: "217,70,239", icon: FaChartLine, label: "Economics", gradient: "from-fuchsia-500 to-pink-600" },
  { color: "#f97316", shadowColor: "249,115,22", icon: FaPencilRuler, label: "Maths", gradient: "from-orange-500 to-amber-600" },
  { color: "#06b6d4", shadowColor: "6,182,212", icon: FaChartBar, label: "Maths", gradient: "from-cyan-500 to-teal-600" },
  { color: "#8b5cf6", shadowColor: "139,92,246", icon: FaStickyNote, label: "Maths", gradient: "from-violet-500 to-purple-600" },
  { color: "#eab308", shadowColor: "234,179,8", icon: FaBolt, label: "Maths", gradient: "from-yellow-500 to-orange-500" },
];

// ─── Premium 3D Tilt Card ─────────────────────────────────────────────────────
function PremiumCard({ pdf, index, selectedIndex, onSelect }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const isSelected = typeof selectedIndex === "number" && selectedIndex === index;
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 250, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 250, damping: 25 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["14deg", "-14deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-14deg", "14deg"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { 
    x.set(0); 
    y.set(0); 
    setHovered(false); 
    setIsActive(false); 
  };
  const handleMouseEnter = () => setHovered(true);

  const Icon = pdf.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group h-full w-full"
    >
      {/* ── Outer ambient glow ── */}
      <motion.div
        animate={{ opacity: hovered ? 0.35 : 0.08 }}
        transition={{ duration: 0.4 }}
        className="absolute -inset-3 rounded-[34px] blur-2xl pointer-events-none"
        style={{ backgroundColor: pdf.color }}
      />

      {/* ── Animated border ring ── */}
      <motion.div
        animate={{
          boxShadow: hovered
            ? `0 0 0 2px ${pdf.color}, 0 0 28px 4px rgba(${pdf.shadowColor},0.55)`
            : `0 0 0 1.5px rgba(${pdf.shadowColor},0.25), 0 0 0px 0px rgba(${pdf.shadowColor},0)`,
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute inset-0 rounded-[24px] pointer-events-none z-20"
      />

      <a
        href={pdf.link}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onSelect && onSelect(index)}
        onMouseDown={() => setIsActive(true)}
        onMouseUp={() => setIsActive(false)}
        onTouchStart={() => setIsActive(true)}
        onTouchEnd={() => setIsActive(false)}
        className="relative flex h-full w-full flex-col items-center justify-between gap-6 overflow-hidden rounded-[24px] p-6 sm:p-8 backdrop-blur-md bg-white/60 dark:bg-slate-900/50 transition-colors duration-500"
      >
        {/* ── Radial gradient wash on hover ── */}
        <motion.div
          animate={{ opacity: hovered ? 0.12 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 40%, ${pdf.color}, transparent 70%)` }}
        />

        {/* ── Top accent bar ── */}
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0.3, opacity: hovered ? 1 : 0.4 }}
          transition={{ duration: 0.4 }}
          className={`absolute top-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r ${pdf.gradient}`}
        />

        {/* ── Subject badge ── */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border transition-colors duration-200"
            style={{
              color: (isSelected || isActive) ? "#000000" : pdf.color,
              borderColor: isSelected ? `rgba(0,0,0,0.08)` : `rgba(${pdf.shadowColor}, 0.35)`,
              backgroundColor: isSelected ? `rgba(255,255,255,0.95)` : `rgba(${pdf.shadowColor}, 0.1)`,
            }}
          >
            {pdf.label}
          </span>
        </div>

        {/* ── Icon ── */}
        <div className="relative z-10 mt-6" style={{ transform: "translateZ(50px)" }}>
          <motion.div
            animate={{ scale: hovered ? 1.12 : 1, rotate: hovered ? 4 : 0 }}
            transition={{ duration: 0.35 }}
            className={`relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${pdf.gradient} text-2xl sm:text-3xl text-white shadow-2xl`}
            style={{
              boxShadow: hovered
                ? `0 12px 40px rgba(${pdf.shadowColor}, 0.55)`
                : `0 6px 20px rgba(${pdf.shadowColor}, 0.25)`,
            }}
          >
            <Icon />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/25 to-transparent" />
          </motion.div>
        </div>

        {/* ── Text ── */}
        <div className="relative z-10 flex-1 flex items-center text-center px-2" style={{ transform: "translateZ(30px)" }}>
          <h3 className="text-lg sm:text-xl font-bold leading-tight text-slate-800 dark:text-white transition-colors duration-300">
            {pdf.name}
          </h3>
        </div>

        {/* ── CTA Button ── */}
        <div className="relative z-10 mt-auto" style={{ transform: "translateZ(40px)" }}>
          <motion.div
            animate={hovered ? {
              boxShadow: `0 0 20px 4px rgba(${pdf.shadowColor}, 0.6), 0 0 60px 8px rgba(${pdf.shadowColor}, 0.25)`,
              scale: 1.06,
            } : {
              boxShadow: `0 2px 10px rgba(${pdf.shadowColor}, 0.15)`,
              scale: 1,
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-black text-white bg-gradient-to-r ${pdf.gradient}`}
          >
            <FaFilePdf className="text-sm" />
            <span>View Library</span>
            <motion.span
              animate={{ x: hovered ? 3 : 0, y: hovered ? -2 : 0 }}
              transition={{ duration: 0.25 }}
            >
              <FaExternalLinkAlt className="text-[10px] opacity-80" />
            </motion.span>
          </motion.div>
        </div>

        {/* ── Bottom shimmer sweep ── */}
        <motion.div
          animate={{ width: hovered ? "100%" : "0%" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute bottom-0 left-0 h-full min-h-[2px] origin-left"
          style={{ background: `linear-gradient(to right, transparent, ${pdf.color}, transparent)` }}
        />
      </a>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ReferenceBooks() {
  const books = [
    { name: "Pathfinder for NDA & NA Mathematics", link: "https://drive.google.com/file/d/1yoa1tgkhKPG1ycecDqg4hcqTAVog9t5n/view?usp=drive_link" },
    { name: "DISHA Mathematics 16 Year PYQs", link: "https://drive.google.com/file/d/1aBKk3HPWbzfygXY7ndGGktsAXKf9t25c/view?usp=drive_link" },
    { name: "PW Shaurya Mathematics", link: "https://drive.google.com/file/d/1xfy2oJ7cpxylhX_wopYtBArWIh5npfd5/view?usp=drive_link" },
    { name: "PW Shaurya English", link: "https://drive.google.com/file/d/1NJr8GcFEP-7MGUo63qwKYkDhEqQXUBh7/view?usp=drive_link" },
    { name: "PW Shaurya English — Part 2", link: "https://drive.google.com/file/d/1M9IWUeqok7-SjTH4u_o5eNQhgk5xqL-_/view?usp=drive_link" },
    { name: "PW Shaurya Physics", link: "https://drive.google.com/file/d/1tQgcxA1bwQ1eiQy1FCh3RR-jTljbMouc/view?usp=drive_link" },
    { name: "PW Shaurya Chemistry", link: "https://drive.google.com/file/d/1w2ekPPC3EMnNyyKZ1ySkpM1GsPFrbNu2/view?usp=drive_link" },
    { name: "PW Shaurya Biology", link: "https://drive.google.com/file/d/1wchKqG8-8g5VtxDyNAMaVoSvMUcPv3tb/view?usp=drive_link" },
    { name: "PW Shaurya History", link: "https://drive.google.com/file/d/1KnqzbjJQjMEH3lI6OmuByyFMMp93pOgG/view?usp=drive_link" },
    { name: "PW Shaurya Geography", link: "https://drive.google.com/file/d/1f_64aKNwDLsJmatOROub6hqUL5To0bGh/view?usp=drive_link" },
    { name: "PW Shaurya Polity", link: "https://drive.google.com/file/d/1MHqH2VlH2h8puD2UoiySOHT8xwYTjC84/view?usp=drive_link" },
    { name: "PW Shaurya Economics", link: "https://drive.google.com/file/d/1BfMoj6M7E3ZiNv1GipH0rCkTqUmQ3kFu/view?usp=drive_link" },
    { name: "Maths by SSB Crack", link: "https://drive.google.com/file/d/1zm6ySM0Kab7v5jT9XF_sCmScKWaVcSfm/view?usp=drive_link" },
    { name: "Important Notes — Arpit Choudhary", link: "https://drive.google.com/file/d/1chFKDMpvUHIjkjMymBEIP6wv6IfT6oZ1/view?usp=drive_link" },
    { name: "101 Shortcuts in Mathematics", link: "https://drive.google.com/file/d/1QHyRLG7LBW7zOphxF9-cOUM5JpWHrwhk/view?usp=drive_link" },
  ].map((b, i) => ({ ...b, ...pdfThemes[i % pdfThemes.length] }));

  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <Layout>
      <div className="relative min-h-screen w-full overflow-hidden bg-[#fafafa] dark:bg-[#030712] transition-colors duration-700">

        {/* ── Background Mesh ── */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] h-full min-h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] h-full min-h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
          <div className="absolute top-[20%] right-[10%] h-full min-h-[400px] w-[400px] rounded-full bg-rose-500/5 blur-[100px]" />
        </div>

        {/* ── Dot Grid ── */}
        <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.07]"
          style={{ backgroundImage: "radial-gradient(#4f46e5 0.5px, transparent 0.5px)", backgroundSize: "24px 24px" }} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-16">

          {/* ── Header ── */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-12 md:mb-16 text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
              </span>
              Academic Archives
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white lg:leading-[1.1]">
              NDA Book
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent pb-2"> Library</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-medium text-slate-500 dark:text-slate-400 px-4">
              A curated digital vault of high-fidelity study materials tailored for elite defense examination preparation.
            </p>
          </motion.header>

          {/* ── Section Title ── */}
          <div className="mb-8 md:mb-12 flex items-center gap-4 md:gap-6">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-800 dark:text-white break-words">Core Subjects</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
          </div>

          {/* ── Cards Grid (Responsive Layout) ── */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {books.map((pdf, i) => (
              <PremiumCard key={i} pdf={pdf} index={i} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
            ))}
          </div>

          {/* ── Footer ── */}
          <footer className="mt-16 md:mt-24 text-center">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />
            <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.5em] text-slate-400">
              © 2026 Military Prep Hub · Excellence in Defense
            </p>
          </footer>
        </div>
      </div>

      <style jsx global>{`
        body { cursor: auto; }
        ::selection { background: rgba(99,102,241,0.3); color: #6366f1; }
      `}</style>
    </Layout>
  );
}