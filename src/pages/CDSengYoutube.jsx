import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaYoutube, FaSearch, FaArrowRight, FaShieldAlt, FaTimes, FaPlay,
  FaSpellCheck, FaBook, FaQuoteRight, FaPenNib, FaLayerGroup,
  FaFileAlt, FaMicrophoneAlt, FaSearchPlus, FaCommentDots
} from "react-icons/fa";

const CDSengYoutube = () => {
  const [search, setSearch] = useState("");
  const [isLaunching, setIsLaunching] = useState(null);
  const [clickedId, setClickedId] = useState(null);

  const chapters = [
    // ── Grammar (Purple/Violet)
    { id: "Full English Playlist -1", name: "Full English Playlist -1", link: "https://youtube.com/playlist?list=PL3M0QAJjbrLhJ3Gr-1VrnHtyBJ1sRuHoz&si=q4-tXhu3dnMkpVhC", icon: <FaSpellCheck />, color: "from-purple-600 to-indigo-700", glow: "0px 0px 40px rgba(147, 51, 234, 0.9)", rawColor: "#9333ea" },
    { id: "GRA-3", name: "Full English Playlist -2", link: "https://youtube.com/playlist?list=PLIj-zSSZusIkrn25Cn9oitMa3ZULTJwFs&si=SDFRuIZlr2qzsOSs", icon: <FaCommentDots />, color: "from-indigo-600 to-purple-800", glow: "0px 0px 40px rgba(79, 70, 229, 0.9)", rawColor: "#4f46e5" },
    { id: "GRA-2", name: "111 Most Asked English Rules", link: "https://www.youtube.com/live/xS6dhuhJi3M?si=I1obI54XBmmSOnva", icon: <FaLayerGroup />, color: "from-violet-600 to-blue-700", glow: "0px 0px 40px rgba(124, 58, 237, 0.9)", rawColor: "#7c3aed" },
    { id: "GRA-4", name: "Most Asked Vocabulary", link: "https://www.youtube.com/live/_S5MlWTtHhI?si=VQ5bEC3WA9zbQGFs", icon: <FaMicrophoneAlt />, color: "from-fuchsia-600 to-indigo-700", glow: "0px 0px 40px rgba(192, 38, 211, 0.9)", rawColor: "#c026d3" },
    
    // ── Vocabulary (Pink/Rose)
    { id: "VOC-1", name: "Preposition PYQs", link: "https://www.youtube.com/live/N7gaP9iZlRI?si=HAf98TrFhwdU-opo", icon: <FaSearchPlus />, color: "from-rose-500 to-pink-600", glow: "0px 0px 40px rgba(244, 63, 94, 0.9)", rawColor: "#e11d48" },
    { id: "VOC-2", name: "Subject Verb Agreement", link: "https://www.youtube.com/live/15Fx7nFpkEs?si=3FbQFu4tceuIe969", icon: <FaQuoteRight />, color: "from-pink-500 to-rose-700", glow: "0px 0px 40px rgba(236, 72, 153, 0.9)", rawColor: "#db2777" },
    { id: "VOC-3", name: "101 Homonyms", link: "https://www.youtube.com/live/-zzIwxoyy0o?si=8FYuikVuCON_qXmh", icon: <FaPenNib />, color: "from-fuchsia-500 to-rose-600", glow: "0px 0px 40px rgba(217, 70, 239, 0.9)", rawColor: "#d946ef" },
    
    // ── Comprehension & Usage (Blue/Cyan)
    { id: "COM-1", name: "Vocabulary", link: "https://www.youtube.com/live/0VUI_IFgZbY?si=a6nBayykwmYLhQ4A", icon: <FaBook />, color: "from-blue-600 to-cyan-700", glow: "0px 0px 40px rgba(37, 99, 235, 0.9)", rawColor: "#2563eb" },
    { id: "COM-2", name: "300 Idioms and Phrases", link: "https://www.youtube.com/live/xjzVMiq47Zw?si=J8dwxpYjNGRszJVo", icon: <FaLayerGroup />, color: "from-cyan-600 to-blue-700", glow: "0px 0px 40px rgba(8, 145, 178, 0.9)", rawColor: "#0891b2" },
    { id: "COM-3", name: "Complete Grammar  ", link: "https://www.youtube.com/live/mgoEuwxZ_3U?si=oLZZBNJfysG0t-Lf", icon: <FaFileAlt />, color: "from-indigo-700 to-blue-800", glow: "0px 0px 40px rgba(30, 58, 138, 0.9)", rawColor: "#1e40af" },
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
      className="min-h-screen w-full relative overflow-x-hidden bg-[#fdfaff] dark:bg-[#050005] flex flex-col items-center py-16 px-6 transition-colors duration-700"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif' }}
    >
      
      {/* --- PURPLISH-PINKISH-BLUE MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-60 dark:opacity-30 transition-opacity duration-1000" 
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
        <div className="absolute inset-0 bg-[radial-gradient(#d8b4fe_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.1]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] contrast-150" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        
        {/* --- CENTERED HEADING & PROTOCOL PILL --- */}
        <header className="text-center mb-10 w-full flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-[11px] font-black tracking-[0.4em] uppercase mb-8 border border-purple-200 dark:border-purple-900/50 shadow-md transition-colors duration-500"
          >
            <FaYoutube className="text-base" />
            <span>Digital classroom Protocol</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-[8rem] font-black text-black dark:text-white tracking-tighter leading-tight mb-10 transition-colors duration-700 py-4"
          >
            English <span className="relative inline-block pb-4 pr-4">
              <span className="absolute inset-0 blur-3xl bg-fuchsia-500 opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 drop-shadow-xl p-4 -m-4">
                Video Lectures
              </span>
            </span>
          </motion.h1>

          {/* --- ENHANCED LARGE SEARCH BAR (Optimized Visibility) --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full max-w-2xl mx-auto relative group px-4 mb-10"
          >
            <div className="absolute left-10 top-1/2 -translate-y-1/2 z-10 pointer-events-none transition-transform group-focus-within:scale-110">
                <FaSearch className="text-xl text-gray-400 group-focus-within:text-purple-500" />
            </div>
            
            <input
              type="text"
              placeholder="Search Grammar, Vocab or Topic..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-16 pr-16 py-6 rounded-[32px] 
              bg-white/90 dark:bg-gray-900/95 
              border-[3.5px] border-black dark:border-white 
              focus:outline-none transition-all duration-700 
              font-bold text-lg md:text-xl 
              text-black dark:text-white 
              shadow-[0_20px_60px_rgba(0,0,0,0.1)] 
              dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)]
              placeholder:text-gray-300 dark:placeholder:text-gray-700"
            />

            {search && (
              <button 
                onClick={() => setSearch("")}
                className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition-all hover:scale-125 z-10"
              >
                <FaTimes className="text-xl" />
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
                whileHover={{ y: -12 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handlePlay(ch)}
                className="group relative cursor-pointer"
              >
                <div 
                  className={`relative h-[390px] overflow-hidden rounded-[3rem] border-[3.5px] p-0 flex flex-col transition-all duration-500 bg-white dark:bg-[#0a0a0c]
                    ${clickedId === ch.id ? '' : 'border-black dark:border-white shadow-2xl'}
                  `}
                  style={clickedId === ch.id ? { borderColor: ch.rawColor, boxShadow: ch.glow } : {}}
                >
                  {/* VIDEO PREVIEW TOP */}
                  <div className={`h-44 w-full relative bg-gradient-to-br ${ch.color} flex items-center justify-center overflow-hidden`}>
                     <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] contrast-150" />
                     <div className="w-18 h-18 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-2xl z-10 group-hover:scale-110 transition-transform">
                        <FaPlay className="ml-1 text-2xl" />
                     </div>
                     <div className="absolute top-5 right-6 bg-red-600 text-white flex items-center gap-2 px-3 py-1 rounded-full shadow-lg z-20 border border-white/20">
                        <FaYoutube className="text-sm" />
                        <span className="text-[10px] font-black uppercase tracking-tighter">HD</span>
                     </div>
                  </div>

                  {/* CONTENT AREA */}
                  <div className="p-8 flex flex-col flex-grow relative">
                    {/* Unique Themed Icon */}
                    <div className={`absolute -top-9 left-9 w-16 h-16 rounded-[1.4rem] bg-white dark:bg-gray-900 border-[3.5px] border-black dark:border-white shadow-2xl flex items-center justify-center text-3xl group-hover:rotate-6 transition-all`}
                         style={{ color: ch.rawColor }}>
                      {ch.icon}
                    </div>

                    <div className="mt-10">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-400 mb-2">
                        Advanced Linguistic Module
                      </h3>
                      <h2 className="text-2xl font-black text-black dark:text-white tracking-tight leading-snug line-clamp-2 uppercase transition-colors duration-700">
                        {ch.name}
                      </h2>
                    </div>

                    {/* COMPACT BUTTON BOTTOM LEFT */}
                    <div className="mt-auto flex justify-start">
                      <div className="h-10 px-6 rounded-2xl bg-black dark:bg-white text-white dark:text-black flex items-center gap-3 transition-all duration-500 overflow-hidden shadow-lg group-hover:pr-10 group-hover:bg-purple-600 dark:group-hover:bg-purple-600 group-hover:text-white">
                         <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Play Lecture</span>
                         <motion.div className="transition-transform duration-300 group-hover:translate-x-2">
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

export default CDSengYoutube;