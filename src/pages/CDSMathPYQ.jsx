import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaFilePdf, FaStar, FaRegStar, FaCheckCircle, 
  FaTimesCircle, FaSearch, FaArrowRight, FaShieldAlt 
} from "react-icons/fa";

const CDSMathPYQ = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState({});
  const [important, setImportant] = useState({});
  const [isLaunching, setIsLaunching] = useState(null);

  // --- MULTI-COLOR TACTICAL THEMES ---
  const cardThemes = [
    { id: 'blue', color: "from-blue-600 to-blue-800", accent: "text-blue-500", glow: "rgba(37, 99, 235, 0.6)", launch: "bg-blue-600" },
    { id: 'emerald', color: "from-emerald-500 to-teal-700", accent: "text-emerald-500", glow: "rgba(16, 185, 129, 0.6)", launch: "bg-emerald-600" },
    { id: 'violet', color: "from-violet-600 to-indigo-800", accent: "text-violet-500", glow: "rgba(139, 92, 246, 0.6)", launch: "bg-violet-600" },
    { id: 'teal', color: "from-teal-400 to-cyan-600", accent: "text-teal-500", glow: "rgba(20, 184, 166, 0.6)", launch: "bg-teal-500" },
    { id: 'indigo', color: "from-indigo-500 to-blue-900", accent: "text-indigo-500", glow: "rgba(79, 70, 229, 0.6)", launch: "bg-indigo-700" },
    { id: 'cyan', color: "from-cyan-500 to-blue-600", accent: "text-cyan-500", glow: "rgba(6, 182, 212, 0.6)", launch: "bg-cyan-600" },
  ];

  const pyqList = [
    "PYQ (2015-I) Set 1","PYQ (2015-II) Set 2",
    "PYQ (2016-I) Set 3","PYQ (2016-II) Set 4","PYQ (2017-I) Set 5","PYQ (2017-II) Set 6",
    "PYQ (2018-I) Set 7","PYQ (2018-II) Set 8","PYQ (2019-I) Set 9","PYQ (2019-II) Set 10",
    "PYQ (2020-I) Set 11","PYQ (2020-II) Set 12","PYQ (2021-I) Set 13","PYQ (2021-II) Set 14",
    "PYQ (2022-I) Set 15","PYQ (2022-II) Set 16","PYQ (2023-I) Set 17","PYQ (2023-II) Set 18",
    "PYQ (2024-I) Set 19","PYQ (2024-II) Set 20","PYQ (2025-I) Set 21","PYQ (2025-II) Set 22",
  ];

  const pyqPDFs = {

    "PYQ (2015-I) Set 1":"https://drive.google.com/file/d/1UsHASrXW2xVQW9mLoosKe4ZjGtlT1aJg/view?usp=drive_link",
    "PYQ (2015-II) Set 2":"https://drive.google.com/file/d/1vI3uXWJF8Qfq7uvVXhJ_HYF7mtgl7Snk/view?usp=drive_link",
    "PYQ (2016-I) Set 3":"https://drive.google.com/file/d/12Ib_MMuTFRGaFOiXhx6pB20OqLTtEBEt/view?usp=drive_link",
    "PYQ (2016-II) Set 4":"https://drive.google.com/file/d/1kegyWPw-iGY30HcIYO3qjCXq9ks5vu5N/view?usp=drive_link",
    "PYQ (2017-I) Set 5":"https://drive.google.com/file/d/1SQfK62N9RbQn_ug9qhh9mYFy7FPTk_w3/view?usp=drive_link",
    "PYQ (2017-II) Set 6":"https://drive.google.com/file/d/1y7izKJL28E_h2Z67B6DgbVxJEc_YaS9N/view?usp=drive_link",
    "PYQ (2018-I) Set 7":"https://drive.google.com/file/d/1qRPIDBi6ZK0Fm62SeCmxYdP7WlMSpDcG/view?usp=drive_link",
    "PYQ (2018-II) Set 8":"https://drive.google.com/file/d/1rAhsSnjtAmpJgf67d8M0Zs8xxZgslKTK/view?usp=drive_link",
    "PYQ (2019-I) Set 9":"https://drive.google.com/file/d/1b0rLkVe3ihGFkzQuuuF33QNRV6vI4kS8/view?usp=drive_link",
    "PYQ (2019-II) Set 10": "https://drive.google.com/file/d/1JB85mvjqjljxtmS0bQ9Egms-uJDn3rOz/view?usp=drive_link",
    "PYQ (2020-I) Set 11": "https://drive.google.com/file/d/11RzUY_mCe59PNclm1CtGYU8W-BUebU80/view?usp=drive_link",
    "PYQ (2020-II) Set 12": "https://drive.google.com/file/d/1Vsqh-wlFeEQIMKx-g2iErl9NXceNd8zL/view?usp=drive_link",
    "PYQ (2021-I) Set 13": "https://drive.google.com/file/d/1cksX06jCbAxYINWapC3zRs4GEwANVy6r/view?usp=drive_link",
    "PYQ (2021-II) Set 14": "https://drive.google.com/file/d/1xkuRzxQ10ELwzfRDnwbLr65_tt71eip4/view?usp=drive_link",
    "PYQ (2022-I) Set 15": "https://drive.google.com/file/d/1glF8N5X8j63X361YnRi5CMZsc5-XL6cT/view?usp=drive_link",
    "PYQ (2022-II) Set 16": "https://drive.google.com/file/d/1mvc3kuWkm9KMxqED9tka_e_Qt3YXb2M-/view?usp=drive_link",
    "PYQ (2023-I) Set 17": "https://drive.google.com/file/d/1xHyWiusjiFS_THJ4WvlgWzNt-nvUECjy/view?usp=drive_link",
    "PYQ (2023-II) Set 18": "https://drive.google.com/file/d/1dskTrVWCwxdi6H0N1dbDQOJdcP80TSzM/view?usp=drive_link",
    "PYQ (2024-I) Set 19": "https://drive.google.com/file/d/1l1Wsq9ESA4zMomTMhZ6MbSs8brFRJMog/view?usp=drive_link",
    "PYQ (2024-II) Set 20": "https://drive.google.com/file/d/14F_t4VpSqZ1X5GKL4pYpGJ5tw56NmQHR/view?usp=drive_link",
    "PYQ (2025-I) Set 21": "https://drive.google.com/file/d/1Y-F7wthxO1ijRp5LbvyHavCql_awjKVn/view?usp=drive_link",
    "PYQ (2025-II) Set 22": "https://drive.google.com/file/d/1O_uqlAiQse96NIpXQU8319Dc1Vy9nvkY/view?usp=drive_link",

  };

  useEffect(() => {
    const savedStatus = JSON.parse(localStorage.getItem("pyqStatus")) || {};
    const savedImportant = JSON.parse(localStorage.getItem("pyqImportant")) || {};
    setStatus(savedStatus);
    setImportant(savedImportant);
  }, []);

  const toggleAttempted = (pyq) => {
    const newStatus = status[pyq] === "attempted" ? "notAttempted" : "attempted";
    const updated = { ...status, [pyq]: newStatus };
    setStatus(updated);
    localStorage.setItem("pyqStatus", JSON.stringify(updated));
  };

  const toggleImportant = (pyq) => {
    const updated = { ...important, [pyq]: !important[pyq] };
    setImportant(updated);
    localStorage.setItem("pyqImportant", JSON.stringify(updated));
  };

  const openPDF = (pyq, theme) => {
    const pdfPath = pyqPDFs[pyq];
    if (pdfPath) {
      setIsLaunching({ id: pyq, bg: theme.launch });
      setTimeout(() => {
        window.open(pdfPath, "_blank", "noopener,noreferrer");
        setIsLaunching(null);
      }, 1100);
    } else {
      alert("Intelligence Data Encrypted. Coming Soon for: " + pyq);
    }
  };

  const filtered = pyqList.filter((pyq) =>
    pyq.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div 
      className="min-h-screen w-full relative overflow-x-hidden bg-[#f0f9ff] dark:bg-[#01040a] flex flex-col items-center py-16 px-6 transition-colors duration-700"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}
    >
      
      {/* --- PREMIUM INDIGO-BLUISH-GREEN MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-70 dark:opacity-40" 
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #e0f2fe 0px, transparent 50%), 
              radial-gradient(at 100% 0%, #d1fae5 0px, transparent 50%),
              radial-gradient(at 100% 100%, #1e1b4b 0px, transparent 60%),
              radial-gradient(at 0% 100%, #064e3b 0px, transparent 60%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `
          }} 
        />
        <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] contrast-150" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        
        {/* --- CENTERED TACTICAL HEADER --- */}
        <header className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-indigo-200 dark:border-indigo-800 shadow-sm"
          >
            Tactical Analysis Archive 2025
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-4"
          >
            Math <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-emerald-400 opacity-20 animate-pulse"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500">PYQ Vault</span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Deploy intelligence from 22 sets of UPSC standard mathematics papers.
          </p>
        </header>

        {/* --- SEARCH HUB --- */}
        <div className="w-full max-w-md mb-16 relative">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by year or set index..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-6 py-4 rounded-[20px] bg-white/80 dark:bg-gray-900/90 border-[2.5px] border-black dark:border-white focus:outline-none transition-all font-medium text-gray-800 dark:text-white shadow-2xl"
          />
        </div>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {filtered.map((pyq, index) => {
            // Cycle through different card themes
            const theme = cardThemes[index % cardThemes.length];
            const attempted = status[pyq] === "attempted";
            const isImportant = important[pyq];
            const hasPDF = !!pyqPDFs[pyq];

            return (
              <motion.div
                key={pyq}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ y: -12 }}
                whileTap={{ 
                  scale: 1.05, 
                  boxShadow: `0 0 60px -10px ${theme.glow}`,
                }}
                className="group relative cursor-pointer"
                onClick={() => openPDF(pyq, theme)}
              >
                {/* Tactical Card Body */}
                <div className={`relative h-[320px] overflow-hidden rounded-[2.5rem] border-[3px] bg-white/80 dark:bg-gray-900/95 backdrop-blur-md p-8 flex flex-col transition-all duration-300 
                  ${attempted ? 'border-emerald-500' : 'border-black dark:border-white'}`}>
                  
                  {/* Watermark Year */}
                  <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                    <span className="text-[10rem] font-black opacity-[0.04] dark:opacity-[0.07] italic leading-none uppercase text-gray-900 dark:text-white">
                      {pyq.match(/\d+/)}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-center mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${theme.color} flex items-center justify-center text-white text-2xl shadow-xl transition-transform group-hover:rotate-12`}>
                        <FaFilePdf />
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleImportant(pyq); }}
                        className="text-2xl transition-transform active:scale-150"
                      >
                        {isImportant ? <FaStar className="text-yellow-400" /> : <FaRegStar className="text-gray-300 hover:text-yellow-400" />}
                      </button>
                    </div>

                    <div className="mb-6">
                      <h3 className={`text-[10px] font-black uppercase tracking-[0.25em] mb-1 ${theme.accent}`}>
                        Data Segment
                      </h3>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
                        {pyq}
                      </h2>
                      <div className="flex items-center gap-2">
                        {attempted ? <FaCheckCircle className="text-emerald-500" /> : <FaShieldAlt className="text-gray-300" />}
                        <span className={`text-[9px] font-black uppercase tracking-widest ${attempted ? 'text-emerald-500' : 'text-gray-400'}`}>
                          {attempted ? 'Intelligence Decrypted' : 'Encrypted Set'}
                        </span>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-auto flex items-center justify-between">
                      {/* Compact Magnetic Button */}
                      <div 
                        className="h-9 px-5 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center gap-2 transition-all duration-500 overflow-hidden shadow-lg group-hover:pr-8 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white"
                      >
                         <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Launch Data</span>
                         <motion.div className="transition-transform duration-300 group-hover:translate-x-1">
                           <FaArrowRight className="text-[9px]" />
                         </motion.div>
                      </div>

                      {/* Status Checkbox */}
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleAttempted(pyq); }}
                        className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-lg border-2 transition-all
                          ${attempted ? 'border-emerald-500 text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' : 'border-gray-200 dark:border-gray-800 text-gray-400 hover:text-black dark:hover:text-white'}`}
                      >
                        {attempted ? 'Mastered' : 'Mark Done'}
                      </button>
                    </div>
                  </div>

                  {/* Light Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* --- THEMED FULL-SCREEN OVERLAY --- */}
      <AnimatePresence>
        {isLaunching && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom ${isLaunching.bg}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-white"
            >
              <div className="text-[12rem] font-black mb-2 italic opacity-20 leading-none tracking-tighter">DATA</div>
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">Establishing Secure Link...</h2>
              <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em]">Fetching Intelligence: {isLaunching.id}</p>
              <div className="mt-10 w-48 h-1 bg-white/20 mx-auto rounded-full overflow-hidden">
                <motion.div 
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="w-full h-full bg-white shadow-[0_0_20px_white]" 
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

export default CDSMathPYQ;