import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaBookOpen, FaFilePdf, FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// ============================================================
// 🛠️ DEVELOPER CONFIG — Add PDF paths/URLs for each chapter
// ============================================================
const chapterPDFs = {
  "Sets": "https://drive.google.com/file/d/1SbNPQnS6GAuTirU_5Ek9BUpFs_yZ8t2L/view?usp=drive_link",
  "Functions": "https://drive.google.com/file/d/1uOL0Et8g_MAYBTaVKMq4cSYq4kXQPlqG/view?usp=drive_link",
  "Trigonometry": "https://drive.google.com/file/d/17VYX1l-_iudaCG_lv6ZXP2Kv1Aph3_K6/view?usp=drive_link",
  "Quadratic Equations": "https://drive.google.com/file/d/17rnk112B7gy8xlngDfFpo_Xx84YCyT1v/view?usp=drive_link",
  "Matrices": "https://drive.google.com/file/d/1BMNc8vKixBZM5WQ9Joo2NSdoy5HlZhpX/view?usp=drive_link",
  "Determinants": "https://drive.google.com/file/d/109BujTftOQt3NkVC8b6yAZzGw_txNZs2/view?usp=drive_link",
  "Complex Numbers": "https://drive.google.com/file/d/1kkDtpa_E3ZjUrajhvXFqtjGZEHeV_Qd-/view?usp=drive_link",
  "Permutation & Combination": "https://drive.google.com/file/d/1_CrKNynVo1KGnxj9a2jiqu3961ezmlDV/view?usp=drive_link",
  "Binomial Theorem": "https://drive.google.com/file/d/1N-AHA-rPKsNhP01-RQxlpZjue95CKgZd/view?usp=drive_link",
  "Sequence & Series": "https://drive.google.com/file/d/1HI19KlQYYHf0NkQmKKC0W7pVbHLAZGUL/view?usp=drive_link",
  "Limits": "https://drive.google.com/file/d/1RHQfvOiOTYpaHQnJJwfU9c5DE-YLx6ms/view?usp=drive_link",
  "Continuity & Differentiability": "https://drive.google.com/file/d/1hkJQziC4_XJH-TDaIYdJpyS8QEunqSn-/view?usp=drive_link",
  "Derivatives": "https://drive.google.com/file/d/1ZQfLRCzFXuhtZAyHxVkcnS55rnhRLPwx/view?usp=drive_link",
  "Applications of Derivatives": "https://drive.google.com/file/d/1PzjrFpfGXr_MOCwSyeXXZNFqU4d_eYud/view?usp=drive_link",
  "Maxima & Minima Important Results": "https://drive.google.com/file/d/1yPazz9brG7AJRt6efWYs2yosU2hCXnF9/view?usp=drive_link",
  "Indefinite Integration": "https://drive.google.com/file/d/1jQz2f11pRShBwsjzFjgF4VT3QLhqNIZX/view?usp=drive_link",
  "Definite Integration": "https://drive.google.com/file/d/1vA2JkZx95S0lkNoT4oAf_bAAWLhyi-tk/view?usp=drive_link",
  "Differential Equations": "https://drive.google.com/file/d/1rkzO4r467___CTLLDfUpxZU0drkAtzYw/view?usp=drive_link",
  "Vector Algebra": "https://drive.google.com/file/d/1A-52OrBzzaXVg4vPI3c2vs1-AdXXz2dy/view?usp=drive_link",
  "Straight Line": "https://drive.google.com/file/d/1dWT4wf26Ctmo6ZkiptfLfCV_0xn0Di1V/view?usp=drive_link",
  "3D Geometry": "https://drive.google.com/file/d/1ULqc987mAZnqcTxzNLWZXwucUJ71SNd0/view?usp=drive_link",
  "Probability": "https://drive.google.com/file/d/14CHtb-Ci2i8OHwBDgv15yJnrTZnWG0k5/view?usp=drive_link",
  "Statistics": "https://drive.google.com/file/d/1xk2ovBMGHPzhIHOk0kwyUa_ymz6tcGpi/view?usp=drive_link",
};
// ============================================================

// ============================================================
// 📄 PDF Viewer Modal
// ============================================================
function PDFModal({ pdfUrl, chapterName, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-6 py-3
          bg-gray-900 border-b border-gray-700 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <FaFilePdf className="text-red-400 text-xl" />
          <span className="text-white font-semibold text-lg">{chapterName}</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Open in new tab */}
          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg
              bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
          >
            <FaExternalLinkAlt />
            Open in New Tab
          </a>

          {/* Download */}
          <a
            href={pdfUrl}
            download={`${chapterName.replace(/\s+/g, "_")}_NDA.pdf`}
            className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg
              bg-green-600 hover:bg-green-700 text-white font-semibold transition"
          >
            <FaDownload />
            Download
          </a>

          {/* Close */}
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl font-bold transition ml-2"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {/* PDF iframe */}
      <div
        className="flex-1 w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
          title={chapterName}
          className="w-full h-full border-0"
        />
      </div>
    </motion.div>
  );
}


