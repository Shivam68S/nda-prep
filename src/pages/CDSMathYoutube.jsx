import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaYoutube, FaSearch, FaArrowRight, FaShieldAlt, FaTimes, FaPlay,
  FaSquareRootAlt, FaPercent, FaCalculator, FaChartBar, 
  FaDraftingCompass, FaCompass, FaCubes, FaDivide, FaInfinity
} from "react-icons/fa";

const CDSMathematics = () => {
  const [search, setSearch] = useState("");
  const [isLaunching, setIsLaunching] = useState(null);
  const [clickedId, setClickedId] = useState(null);

  const chapters = [
    { id: "MAT-1", name: "Number System", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopDDn4EO5yYYKV_iQdvW1f_9&si=HWifr4HggXGiKCpq", icon: <FaInfinity />, color: "from-[#0EA5E9] to-[#6366F1]", glow: "0px 0px 40px rgba(14, 165, 233, 0.8)", rawColor: "#0EA5E9" },
    { id: "MAT-2", name: "Algebra", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopAHlFm-VehsgwIyk3QKnc1n&si=IHgJ4ZEutPPSOqTr", icon: <FaSquareRootAlt />, color: "from-[#8B5CF6] to-[#D946EF]", glow: "0px 0px 40px rgba(139, 92, 246, 0.8)", rawColor: "#8B5CF6" },
    { id: "MAT-3", name: "Trigonometry", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopAr8sUAEaMqIgifVyfPevi7&si=1O5xLiSH9KoICCbk", icon: <FaCompass />, color: "from-[#D946EF] to-[#F43F5E]", glow: "0px 0px 40px rgba(217, 70, 239, 0.8)", rawColor: "#D946EF" },
    { id: "MAT-4", name: "Quadretic Equation", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopBWPqTRjLP20CY0ixYrQoxG&si=vQLc1-Qo_ehyRrK6", icon: <FaDraftingCompass />, color: "from-[#10B981] to-[#0EA5E9]", glow: "0px 0px 40px rgba(16, 185, 129, 0.8)", rawColor: "#10B981" },
    { id: "MAT-5", name: "Geometry", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopCN1_OP_E9vNA_KcCPkV6uZ&si=HvzQe5qdkeq2nTPW", icon: <FaDraftingCompass />, color: "from-[#10B981] to-[#0EA5E9]", glow: "0px 0px 40px rgba(16, 185, 129, 0.8)", rawColor: "#10B981" },
    { id: "MAT-6", name: "Mensuration 2D/3D", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopB_xkR-FF2sCKGg8f4RNIQ6&si=EwDhZj--zj0joPTr", icon: <FaCubes />, color: "from-[#F59E0B] to-[#EF4444]", glow: "0px 0px 40px rgba(245, 158, 11, 0.8)", rawColor: "#F59E0B" },
    { id: "MAT-7", name: "Statistics", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopDkGzROQbHRpmYEI1DRmYTh&si=Iuk0iBp2q_6z_OsE", icon: <FaChartBar />, color: "from-[#6366F1] to-[#8B5CF6]", glow: "0px 0px 40px rgba(99, 102, 241, 0.8)", rawColor: "#6366F1" },
    { id: "MAT-8", name: "HCF & LCM", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopBC6LkvPOut4Ytw02iVYBc-&si=ZelA3cjYo5kNrE_W", icon: <FaDivide />, color: "from-[#06B6D4] to-[#3B82F6]", glow: "0px 0px 40px rgba(6, 182, 212, 0.8)", rawColor: "#06B6D4" },
    { id: "MAT-9", name: "Percentages", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopDDHlbTCzV3cL6noLmzJN0i&si=HATpTwCTZgFdKm8J", icon: <FaPercent />, color: "from-[#8B5CF6] to-[#6366F1]", glow: "0px 0px 40px rgba(139, 92, 246, 0.8)", rawColor: "#8B5CF6" },
    { id: "MAT-10", name: "Surds and Idices", link: "https://youtube.com/playlist?list=PLFOZ-AyrgopA2YdEc-X0qzgfeRYV1uvir&si=GR0wsvXj7Oz9OMWZ", icon: <FaShieldAlt />, color: "from-[#F43F5E] to-[#EC4899]", glow: "0px 0px 40px rgba(244, 63, 94, 0.8)", rawColor: "#F43F5E" },
    { id: "MAT-11", name: "Derivatives", link: "https://www.youtube.com/live/hcN4IA2KTuw?si=nzms9kySM2SlGPe4", icon: <FaDraftingCompass />, color: "from-[#10B981] to-[#0EA5E9]", glow: "0px 0px 40px rgba(16, 185, 129, 0.8)", rawColor: "#10B981" },
    { id: "MAT-12", name: "Ratio and Proportion", link:"https://www.youtube.com/live/o8fWqn2nIfA?si=XI0khTJyGEJPlmwA",  icon: <FaCalculator />, color: "from-[#EC4899] to-[#D946EF]", glow: "0px 0px 40px rgba(236, 72, 153, 0.8)", rawColor: "#EC4899"},
    { id: "MAT-13", name: "Profit,loss and Discount", link: "https://www.youtube.com/live/j7ZIlM45Kks?si=_uyTA4MO_5AqchgV", icon: <FaDraftingCompass />, color: "from-[#10B981] to-[#0EA5E9]", glow: "0px 0px 40px rgba(16, 185, 129, 0.8)", rawColor: "#10B981"},
    { id: "MAT-14", name: "Time, Speed and Distance", link: "https://www.youtube.com/live/pzZRhGrWEaU?si=VgTvsKHRt60aCbUi",  icon: <FaInfinity />, color: "from-[#0EA5E9] to-[#6366F1]", glow: "0px 0px 40px rgba(14, 165, 233, 0.8)", rawColor: "#0EA5E9" },
    { id: "MAT-15", name: "Time and Work", link: "https://www.youtube.com/live/J45lK_3S4HU?si=6YJCKsoRFg_KFSmz", icon: <FaShieldAlt />, color: "from-[#F43F5E] to-[#EC4899]", glow: "0px 0px 40px rgba(244, 63, 94, 0.8)", rawColor: "#F43F5E" },
    { id: "MAT-16", name: "Set Theory", link: "https://www.youtube.com/live/t1vy7PXQf-0?si=pCt9pilG7FPOx6KR",  icon: <FaInfinity />, color: "from-[#0EA5E9] to-[#6366F1]", glow: "0px 0px 40px rgba(14, 165, 233, 0.8)", rawColor: "#0EA5E9"  },
    { id: "MAT-17", name: "Height and Distance", link: "https://www.youtube.com/live/iS5A7tYMUZE?si=aEb0n59Yjg26VuU7", icon: <FaShieldAlt />, color: "from-[#F43F5E] to-[#EC4899]", glow: "0px 0px 40px rgba(244, 63, 94, 0.8)", rawColor: "#F43F5E" },

  ];

  const filtered = chapters.filter(ch =>
    ch.name.toLowerCase().includes(search.toLowerCase())
  );

  const handlePlay = (ch) => {
    setClickedId(ch.id);
    setIsLaunching(ch);
    setTimeout(() => {
      window.open(ch.link, "_blank", "noopener,noreferrer");
      setIsLaunching(null);
      setClickedId(null);
    }, 1200);
  };

  return (
    <div 
      className="min-h-screen w-full relative overflow-x-hidden bg-[#f1f5f9] dark:bg-[#000000] flex flex-col items-center py-16 px-6 transition-colors duration-1000 text-gray-900 dark:text-white"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif' }}
    >
      
      {/* --- CLOUDY WEATHER & GALAXY BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        
        {/* --- LIGHT THEME: CLOUDY/MISTY WEATHER --- */}
        <div className="absolute inset-0 dark:opacity-0 transition-opacity duration-1000">
           {/* Overlapping soft gray-blue clouds */}
           <div className="absolute top-[10%] left-[-10%] w-[80%] h-[60%] rounded-full bg-white/60 blur-[120px] animate-[pulse_8s_infinite]" />
           <div className="absolute bottom-[10%] right-[-10%] w-[70%] h-[50%] rounded-full bg-slate-300/40 blur-[100px]" />
           <div className="absolute top-[40%] left-[20%] w-[60%] h-[40%] rounded-full bg-blue-100/50 blur-[140px]" />
        </div>

        {/* --- DARK THEME: GALAXY UNIVERSE --- */}
        <div className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-1000">
           {/* Star Field */}
           <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_0)] bg-[size:45px_45px] opacity-20" />
           <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_0)] bg-[size:80px_80px] opacity-10 animate-pulse" />
           
           {/* Deep Space Nebulae */}
           <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full bg-indigo-900/30 blur-[140px]" />
           <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/20 blur-[120px]" />
           <div className="absolute top-[30%] left-[25%] w-[40%] h-[40%] rounded-full bg-fuchsia-900/10 blur-[160px]" />
           
           {/* Subtle Comet/Dust textures */}
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] contrast-150" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        
        {/* --- CENTERED HEADING & PROTOCOL PILL --- */}
        <header className="text-center mb-10 w-full flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/90 dark:bg-white/5 text-blue-600 dark:text-[#0EA5E9] text-[11px] font-black tracking-[0.4em] uppercase mb-10 border border-slate-200 dark:border-[#0EA5E9]/30 mx-auto w-fit shadow-lg backdrop-blur-md"
          >
            <FaYoutube className="text-base" />
            <span>Digital Classroom Protocol</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-[9rem] font-black text-black dark:text-white tracking-tighter leading-tight mb-14 transition-colors duration-700 py-4"
          >
            Math <span className="relative inline-block pb-4 pr-4">
              <span className="absolute inset-0 blur-[60px] bg-blue-500/20 dark:bg-[#8B5CF6] opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-600 dark:from-[#0EA5E9] dark:via-[#8B5CF6] dark:to-[#D946EF] drop-shadow-xl p-4 -m-4">
                Video Lectures
              </span>
            </span>
          </motion.h1>

          {/* --- SEARCH BAR --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full max-w-3xl mx-auto relative group px-4 mb-16"
          >
            <div className="absolute left-12 top-1/2 -translate-y-1/2 z-10 pointer-events-none transition-transform group-focus-within:scale-110">
                <FaSearch className="text-2xl text-gray-400 group-focus-within:text-blue-600 dark:group-focus-within:text-[#0EA5E9]" />
            </div>
            
            <input
              type="text"
              placeholder="Search Mathematics Chapter..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-20 pr-16 py-7 rounded-[35px] 
              bg-white/90 dark:bg-[#0a0a0c]/80 
              border-[3.5px] border-black dark:border-white/20 
              focus:border-blue-600 dark:focus:border-[#0EA5E9]
              focus:outline-none transition-all duration-700 
              font-bold text-xl md:text-2xl 
              text-black dark:text-white 
              shadow-[0_20px_60px_rgba(0,0,0,0.1)] 
              dark:shadow-[0_30px_70px_rgba(0,0,0,0.8)]
              placeholder:text-gray-400 dark:placeholder:text-white/10 backdrop-blur-2xl"
            />

            {search && (
              <button 
                onClick={() => setSearch("")}
                className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition-all hover:scale-125 z-10"
              >
                <FaTimes className="text-2xl" />
              </button>
            )}
          </motion.div>
        </header>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl px-4 mt-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((ch) => (
              <motion.div
                key={ch.id}
                layout
                whileHover={{ y: -15, transition: { duration: 0.4 } }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handlePlay(ch)}
                className="group relative cursor-pointer"
              >
                <div 
                  className={`relative h-[420px] overflow-hidden rounded-[3.5rem] border-[3.5px] p-0 flex flex-col transition-all duration-500 bg-white/95 dark:bg-[#0d0d12]
                    ${clickedId === ch.id ? '' : 'border-black dark:border-white/10 shadow-2xl'}
                  `}
                  style={clickedId === ch.id ? { borderColor: ch.rawColor, boxShadow: ch.glow } : {}}
                >
                  
                  <div className={`h-48 w-full relative bg-gradient-to-br ${ch.color} flex items-center justify-center overflow-hidden`}>
                     <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px]" />
                     <div className="w-20 h-20 rounded-full bg-black/20 dark:bg-black/30 backdrop-blur-xl flex items-center justify-center text-white border border-white/30 shadow-2xl z-10 group-hover:scale-110 transition-all duration-500">
                        <FaPlay className="ml-1 text-3xl" />
                     </div>
                     <div className="absolute top-6 right-8 bg-[#FF0000] text-white flex items-center gap-2 px-4 py-1.5 rounded-full shadow-lg z-20 border border-white/10">
                        <FaYoutube className="text-base" />
                        <span className="text-[11px] font-black uppercase tracking-tighter">4K</span>
                     </div>
                  </div>

                  <div className="p-10 flex flex-col flex-grow relative">
                    <div className={`absolute -top-10 left-10 w-20 h-20 rounded-[1.8rem] bg-white dark:bg-[#050508] border-[3.5px] border-black dark:border-white shadow-2xl flex items-center justify-center text-4xl group-hover:rotate-12 transition-all p-4`}
                         style={{ color: ch.rawColor }}>
                      {ch.icon}
                    </div>

                    <div className="mt-14">
                      <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 mb-2">
                        Officer Masterclass
                      </h3>
                      <h2 className="text-3xl font-black text-black dark:text-white tracking-tight leading-snug line-clamp-2 uppercase">
                        {ch.name}
                      </h2>
                    </div>

                    <div className="mt-auto flex justify-start">
                      <div className="h-11 px-7 rounded-[1.2rem] bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-widest text-[10px] flex items-center gap-3 transition-all duration-500 overflow-hidden shadow-lg group-hover:pr-12 group-hover:bg-red-600 dark:group-hover:bg-[#ff0000] group-hover:text-white">
                         <span className="relative z-10">Play Lecture</span>
                         <motion.div className="transition-transform duration-300 group-hover:translate-x-3 relative z-10">
                           <FaPlay className="text-[8px]" />
                         </motion.div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* --- LAUNCH OVERLAY --- */}
      <AnimatePresence>
        {isLaunching && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom bg-[#000000]`}
          >
             <div className={`absolute inset-0 opacity-40 bg-gradient-to-br ${isLaunching.color}`} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative z-10 text-center text-white p-10">
              <FaYoutube className="text-[12rem] mx-auto mb-10 drop-shadow-[0_0_60px_rgba(255,255,255,0.3)] animate-pulse" />
              <h2 className="text-6xl font-black tracking-tighter uppercase mb-4">Opening Link</h2>
              <p className="text-white/70 font-black text-lg uppercase tracking-[0.5em]">{isLaunching.name}</p>
              <div className="mt-14 w-80 h-2.5 bg-white/10 mx-auto rounded-full overflow-hidden border border-white/20">
                <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }} className="w-full h-full bg-white shadow-[0_0_30px_white]" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes shimmer { 100% { transform: translateX(100%); } }
      `}</style>
    </div>
  );
};

export default CDSMathematics;