import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaSearch, FaFilePdf, FaArrowRight, FaShieldAlt, FaTimes, FaHistory 
} from "react-icons/fa";

const CDSGKPYQs = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [isLaunching, setIsLaunching] = useState(null);

  // Card Color Palette
  const colorPalette = [
    { color: "from-amber-500 to-orange-600", accent: "text-amber-600", glow: "rgba(245, 158, 11, 0.6)" },
    { color: "from-orange-500 to-red-600", accent: "text-orange-600", glow: "rgba(234, 88, 12, 0.6)" },
    { color: "from-red-500 to-rose-700", accent: "text-red-600", glow: "rgba(225, 29, 72, 0.6)" },
    { color: "from-yellow-500 to-amber-600", accent: "text-yellow-600", glow: "rgba(234, 179, 8, 0.6)" },
  ];

  const pyqListRaw = [
    "PYQ (2015-I) Set 1","PYQ (2015-II) Set 2",
    "PYQ (2016-I) Set 3","PYQ (2016-II) Set 4","PYQ (2017-I) Set 5","PYQ (2017-II) Set 6",
    "PYQ (2018-I) Set 7","PYQ (2018-II) Set 8","PYQ (2019-I) Set 9","PYQ (2019-II) Set 10",
    "PYQ (2020-I) Set 11","PYQ (2020-II) Set 12","PYQ (2021-I) Set 13","PYQ (2021-II) Set 14",
    "PYQ (2022-I) Set 15","PYQ (2022-II) Set 16","PYQ (2023-I) Set 17","PYQ (2023-II) Set 18",
    "PYQ (2024-I) Set 19","PYQ (2024-II) Set 20","PYQ (2025-I) Set 21","PYQ (2025-II) Set 22",
  ];

  const pyqPDFs = {

    "PYQ (2015-I) Set 1": "https://drive.google.com/file/d/1qiqK-TubZPJneECdZrczMfHsnIP7p08X/view?usp=drive_link",
    "PYQ (2015-II) Set 2": "https://drive.google.com/file/d/1Vx1_soLn832ykG9-L_tgKovLhc8Cj_Ra/view?usp=drive_link",
    "PYQ (2016-I) Set 3": "https://drive.google.com/file/d/19dF_-Dvzy_3mAhpLb1GRyX2CLWCyPKPK/view?usp=drive_link",
    "PYQ (2016-II) Set 4": "https://drive.google.com/file/d/1mHiZgJKg1EdThmU5aCCqLfm_bLN0F00Z/view?usp=drive_link",
    "PYQ (2017-I) Set 5": "https://drive.google.com/file/d/1H1YOlxcCFHKd43vWKKD9ssegjo5qkjmS/view?usp=drive_link",
    "PYQ (2017-II) Set 6": "https://drive.google.com/file/d/1BFDh2A833YyLHC_vzjxhltbIyyU5CLKO/view?usp=drive_link",
    "PYQ (2018-I) Set 7": "https://drive.google.com/file/d/1ZNiL6yMScr-UFw49ceUE6VEhZpH9fXiA/view?usp=drive_link",
    "PYQ (2018-II) Set 8":"https://drive.google.com/file/d/1ZnIgD8-NzT5bFzi-2TYBG6VlTnyKeXqg/view?usp=drive_link",
    "PYQ (2019-I) Set 9": "https://drive.google.com/file/d/1bzw7cZFh9NLBa43PrXhP8O1EKv_iu3ck/view?usp=drive_link",
    "PYQ (2019-II) Set 10": "https://drive.google.com/file/d/1qsFuG9hRkJ-jS4Z4_jnA1mGnwA59QFNO/view?usp=drive_link",
    "PYQ (2020-I) Set 11": "https://drive.google.com/file/d/14TSPoO8edcg9YGzDPJI5QqcnEzJ5EUdU/view?usp=drive_link",
    "PYQ (2020-II) Set 12": "https://drive.google.com/file/d/1HsDyYoAonYNZOFc5PR3AVu8OrRTBhjnc/view?usp=drive_link",
    "PYQ (2021-I) Set 13": "https://drive.google.com/file/d/1TwC4DPToQfrx9xmOWeTTqMk61zUFuQsI/view?usp=drive_link",
    "PYQ (2021-II) Set 14": "https://drive.google.com/file/d/1H9d9ETr0DyAoZWrpkp6TROwHkGeD_oZA/view?usp=drive_link",
    "PYQ (2022-I) Set 15": "https://drive.google.com/file/d/1cPigq0IUX3Anxq0AYZWl7aEvWvBFv0se/view?usp=drive_link",
    "PYQ (2022-II) Set 16": "https://drive.google.com/file/d/1cQn9nErR6X5oAMVQobtkacB8XSBx2sBQ/view?usp=drive_link",
    "PYQ (2023-I) Set 17": "https://drive.google.com/file/d/11362AGIeTdSbPzU8bmh0sqt36Ji_NZfn/view?usp=drive_link",
    "PYQ (2023-II) Set 18": "https://drive.google.com/file/d/1-ZLBEpfUNoi2Syyk2WgcSt9EvVJUHagO/view?usp=drive_link",
    "PYQ (2024-I) Set 19": "https://drive.google.com/file/d/1OfroHItSAqZQ7l4ZiSZrzO__-CY8dImV/view?usp=drive_link",
    "PYQ (2024-II) Set 20": "https://drive.google.com/file/d/14Y9U7_hXjX2c_BDW4XPnhCTvm-37zxxO/view?usp=drive_link", 
    "PYQ (2025-I) Set 21": "https://drive.google.com/file/d/161LkSMytvQn_AaUGzEngtSM3JgZ9xhQX/view?usp=drive_link",
    "PYQ (2025-II) Set 22": "https://drive.google.com/file/d/1imQR4PuZDmyDRk9oiZmvnOvQQAIWFhSn/view?usp=drive_link",

  };

  // Map raw list to structured objects with cycling colors
  const pyqCards = pyqListRaw.map((title, index) => {
    const theme = colorPalette[index % colorPalette.length];
    const year = title.match(/\((.*?)\)/)?.[1] || "2025";
    return {
      id: `GK-${index}`,
      title,
      year,
      pdf: pyqPDFs[title] || "#",
      hasPdf: !!pyqPDFs[title],
      ...theme
    };
  });

  const filtered = pyqCards.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) || 
    item.year.includes(search)
  );

  const handleOpenPdf = (item) => {
    setIsLaunching(item);
    setTimeout(() => {
      if(item.hasPdf) window.open(item.pdf, "_blank", "noopener,noreferrer");
      else alert("Intelligence Data Coming Soon");
      setIsLaunching(null);
    }, 1200);
  };

  return (
    <div 
      className="min-h-screen w-full relative overflow-x-hidden bg-[#fffaf5] dark:bg-[#050200] flex flex-col items-center py-16 px-6 transition-colors duration-700"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}
    >
      
      {/* --- ORANGISH-RED-YELLOW MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-60 dark:opacity-30" 
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #fff7ed 0px, transparent 50%), 
              radial-gradient(at 100% 0%, #fee2e2 0px, transparent 50%),
              radial-gradient(at 100% 100%, #fef9c3 0px, transparent 50%),
              radial-gradient(at 0% 100%, #ffedd5 0px, transparent 50%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `
          }} 
        />
        <div className="absolute inset-0 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.12]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] contrast-125" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        
        {/* --- CENTERED GLOWING HEADER --- */}
        <header className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-orange-100 dark:border-orange-900/30 shadow-sm"
          >
            General Knowledge PYQs
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-4"
          >
            GK <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-orange-500 opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600">PYQ Vault</span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Comprehensive archive of UPSC GK standard papers (2015-2026).
          </p>
        </header>

        {/* --- TACTICAL SEARCH BAR --- */}
        <div className="w-full max-w-md mb-16 relative">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by year (e.g. 2021)..."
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
                <div className="relative h-[300px] overflow-hidden rounded-[2.5rem] border-[3px] border-black dark:border-white bg-white/80 dark:bg-gray-900/90 backdrop-blur-md p-7 flex flex-col transition-all duration-300 group-hover:border-orange-500">
                  
                  {/* YEAR WATERMARK */}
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
                        UPSC GK Strategic Intelligence
                      </p>
                    </div>

                    {/* --- COMPACT BUTTON BOTTOM LEFT --- */}
                    <div className="mt-auto flex justify-start">
                      <div className="h-8 px-4 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center gap-2 transition-all duration-500 overflow-hidden shadow-md group-hover:pr-6">
                         <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">Open PDF</span>
                         <motion.div className="transition-transform duration-300 group-hover:translate-x-1">
                           <FaArrowRight className="text-[8px]" />
                         </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Light Sweep Animation */}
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
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom bg-orange-600`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-white p-10"
            >
              <div className="text-[10rem] font-black mb-2 italic opacity-20 leading-none">GK</div>
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">Decrypting Data...</h2>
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

export default CDSGKPYQs;