// ============================================================
// 🏠 Main Component
// ============================================================
function NDAMathPractice() {
  const [search, setSearch] = useState("");
  const [activePDF, setActivePDF] = useState(null); // { url, name }
  const navigate = useNavigate();

  const chapters = Object.keys(chapterPDFs);

  const filteredChapters = chapters.filter((chapter) =>
    chapter.toLowerCase().includes(search.toLowerCase())
  );

  // Open PDF in browser viewer (new tab) instead of in-page modal
  const openPdf = (pdfUrl, chapterName) => {
    if (pdfUrl) {
      // Open in a new tab so the browser's PDF viewer or user's PDF app handles it
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
      // Ensure any modal state is cleared
      setActivePDF(null);
    }
  };

  const handleViewPDF = (e, pdfUrl, chapterName) => {
    e.stopPropagation();
    openPdf(pdfUrl, chapterName);
  };
  
  useEffect(() => {
    window.history.replaceState({ view: "list" }, "");
    const handlePopState = () => setActivePDF(null);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Triggers browser download
  const handleDownloadPDF = (e, pdfUrl, chapterName) => {
    e.stopPropagation();
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = `${chapterName.replace(/\s+/g, "_")}_NDA.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* ===== PDF Modal (rendered outside main flow) ===== */}
      {activePDF && (
        <PDFModal
          pdfUrl={activePDF.url}
          chapterName={activePDF.name}
          onClose={() => window.history.back()}
        />
      )}

      <div className="min-h-screen relative overflow-hidden
        bg-gradient-to-br
        from-slate-100 via-blue-50 to-indigo-100
        dark:from-gray-950 dark:via-gray-900 dark:to-black
        py-28 px-6">

        {/* ===== Background Glow Orbs ===== */}
        <div className="absolute -top-20 -left-20 w-[400px] h-[400px]
          bg-blue-500/30 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px]
          bg-purple-500/30 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[350px] h-[350px]
          bg-indigo-400/20 blur-[140px] rounded-full pointer-events-none" />

        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold
            bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
            bg-clip-text text-transparent">
            NDA Mathematics Practice
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg mt-5 max-w-xl mx-auto">
            Select a chapter to start solving NDA level mathematics questions
          </p>
        </motion.div>

        {/* ===== Search Bar ===== */}
        <div className="max-w-xl mx-auto mb-16 relative z-10">
          <div className="flex items-center gap-3
            bg-white/70 dark:bg-gray-800/70
            backdrop-blur-xl
            border border-gray-200 dark:border-gray-700
            rounded-xl px-5 py-4 shadow-lg">
            <FaSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search chapter..."
              className="bg-transparent outline-none w-full text-gray-700 dark:text-white"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* ===== Chapters Grid ===== */}
        <div className="max-w-7xl mx-auto grid gap-10
          grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
          relative z-10">

          {filteredChapters.map((chapter, index) => {
            const pdfUrl = chapterPDFs[chapter];
            const hasPDF = Boolean(pdfUrl);

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="group cursor-pointer"
                // ✅ Clicking the whole card opens the PDF modal
                onClick={() => openPdf(pdfUrl, chapter)}
              >
                <div className="relative
                  backdrop-blur-xl
                  bg-white/70 dark:bg-gray-800/70
                  border-[2px] border-white/40 dark:border-gray-700
                  rounded-3xl p-7 shadow-xl overflow-hidden
                  transition duration-500">

                  {/* Hover Gradient */}
                  <div className="absolute inset-0 opacity-0
                    group-hover:opacity-20
                    bg-gradient-to-br from-blue-500 to-purple-500
                    transition duration-500 pointer-events-none" />

                  {/* Chapter Number */}
                  <div className="flex items-center justify-center
                    w-14 h-14 rounded-full
                    bg-gradient-to-r from-blue-600 to-indigo-600
                    text-white text-lg font-bold shadow-md mb-5
                    group-hover:scale-110 transition">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <FaBookOpen className="text-indigo-500 text-xl mb-3" />

                  {/* Title */}
                  <h2 className="text-lg font-semibold
                    text-gray-800 dark:text-white leading-snug">
                    {chapter}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                    Practice NDA-level questions from this chapter
                  </p>

                  {/* ===== PDF Badge ===== */}
                  {hasPDF ? (
                    <div className="mt-3 flex items-center gap-1
                      text-xs font-medium text-green-600 dark:text-green-400">
                      <FaFilePdf className="text-sm" />
                      <span>PDF Available</span>
                    </div>
                  ) : (
                    <div className="mt-3 flex items-center gap-1
                      text-xs font-medium text-gray-400 dark:text-gray-500">
                      <FaFilePdf className="text-sm" />
                      <span>No PDF yet</span>
                    </div>
                  )}

                  {/* ===== PDF Action Buttons ===== */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={(e) => handleViewPDF(e, pdfUrl, chapter)}
                      disabled={!hasPDF}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg
                        font-semibold transition
                        ${hasPDF
                          ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-200 dark:hover:bg-indigo-800/60"
                          : "bg-gray-100 dark:bg-gray-700/40 text-gray-400 cursor-not-allowed"
                        }`}>
                      <FaFilePdf />
                      View PDF
                    </button>

                    <button
                      onClick={(e) => handleDownloadPDF(e, pdfUrl, chapter)}
                      disabled={!hasPDF}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg
                        font-semibold transition
                        ${hasPDF
                          ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800/60"
                          : "bg-gray-100 dark:bg-gray-700/40 text-gray-400 cursor-not-allowed"
                        }`}>
                      <FaDownload />
                      Download
                    </button>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (hasPDF) openPdf(pdfUrl, chapter);
                    }}
                    className="mt-5 text-indigo-600 font-semibold
                      group-hover:text-indigo-800 transition">
                    Start Practice →
                  </button>

                  {/* Shine Effect */}
                  <div className="absolute inset-0 opacity-0
                    group-hover:opacity-100
                    bg-gradient-to-tr from-transparent via-white/30 to-transparent
                    transition duration-700 pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default NDAMathPractice;