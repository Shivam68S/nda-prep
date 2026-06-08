import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaSearch, FaFilePdf, FaArrowRight, FaShieldAlt, FaTimes, FaHistory 
} from "react-icons/fa";

const CDSenglishPYQs = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [isLaunching, setIsLaunching] = useState(null);

  const pyqList = [
    { id: "S01", title: "PYQ (2015-I) Set 1", year: "2015", pdf: "https://drive.google.com/file/d/1IofXBDWzOXn5y1Q3blE9b39yv7GJ4vq3/view?usp=drive_link", color: "from-purple-600 to-indigo-600", accent: "text-purple-500", glow: "rgba(147, 51, 234, 0.6)" },
    { id: "S02", title: "PYQ (2015-II) Set 2", year: "2015", pdf: "https://drive.google.com/file/d/1Qagg2H5byBDvK0z2ZgojdDSFVkDkx4is/view?usp=drive_link", color: "from-pink-600 to-rose-600", accent: "text-pink-500", glow: "rgba(236, 72, 153, 0.6)" },
    { id: "S03", title: "PYQ (2016-I) Set 3", year: "2016", pdf: "https://drive.google.com/file/d/1O3eKWCLHFoU-ehvdscgbtsv7sh6V9xPV/view?usp=drive_link", color: "from-blue-600 to-cyan-500", accent: "text-blue-500", glow: "rgba(37, 99, 235, 0.6)" },
    { id: "S04", title: "PYQ (2016-II) Set 4", year: "2016", pdf: "https://drive.google.com/file/d/1YudtncUKGqFfl3JF_96YRARgBw5NmtWu/view?usp=drive_link", color: "from-indigo-600 to-purple-700", accent: "text-indigo-500", glow: "rgba(79, 70, 229, 0.6)" },
    { id: "S05", title: "PYQ (2017-I) Set 5", year: "2017", pdf: "https://drive.google.com/file/d/1G3UyyouHFGrBLfgp_3BK6ORVJwrSxW4A/view?usp=drive_link", color: "from-rose-500 to-fuchsia-600", accent: "text-rose-500", glow: "rgba(244, 63, 94, 0.6)" },
    { id: "S06", title: "PYQ (2017-II) Set 6", year: "2017", pdf: "https://drive.google.com/file/d/1TETe9JwjY-anizVn-dxRItjtBM-lkuCa/view?usp=drive_link", color: "from-violet-600 to-purple-800", accent: "text-violet-500", glow: "rgba(139, 92, 246, 0.6)" },
    { id: "S07", title: "PYQ (2018-I) Set 7", year: "2018", pdf: "https://drive.google.com/file/d/1gx_wsZSgZmQra191CqZs32yvs6WBFoqa/view?usp=drive_link", color: "from-blue-500 to-indigo-700", accent: "text-blue-500", glow: "rgba(59, 13０, 246, ０.６)" },
    { id: "S08", title: "PYQ (2018-II) Set 8", year: "2018", pdf: "https://drive.google.com/file/d/1GP1veHfwC_M0bPv9Gco52k-twmWpH4Ea/view?usp=drive_link", color: "from-fuchsia-600 to-pink-700", accent: "text-fuchsia-500", glow: "rgba(217, 70, 239, 0.6)" },
    { id: "S09", title: "PYQ (2019-I) Set 9", year: "2019", pdf: "https://drive.google.com/file/d/1gTZEPAOxm7gxLsDBedhJevD8MeXxUDCE/view?usp=drive_link", color: "from-purple-500 to-blue-600", accent: "text-purple-500", glow: "rgba(168, 85, 247, 0.6)" },
    { id: "S10", title: "PYQ (2019-II) Set 10", year: "2019", pdf: "https://drive.google.com/file/d/1yYxuMP2VyP4J79OojWdlZgCreoZrvnR5/view?usp=drive_link", color: "from-cyan-600 to-blue-800", accent: "text-cyan-500", glow: "rgba(8, 145, 178, 0.6)" },
    { id: "S11", title: "PYQ (2020-I) Set 11", year: "2020", pdf: "https://drive.google.com/file/d/19OHgACPY5rKd9GPUiUbl-PuDcbsWNboI/view?usp=drive_link", color: "from-rose-600 to-purple-700", accent: "text-rose-500", glow: "rgba(225, 29, 72, 0.6)" },
    { id: "S12", title: "PYQ (2020-II) Set 12", year: "2020", pdf: "https://drive.google.com/file/d/14huJz9EGJJOQMjHh527jRNWIt6ztb0IF/view?usp=drive_link", color: "from-indigo-600 to-fuchsia-700", accent: "text-indigo-500", glow: "rgba(79, 70, 229, 0.6)" },
    { id: "S13", title: "PYQ (2021-I) Set 13", year: "2021", pdf: "https://drive.google.com/file/d/1SRenr6G3WYOBJaXZS0yQRT9TZSXpkx5l/view?usp=drive_link", color: "from-blue-700 to-purple-900", accent: "text-blue-400", glow: "rgba(30, 58, 138, 0.6)" },
    { id: "S14", title: "PYQ (2021-II) Set 14", year: "2021", pdf: "https://drive.google.com/file/d/1Ao-19oKUR8Z8H0_0-DQfgbz-ReTDCgNY/view?usp=drive_link", color: "from-pink-500 to-violet-600", accent: "text-pink-400", glow: "rgba(236, 72, 153, 0.6)" },
    { id: "S15", title: "PYQ (2022-I) Set 15", year: "2022", pdf: "https://drive.google.com/file/d/1ICS3Nuap4apPKM9tFz47xci23IuZsiil/view?usp=drive_link", color: "from-fuchsia-500 to-indigo-600", accent: "text-fuchsia-400", glow: "rgba(217, 70, 239, 0.6)" },
    { id: "S16", title: "PYQ (2022-II) Set 16", year: "2022", pdf: "https://drive.google.com/file/d/1j7coH8is3_7Q2zDQO2k_2Qg9o9tujm-t/view?usp=drive_link", color: "from-purple-700 to-rose-700", accent: "text-purple-400", glow: "rgba(126, 34, 206, 0.6)" },
    { id: "S17", title: "PYQ (2023-I) Set 17", year: "2023", pdf: "https://drive.google.com/file/d/1Uwgi3khbGe3GDoBKd5zh-lA0DAuSg5ej/view?usp=drive_link", color: "from-blue-500 to-emerald-600", accent: "text-emerald-500", glow: "rgba(16, 185, 129, 0.6)" },
    { id: "S18", title: "PYQ (2023-II) Set 18", year: "2023", pdf: "https://drive.google.com/file/d/1lhNqKiv4m3Mv-YkdaO60AIqLmC5u1V8Z/view?usp=drive_link", color: "from-rose-500 to-orange-500", accent: "text-orange-500", glow: "rgba(249, 115, 22, 0.6)" },
    { id: "S19", title: "PYQ (2024-I) Set 19", year: "2024", pdf: "https://drive.google.com/file/d/1Cz6045FueNOLnTQ3tDs1Um4kGxlTQCVc/view?usp=drive_link", color: "from-indigo-400 to-blue-600", accent: "text-blue-400", glow: "rgba(37, 99, 235, 0.6)" },
    { id: "S20", title: "PYQ (2024-II) Set 20", year: "2024", pdf: "https://drive.google.com/file/d/1r4tvYFg4BgxHbNlNCUPX-Hxo_xf3hfOy/view?usp=drive_link", color: "from-purple-400 to-pink-500", accent: "text-purple-300", glow: "rgba(192, 38, 211, 0.6)" },
    { id: "S21", title: "PYQ (2025-I) Set 21", year: "2025", pdf: "https://drive.google.com/file/d/1ZOFDQnmAmv69ryDNBXoABAwtgCYloCm6/view?usp=drive_link", color: "from-blue-600 to-cyan-500", accent: "text-cyan-400", glow: "rgba(6, 182, 212, 0.6)" },
    { id: "S22", title: "PYQ (2025-II) Set 22", year: "2025", pdf: "https://drive.google.com/file/d/1suaOH_KiVxQ7v37on14D8_GtXs6H3Ir3/view?usp=drive_link", color: "from-rose-600 to-pink-600", accent: "text-rose-400", glow: "rgba(225, 29, 72, 0.6)" },
  ];

  const filtered = pyqList.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) || 
    item.year.includes(search)
  );

  const handleOpenPdf = (item) => {
    setIsLaunching(item.id);
    setTimeout(() => {
      window.open(item.pdf, "_blank", "noopener,noreferrer");
      setIsLaunching(null);
    }, 1200);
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
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] contrast-125" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        
        {/* --- CENTERED GLOWING HEADER --- */}
        <header className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-rose-100 dark:border-rose-900/30 shadow-sm"
          >
            Linguistic Intel Archive 2025
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-4"
          >
            English <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-fuchsia-500 opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600">PYQ Vault</span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Analyze the standard of UPSC English papers from the past two decades.
          </p>
        </header>

        {/* --- TACTICAL SEARCH BAR --- */}
        <div className="w-full max-w-md mb-16 relative">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by year (e.g. 2022)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-12 py-4 rounded-[20px] bg-white/80 dark:bg-gray-900/80 border-[2.5px] border-black dark:border-white focus:outline-none transition-all font-medium text-gray-800 dark:text-white shadow-xl"
          />
          {search && (
            <FaTimes 
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-red-500" 
              onClick={() => setSearch("")}
            />
          )}
        </div>

        {/* --- GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-7xl">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: Math.min(index * 0.03, 0.5) }}
                whileHover={{ y: -8 }}
                whileTap={{ 
                  scale: 1.05, 
                  boxShadow: `0 0 50px -10px ${item.glow}`,
                }}
                onClick={() => handleOpenPdf(item)}
                className="group relative cursor-pointer"
              >
                {/* Tactical Card */}
                <div className="relative h-[300px] overflow-hidden rounded-[2.5rem] border-[3px] border-black dark:border-white bg-white/80 dark:bg-gray-900/90 backdrop-blur-md p-7 flex flex-col transition-all duration-300 group-hover:border-pink-500">
                  
                  {/* ID WATERMARK */}
                  <div className="absolute -bottom-4 -right-2 pointer-events-none select-none">
                    <span className="text-7xl font-black opacity-[0.04] dark:opacity-[0.08] italic leading-none uppercase text-gray-900 dark:text-white">
                      {item.year}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-center mb-6">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-xl shadow-lg transition-transform group-hover:rotate-12`}>
                        <FaFilePdf />
                      </div>
                      <FaHistory className="text-gray-300 dark:text-gray-700 text-lg" />
                    </div>

                    <div className="mb-4">
                      <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${item.accent}`}>
                        Year {item.year}
                      </h3>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
                        {item.title}
                      </h2>
                      <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">
                        Standard UPSC English Paper
                      </p>
                    </div>

                    {/* --- COMPACT BUTTON BOTTOM LEFT --- */}
                    <div className="mt-auto flex justify-start">
                      <div className="h-8 px-4 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center gap-2 transition-all duration-500 overflow-hidden shadow-md group-hover:pr-6">
                         <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">Open Intelligence</span>
                         <motion.div className="transition-transform duration-300 group-hover:translate-x-1">
                           <FaArrowRight className="text-[8px]" />
                         </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Light Sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
             <p className="text-gray-400 font-bold uppercase tracking-widest">No Intelligence Records Found</p>
          </div>
        )}
      </div>

      {/* --- THEMED LAUNCH OVERLAY --- */}
      <AnimatePresence>
        {isLaunching && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom bg-pink-600`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-white p-10"
            >
              <div className="text-[10rem] font-black mb-2 italic opacity-20 leading-none">PDF</div>
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">Fetching Intelligence...</h2>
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

export default CDSenglishPYQs;