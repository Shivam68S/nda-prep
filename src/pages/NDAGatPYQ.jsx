import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaSearch, FaFilePdf, FaArrowRight, FaTimes, FaHistory 
} from "react-icons/fa";

const NDAGatPYQ = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [isLaunching, setIsLaunching] = useState(null);

  // Helper array for repeating tactical color themes
  const themes = [
    { color: "from-purple-600 to-indigo-600", accent: "text-purple-500", glow: "rgba(147, 51, 234, 0.6)" },
    { color: "from-pink-600 to-rose-600", accent: "text-pink-500", glow: "rgba(236, 72, 153, 0.6)" },
    { color: "from-blue-600 to-cyan-500", accent: "text-blue-500", glow: "rgba(37, 99, 235, 0.6)" },
    { color: "from-indigo-600 to-purple-700", accent: "text-indigo-500", glow: "rgba(79, 70, 229, 0.6)" },
    { color: "from-rose-500 to-fuchsia-600", accent: "text-rose-500", glow: "rgba(244, 63, 94, 0.6)" },
    { color: "from-violet-600 to-purple-800", accent: "text-violet-500", glow: "rgba(139, 92, 246, 0.6)" },
    { color: "from-blue-500 to-indigo-700", accent: "text-blue-500", glow: "rgba(59, 130, 246, 0.6)" },
    { color: "from-fuchsia-600 to-pink-700", accent: "text-fuchsia-500", glow: "rgba(217, 70, 239, 0.6)" },
  ];

  // Explicit Key-Value dictionary for manual PDF paths
  const pyqData = {
    "PYQ (2006-I) Set 1": "https://drive.google.com/file/d/1dUlM5sMQHcpmwbQh_RIB2u8MsxDBA-rb/view?usp=drive_link",
    "PYQ (2006-II) Set 2": "https://drive.google.com/file/d/1CqlZuMa6cXfkDPwSdHslvNhwaUUXDAaN/view?usp=drive_link",
    "PYQ (2007-I) Set 3": "https://drive.google.com/file/d/1WTbqYx33eXRhfi62ykNFoD_r-7AE9Nh2/view?usp=drive_link",
    "PYQ (2007-II) Set 4": "https://drive.google.com/file/d/1cshGMN7-4U5Kx5rarHru_GCP5JTCvHQa/view?usp=drive_link",
    "PYQ (2008-I) Set 5": "https://drive.google.com/file/d/1D2sT1IhickOAJW0nuLHiF3tqIgHBpBij/view?usp=drive_link",
    "PYQ (2008-II) Set 6": "https://drive.google.com/file/d/1q9UwNz2RZU7ldM9ZzjtUZCXryWZQ6Amk/view?usp=drive_link",
    "PYQ (2009-I) Set 7": "https://drive.google.com/file/d/1UUiGc3-hX_17OrYfbZVIkvtcf9qz2pGg/view?usp=drive_link",
    "PYQ (2009-II) Set 8": "https://drive.google.com/file/d/18vbFky5optUVrTfKw7Km0RR63bNHFq2z/view?usp=drive_link",
    "PYQ (2010-I) Set 9": "https://drive.google.com/file/d/1BkRoo8LdosRCOT0mZeVfde6W0qNO4eUU/view?usp=drive_link",
    "PYQ (2010-II) Set 10": "https://drive.google.com/file/d/19mSaxaI3xZ-ThQYoXDKcOL28qWTE8dIj/view?usp=drive_link",
    "PYQ (2011-I) Set 11": "https://drive.google.com/file/d/1hXjGCArYcR7X2D99Lvv9Lpg3V5aeLD90/view?usp=drive_link",
    "PYQ (2011-II) Set 12": "https://drive.google.com/file/d/1taascjlUE2mNCAl_5xJiWOnEyiE5E2wQ/view?usp=drive_link",
    "PYQ (2012-I) Set 13": "https://drive.google.com/file/d/11F5yJmOfvUgbVfBeg-fXQSOBxKhO80lw/view?usp=drive_link",
    "PYQ (2012-II) Set 14": "https://drive.google.com/file/d/1svjUEsfDm7zkS502ZB1RBPDoBwqbdVNK/view?usp=drive_link",
    "PYQ (2013-I) Set 15": "https://drive.google.com/file/d/1_7e1VOSCJuBJ2g_UtSWdaadji-T-ixbo/view?usp=drive_link",
    "PYQ (2013-II) Set 16": "https://drive.google.com/file/d/1HFsGVLQ_wfHUXtAK-vjr_7VYwSb9TAW8/view?usp=drive_link",
    "PYQ (2014-I) Set 17": "https://drive.google.com/file/d/1mPkFWrJB0zNnual1Z34Kj47UQOuMmoCY/view?usp=drive_link",
    "PYQ (2014-II) Set 18": "https://drive.google.com/file/d/1hHVsn0lBJ7yCc_YUKvdbD7byLrp_I13_/view?usp=drive_link",
    "PYQ (2015-I) Set 19": "https://drive.google.com/file/d/1XBt_v3C-Qx3FLZjt_8DfZ9X5x4ESoDDJ/view?usp=drive_link",
    "PYQ (2015-II) Set 20": "https://drive.google.com/file/d/1hpptSdvMnMP1d_-v2FmW57IvFwhsbQso/view?usp=drive_link",
    "PYQ (2016-I) Set 21": "https://drive.google.com/file/d/1DC1nrPDpCh3bnSF7-qGAKF3b3xhYz8Lo/view?usp=drive_link",
    "PYQ (2016-II) Set 22": "https://drive.google.com/file/d/1BK2eqXjsiVtyr36vBIhHdNF8nDdTPtfD/view?usp=drive_link",
    "PYQ (2017-I) Set 23": "https://drive.google.com/file/d/1pUkz0TzjROHEgQ6zhIayPR-lI010qJId/view?usp=drive_link",
    "PYQ (2017-II) Set 24": "https://drive.google.com/file/d/1y7FvxIriJKqb4WMen1HCRZlH_VBue830/view?usp=drive_link",
    "PYQ (2018-I) Set 25": "https://drive.google.com/file/d/1vw1RImUrFtELuUbL78pBZzpzfsASfvhD/view?usp=drive_link",
    "PYQ (2018-II) Set 26": "https://drive.google.com/file/d/1mxQtSGDCktvZtZMqPnOfZ4XT9rw9WKCC/view?usp=drive_link",
    "PYQ (2019-I) Set 27": "https://drive.google.com/file/d/1HC0kO2FBnO82Z5QLusWJwavAnjMzEtRz/view?usp=drive_link",
    "PYQ (2019-II) Set 28": "https://drive.google.com/file/d/1oAANCACeMElJSGpOWH1IuX4yCXX_yEL-/view?usp=drive_link",
    "PYQ (2020-I) Set 29": "https://drive.google.com/file/d/1YWiLFin6uaJQ3XLK7uA-WlVCw_hRnHFV/view?usp=drive_link",
    "PYQ (2021-I) Set 30": "https://drive.google.com/file/d/1tKSvDUBAAKrsFJobVSh9FkCxiUIjQCwx/view?usp=drive_link",
    "PYQ (2021-II) Set 31": "https://drive.google.com/file/d/1K3jSllgCoVbqKkAa_D2dKjxPU2MUaWsC/view?usp=drive_link",
    "PYQ (2022-I) Set 32": "https://drive.google.com/file/d/19AAguhA811FPEwRYNQl5OlbsBjIiFcIM/view?usp=drive_link",
    "PYQ (2022-II) Set 33": "https://drive.google.com/file/d/1RzsxUv9XQcvKT8gDYGTR_ofWthCcQqLb/view?usp=drive_link",
    "PYQ (2023-I) Set 34": "https://drive.google.com/file/d/1ODJHVuqyZUyKspgHPLF85l1122JD34Qa/view?usp=drive_link",
    "PYQ (2023-II) Set 35": "https://drive.google.com/file/d/18-unl5m59PEBm9Djr17XNUhOkf5oj2eU/view?usp=drive_link",
    "PYQ (2024-I) Set 36": "https://drive.google.com/file/d/1ohbuLdNTv1c3sAu1-ZrEVTRIjreY73KF/view?usp=drive_link",
    "PYQ (2024-II) Set 37": "https://drive.google.com/file/d/1wLYd8N3lQbZnI4BQj3h49qebVM5Qpa2k/view?usp=drive_link",
    "PYQ (2025-I) Set 38": "https://drive.google.com/file/d/1qTrGM8k31YgXGxhwas01xmimqCB94P9k/view?usp=drive_link",
    "PYQ (2025-II) Set 39": "https://drive.google.com/file/d/1yNgYYrwei9Chq4gQZzob-BC1nJ8koxic/view?usp=drive_link",

  };

  // Convert the object into the array structure the UI needs
  const pyqList = Object.entries(pyqData).map(([title, pdfPath], index) => {
    const yearMatch = title.match(/\((\d{4})/);
    const year = yearMatch ? yearMatch[1] : "Unknown";
    const theme = themes[index % themes.length];

    return {
      id: `NDA-GAT-S${index + 1}`,
      title: title,
      year: year,
      pdf: pdfPath,
      ...theme,
    };
  });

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
      <div className="fixed inset-0 pointer-events-none z-0">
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
            className="px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-indigo-100 dark:border-indigo-900/30 shadow-sm"
          >
            GAT Intel Archive
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-4"
          >
            NDA GAT <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-indigo-500 opacity-30 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-500 to-purple-600">PYQ Vault</span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Practice real NDA exam questions from 2006 to 2026 and strengthen your preparation.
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
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-red-500 transition-colors" 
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
                <div className="relative h-[300px] overflow-hidden rounded-[2.5rem] border-[3px] border-black dark:border-white bg-white/80 dark:bg-gray-900/90 backdrop-blur-md p-7 flex flex-col transition-all duration-300 group-hover:border-indigo-500">
                  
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
                        NDA GAT Question Paper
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
            className="fixed inset-0 z-[100] flex items-center justify-center origin-bottom bg-indigo-600"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-white p-10"
            >
              <div className="text-[10rem] font-black mb-2 italic opacity-20 leading-none">PDF</div>
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">Opening Pdf...</h2>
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

export default NDAGatPYQ;