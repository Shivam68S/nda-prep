import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

// ─── Enhanced Theme Config ───────────────────────────────────────────────────
const ssbSections = [
  { name: "SSB BRIEFING", icon: "🦁", path: "/ssb-briefing", color: "#6366f1", gradient: "from-indigo-500 via-indigo-600 to-blue-600" },
  { name: "OIR", icon: "🧠", path: "/ssb/oir", color: "#a855f7", gradient: "from-purple-500 via-purple-600 to-violet-600" },
  { name: "PPDT", icon: "🗣️", path: "/ssb/ppdt", color: "#3b82f6", gradient: "from-blue-500 via-blue-600 to-indigo-600" },
  { name: "TAT", icon: "🖼️", path: "/ssb/tat", color: "#10b981", gradient: "from-emerald-400 via-emerald-500 to-teal-500" },
  { name: "WAT", icon: "✍️", path: "/ssb/wat", color: "#f43f5e", gradient: "from-rose-500 via-red-500 to-pink-500" },
  { name: "SRT", icon: "⚡", path: "/ssb/srt", color: "#f59e0b", gradient: "from-yellow-400 via-orange-500 to-red-500" },
  { name: "SD", icon: "📄", path: "/ssb/sd", color: "#0ea5e9", gradient: "from-cyan-400 via-blue-500 to-indigo-500" },
  { name: "INTERVIEW", icon: "🧑🏻‍🎓", path: "/ssb/interview", color: "#ec4899", gradient: "from-pink-500 via-purple-500 to-red-500" },
  { name: "GTO", icon: "🏃", path: "/ssb/gto", color: "#22c55e", gradient: "from-green-400 via-emerald-500 to-teal-500" },
];

// ─── Premium Square Card Component ───────────────────────────────────────────
function PremiumSSBCard({ section, index, navigate }) {
  const cardRef = useRef(null);
  
  // 3D Tilt Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0); y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => navigate(section.path)}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group aspect-square w-full cursor-pointer"
    >
      {/* 1. HIGHLIGHTED BOUNDARY: Animated Neon Border */}
      <div 
        className="absolute -inset-[2px] rounded-[30px] opacity-20 group-hover:opacity-100 transition-all duration-500 blur-[1px] z-0"
        style={{ 
            background: `linear-gradient(135deg, ${section.color}, transparent 50%, ${section.color})`,
            boxShadow: `0 0 20px ${section.color}33` // Subtle constant glow
        }}
      />
      
      {/* Intense Glow on Hover */}
      <div 
        className="absolute -inset-[3px] rounded-[30px] opacity-0 group-hover:opacity-40 transition-all duration-700 blur-lg z-0"
        style={{ backgroundColor: section.color }}
      />

      {/* Main Card Content */}
      <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-transparent bg-white/90 dark:bg-slate-900/80 backdrop-blur-2xl flex flex-col items-center justify-between p-8 z-10 transition-colors duration-500 group-hover:bg-white/95 dark:group-hover:bg-slate-900/95">
        
        {/* Thematic Icon Vessel */}
        <div className="relative" style={{ transform: "translateZ(50px)" }}>
            <div className="text-6xl mb-2 drop-shadow-2xl filter group-hover:scale-110 transition-transform duration-500">
                {section.icon}
            </div>
            {/* Soft glow behind icon */}
            <div className="absolute inset-0 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity" style={{backgroundColor: section.color}} />
        </div>

        {/* Title Section */}
        <div className="text-center" style={{ transform: "translateZ(30px)" }}>
          <h2 className="text-2xl font-black tracking-tight text-slate-800 dark:text-white">
            {section.name}
          </h2>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mt-1">
            Officer Protocol
          </p>
        </div>

        {/* 2. HIGHLIGHTED EXPLORE BUTTON: Synced Theme Glow */}
        <div className="relative w-full" style={{ transform: "translateZ(60px)" }}>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative flex items-center justify-center gap-2 rounded-2xl py-4 text-sm font-black uppercase tracking-widest text-white shadow-2xl transition-all duration-300 bg-gradient-to-r ${section.gradient}`}
            style={{
                // Highlighting the button with an outer glow synced to theme
                boxShadow: `0 10px 30px -5px ${section.color}88`
            }}
          >
            Explore →
            
            {/* The "Power Glow" - becomes intense on card hover */}
            <div 
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl -z-10"
              style={{ 
                background: section.color,
                boxShadow: `0 0 40px 10px ${section.color}66` 
              }}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
function SSBGuide() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 dark:bg-[#020617] transition-colors duration-700 py-24 px-6">
        
        {/* Background Mesh Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[800px] h-[800px] bg-indigo-500/5 blur-[120px] rounded-full -top-96 -left-96" />
          <div className="absolute w-[800px] h-[800px] bg-rose-500/5 blur-[120px] rounded-full -bottom-96 -right-96" />
        </div>

        {/* Header Section */}
        <div className="relative z-10 text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600 dark:text-indigo-400 backdrop-blur-xl"
          >
            Tactical Preparation
          </motion.span>
          
          <h1 className="mt-8 text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white leading-[0.85]">
            SSB <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Interview</span> Guide
          </h1>
          
          <p className="mt-8 text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            A comprehensive psychological and tactical roadmap for 
            aspiring officers of the Indian Armed Forces.
          </p>
        </div>

        {/* Square Cards Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 relative z-10">
          {ssbSections.map((section, index) => (
            <PremiumSSBCard 
              key={index} 
              section={section} 
              index={index} 
              navigate={navigate} 
            />
          ))}
        </div>

        {/* Bottom Call to Action */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-32 relative z-10"
        >
          <div className="inline-block px-12 py-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[40px] shadow-2xl">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Train Yourself Like an Officer Candidate 💂‍♂️
            </h3>
            <div className="mt-4 flex justify-center gap-1">
                {[1,2,3,4,5].map(i => <div key={i} className="h-1.5 w-8 rounded-full bg-indigo-500/20" />)}
            </div>
            <p className="text-slate-500 dark:text-slate-400 mt-6 font-medium max-w-md mx-auto">
              ● Effective intelligence
              ● Sense of Responsibility
              ● Organising Ability
              ● Self-confidence
              ● Liveliness
              ● Power of Expression
              ● Social Adaptability
              ● Courage
              ● Speed of Decision
              ● Cooperation
              ● Initiative
              ● Reasoning Ability
              ● Ability to Influence the Group
              ● Determination
              ● Stamina
            </p>
          </div>
        </motion.div>

        <footer className="mt-20 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[1em] text-slate-400">
                NDA & CDS Academy • 2026
            </p>
        </footer>

      </div>
    </Layout>
  );
}

export default SSBGuide;