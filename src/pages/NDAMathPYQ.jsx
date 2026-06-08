import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaSearch, FaFilePdf, FaArrowRight, FaTimes, 
  FaStar, FaRegStar, FaCheckCircle, FaRegCircle 
} from "react-icons/fa";

const NDAMathPYQ = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [launchingItem, setLaunchingItem] = useState(null);
  
  // Local Storage States
  const [status, setStatus] = useState({});
  const [important, setImportant] = useState({});

  useEffect(() => {
    const savedStatus = JSON.parse(localStorage.getItem("pyqStatusMath")) || {};
    const savedImportant = JSON.parse(localStorage.getItem("pyqImportantMath")) || {};
    setStatus(savedStatus);
    setImportant(savedImportant);
  }, []);

  const toggleAttempted = (pyq) => {
    const newStatus = status[pyq] === "attempted" ? "notAttempted" : "attempted";
    const updated = { ...status, [pyq]: newStatus };
    setStatus(updated);
    localStorage.setItem("pyqStatusMath", JSON.stringify(updated));
  };

  const toggleImportant = (pyq) => {
    const updated = { ...important, [pyq]: !important[pyq] };
    setImportant(updated);
    localStorage.setItem("pyqImportantMath", JSON.stringify(updated));
  };

  // Upgraded themes focusing on borders and icons
  const themes = [
    { borderColor: "border-cyan-500", iconColor: "text-cyan-500", badgeColor: "text-cyan-600 dark:text-cyan-400", glow: "rgba(6, 182, 212, 0.4)", overlay: "bg-cyan-600" },
    { borderColor: "border-indigo-500", iconColor: "text-indigo-500", badgeColor: "text-indigo-600 dark:text-indigo-400", glow: "rgba(99, 102, 241, 0.4)", overlay: "bg-indigo-600" },
    { borderColor: "border-emerald-500", iconColor: "text-emerald-500", badgeColor: "text-emerald-600 dark:text-emerald-400", glow: "rgba(16, 185, 129, 0.4)", overlay: "bg-emerald-600" },
    { borderColor: "border-rose-500", iconColor: "text-rose-500", badgeColor: "text-rose-600 dark:text-rose-400", glow: "rgba(244, 63, 94, 0.4)", overlay: "bg-rose-600" },
    { borderColor: "border-orange-500", iconColor: "text-orange-500", badgeColor: "text-orange-600 dark:text-orange-400", glow: "rgba(245, 158, 11, 0.4)", overlay: "bg-orange-600" },
    { borderColor: "border-fuchsia-500", iconColor: "text-fuchsia-500", badgeColor: "text-fuchsia-600 dark:text-fuchsia-400", glow: "rgba(168, 85, 247, 0.4)", overlay: "bg-fuchsia-600" },
    { borderColor: "border-blue-500", iconColor: "text-blue-500", badgeColor: "text-blue-600 dark:text-blue-400", glow: "rgba(59, 130, 246, 0.4)", overlay: "bg-blue-600" },
  ];

  // Explicit Key-Value dictionary
  const pyqData = {
    "PYQ (2006-I) Set 1": "https://drive.google.com/file/d/1ckgq1W_MIm8XIwzCBsX2JXp0x63NFo8W/view?usp=drive_link",
    "PYQ (2006-II) Set 2": "https://drive.google.com/file/d/1X8KhIcA6QJhADbcjuy7cDEtAK8owzC2y/view?usp=drive_link",
    "PYQ (2007-I) Set 3": "https://drive.google.com/file/d/1jHrACtH2wdMdaWFyjZn702jW2szeQ1os/view?usp=drive_link",
    "PYQ (2007-II) Set 4": "https://drive.google.com/file/d/1d2LHUvP-seVagKbxJLP3zqYBKGhiisdu/view?usp=drive_link",
    "PYQ (2008-I) Set 5": "https://drive.google.com/file/d/1D5pRHT_iE9aJhUVWEQF0E64_L_nESsMs/view?usp=drive_link",
    "PYQ (2008-II) Set 6": "https://drive.google.com/file/d/1bwQ5-tZFN8HKImX1s0-qK8gPaoJUJkvO/view?usp=drive_link",
    "PYQ (2009-I) Set 7": "https://drive.google.com/file/d/1DG9BtGIOw_7QVVwRN1JtqNo_FxVcjkjo/view?usp=drive_link",
    "PYQ (2009-II) Set 8": "https://drive.google.com/file/d/1jwopIUi7SjvspB5BK38d3MbhQJHTGzqW/view?usp=drive_link",
    "PYQ (2010-I) Set 9": "https://drive.google.com/file/d/1a0OXnIjmoKPS8IzroZwhEf3gf07QKH1H/view?usp=drive_link",
    "PYQ (2010-II) Set 10": "https://drive.google.com/file/d/12Rxgkw8WWz8UZRoaorIBpm20hrgwyHY3/view?usp=drive_link",
    "PYQ (2011-I) Set 11": "https://drive.google.com/file/d/1rGVCY4BYz8oqSyP3byWi0uFgeVrPPxvb/view?usp=drive_link",
    "PYQ (2011-II) Set 12": "https://drive.google.com/file/d/1AhONbVu04OR_sBmJ15d9o_9VYk0MwME_/view?usp=drive_link",
    "PYQ (2012-I) Set 13": "https://drive.google.com/file/d/1CLBVhjvGoOMrbtjUdX8C3FMsPzZo5iHW/view?usp=drive_link",
    "PYQ (2012-II) Set 14": "https://drive.google.com/file/d/1nPlixGQ6IaiDJp6ndooeVUOYppAAlIQf/view?usp=drive_link",
    "PYQ (2013-I) Set 15": "https://drive.google.com/file/d/1H2LRMXNsJGvUuvlT-1EJt2toiAmrQHwg/view?usp=drive_link",
    "PYQ (2013-II) Set 16": "https://drive.google.com/file/d/1dTXoaTyF0zGvOR_InX_G4gmE6u6ouHBA/view?usp=drive_link",
    "PYQ (2014-I) Set 17": "https://drive.google.com/file/d/1ySMqkUkrpJ0qSwA49dC40p9UQYaHbYzB/view?usp=drive_link",
    "PYQ (2014-II) Set 18": "https://drive.google.com/file/d/1QNcw_2KtIqtbsFdmkQZrV4H6rcqxPY_R/view?usp=drive_link",
    "PYQ (2015-I) Set 19": "https://drive.google.com/file/d/1RH9mRpvRYJYTsktXcZkeXZ-FjCUXy_DK/view?usp=drive_link",
    "PYQ (2015-II) Set 20": "https://drive.google.com/file/d/1R1L5jJNsr4rm2kc3eIt_h-8ohpIcyf8G/view?usp=drive_link",
    "PYQ (2016-I) Set 21": "https://drive.google.com/file/d/1683vuxZyOjIeIHGaHhqWFeuE2QK6eFdP/view?usp=drive_link",
    "PYQ (2016-II) Set 22": "https://drive.google.com/file/d/13hH0Iv-3JXNjd8-4cfJgb4l2OR8Stg8S/view?usp=drive_link",
    "PYQ (2017-I) Set 23": "https://drive.google.com/file/d/1R5T8LJTCExiWQdxI27p7aTBVKefoVYuR/view?usp=drive_link",
    "PYQ (2017-II) Set 24": "https://drive.google.com/file/d/1dSkRJB4eAzWxfmzRw3mOFOdBzELS_ERq/view?usp=drive_link",
    "PYQ (2018-I) Set 25": "https://drive.google.com/file/d/19BjiBDEX0lX6758QC67DG3iHqAW3-uo4/view?usp=drive_link",
    "PYQ (2018-II) Set 26": "https://drive.google.com/file/d/18SR6okZD93FZPCIeofWwLJZeAWziSFK-/view?usp=drive_link",
    "PYQ (2019-I) Set 27": "https://drive.google.com/file/d/1jJmtXN_8xAuXcFP7hbl1yaHe-8pT668w/view?usp=drive_link",
    "PYQ (2019-II) Set 28": "https://drive.google.com/file/d/11Cy4UDn1p2wD7Sjp_D4_ypRBfZVmYTqA/view?usp=drive_link",
    "PYQ (2020-I) Set 29": "https://drive.google.com/file/d/1S4IaHRvonf2Tk39FF-GXvON5rGLtRs7o/view?usp=drive_link",
    "PYQ (2021-I) Set 30": "https://drive.google.com/file/d/17ntV48XJrMOBkrXCcwrpeF_JzGCLw3_A/view?usp=drive_link",
    "PYQ (2021-II) Set 31": "https://drive.google.com/file/d/1wKaUQ14OAIxfyO8Bcqx79zUxjqhRRKHq/view?usp=drive_link",
    "PYQ (2022-I) Set 32": "https://drive.google.com/file/d/1tlakKZkxvogFy-5Aef8ENASuinsfE0cH/view?usp=drive_link",
    "PYQ (2022-II) Set 33": "https://drive.google.com/file/d/1AxUidr3oEyQ9y636g_h73bXlIO7iL9ci/view?usp=drive_link",
    "PYQ (2023-I) Set 34": "https://drive.google.com/file/d/1DCreO_kfP_3cGTIV6HeauyW1xCDn3xT0/view?usp=drive_link",
    "PYQ (2023-II) Set 35": "https://drive.google.com/file/d/1DwfWUmdNUyu3Nzcn6CtXs3VF1NrgVveD/view?usp=drive_link",
    "PYQ (2024-I) Set 36": "https://drive.google.com/file/d/1Hz2FdcW7VHHVcs2DB6NF298WqqGJBvnv/view?usp=drive_link",
    "PYQ (2024-II) Set 37": "https://drive.google.com/file/d/1QmVtZWRjJ3iKMXKlBCnwANAzSop_cHWf/view?usp=drive_link",
    "PYQ (2025-I) Set 38": "https://drive.google.com/file/d/1lw2CfiQI2LVhjHYmk-4oSx7VRtZ0E2u2/view?usp=drive_link",
    "PYQ (2025-II) Set 39": "https://drive.google.com/file/d/135tvnSXc4hfiFJzw_ACzfcpnh5jsgFEC/view?usp=drive_link",
  };

  // Convert the object into the array structure the UI needs
  const pyqList = Object.entries(pyqData).map(([title, pdfPath], index) => {
    const yearMatch = title.match(/\((\d{4})/);
    const year = yearMatch ? yearMatch[1] : "Unknown";
    const theme = themes[index % themes.length];

    return {
      id: `NDA-MATH-S${index + 1}`,
      rawTitle: title,
      title: title,
      year: year,
      pdf: pdfPath,
      hasPDF: !!pdfPath,
      ...theme,
    };
  });

  const filtered = pyqList.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) || 
    item.year.includes(search)
  );

  const handleOpenPdf = (item) => {
    if (!item.hasPDF) {
      alert("PDF not available yet for: " + item.title);
      return;
    }
    setLaunchingItem(item);
    setTimeout(() => {
      window.open(item.pdf, "_blank", "noopener,noreferrer");
      setLaunchingItem(null);
    }, 1200);
  };

  return (
    <div 
      className="min-h-screen w-full relative overflow-x-hidden bg-[#fdfaff] dark:bg-[#030005] flex flex-col items-center py-16 px-6 transition-colors duration-700"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}
    >
      
      {/* --- MESH BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-60 dark:opacity-30" 
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, #ecfeff 0px, transparent 50%), 
              radial-gradient(at 100% 0%, #eff6ff 0px, transparent 50%),
              radial-gradient(at 100% 100%, #e0e7ff 0px, transparent 50%),
              radial-gradient(at 0% 100%, #f0fdfa 0px, transparent 50%),
              radial-gradient(at 50% 50%, #ffffff 0px, transparent 100%)
            `
          }} 
        />
        <div className="absolute inset-0 bg-[radial-gradient(#67e8f9_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] contrast-125" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        
        {/* --- CENTERED GLOWING HEADER --- */}
        <header className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 text-[10px] font-black tracking-[0.3em] uppercase mb-6 inline-block border border-violet-100 dark:border-violet-900/30 shadow-sm"
          >
            Mathematics Intel Archive
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-4"
          >
            NDA Math <span className="relative">
              <span className="absolute inset-0 blur-3xl bg-violet-500 opacity-30 animate-pulse"></span>
              {/* Updated Heading Color to Purpleish Blue */}
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600">PYQ Vault</span>
            </span>
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium max-w-xl mx-auto tracking-tight">
            Practice real NDA Mathematics questions and track your progress.
          </p>
        </header>

        {/* --- TACTICAL SEARCH BAR --- */}
        <div className="w-full max-w-md mb-16 relative">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by year or set..."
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
            {filtered.map((item, index) => {
              const isAttempted = status[item.rawTitle] === "attempted";
              const isImportant = important[item.rawTitle];

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: Math.min(index * 0.03, 0.5) }}
                  whileHover={{ y: -8, boxShadow: `0 10px 40px -10px ${item.glow}` }}
                  whileTap={{ scale: 1.02 }}
                  className="group relative cursor-pointer"
                  onClick={() => handleOpenPdf(item)}
                >
                  {/* Tactical Glassmorphic Card with Colored Border */}
                  <div className={`relative h-[300px] overflow-hidden rounded-[2.5rem] border-[3px] transition-all duration-300 p-7 flex flex-col bg-white/80 dark:bg-gray-900/90 ${item.borderColor}`}
                  >
                    
                    {/* ID WATERMARK */}
                    <div className="absolute -bottom-4 -right-2 pointer-events-none select-none z-0">
                      <span className="text-7xl font-black opacity-[0.04] dark:opacity-[0.08] italic leading-none uppercase text-gray-900 dark:text-white">
                        {item.year}
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-col h-full">
                      {/* Top Row: Colored Icon & Star */}
                      <div className="flex justify-between items-start mb-6">
                        <div className={`w-12 h-12 rounded-2xl bg-white dark:bg-gray-800 flex items-center justify-center text-xl shadow-md transition-transform group-hover:rotate-12 border-2 ${item.borderColor} ${item.iconColor}`}>
                          <FaFilePdf />
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleImportant(item.rawTitle); }}
                          className="p-2 transition-transform hover:scale-125 z-20"
                        >
                          {isImportant ? (
                            <FaStar className="text-yellow-400 text-2xl drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]" />
                          ) : (
                            <FaRegStar className="text-gray-300 dark:text-gray-600 hover:text-yellow-400 text-2xl transition-colors" />
                          )}
                        </button>
                      </div>

                      <div className="mb-4">
                        <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${item.badgeColor}`}>
                          Year {item.year}
                        </h3>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
                          {item.title}
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">
                          NDA Mathematics Paper
                        </p>
                      </div>

                      {/* Bottom Row: Actions */}
                      <div className="mt-auto flex justify-between items-center z-20">
                        {/* Open PDF Button */}
                        <div className={`h-8 px-4 rounded-xl flex items-center gap-2 transition-all duration-500 overflow-hidden shadow-sm group-hover:pr-6
                          ${item.hasPDF ? 'bg-black dark:bg-white text-white dark:text-black' : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed'}`}>
                           <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">
                             {item.hasPDF ? "Open" : "Missing"}
                           </span>
                           {item.hasPDF && (
                             <motion.div className="transition-transform duration-300 group-hover:translate-x-1">
                               <FaArrowRight className="text-[8px]" />
                             </motion.div>
                           )}
                        </div>

                        {/* Toggle Attempted Button */}
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleAttempted(item.rawTitle); }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border
                            ${isAttempted 
                              ? 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800' 
                              : 'bg-gray-100 text-gray-500 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                        >
                          {isAttempted ? <FaCheckCircle className="text-sm"/> : <FaRegCircle className="text-sm"/>}
                          {isAttempted ? "Cleared" : "Mark"}
                        </button>
                      </div>
                    </div>

                    {/* Light Sweep */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
                  </div>
                </motion.div>
              );
            })}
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
        {launchingItem && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className={`fixed inset-0 z-[100] flex items-center justify-center origin-bottom ${launchingItem.overlay}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-white p-10"
            >
              <div className="text-[10rem] font-black mb-2 italic opacity-20 leading-none">PDF</div>
              <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">Fetching Intelligence...</h2>
              <div className="mt-10 w-48 h-1 bg-white/30 mx-auto rounded-full overflow-hidden">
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
    </div>
  );
};

export default NDAMathPYQ;