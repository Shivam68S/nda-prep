import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FaSearch, 
  FaFilePdf, 
  FaDownload, 
  FaLanguage,
  FaAtom,
  FaFlask,
  FaDna,
  FaLandmark,
  FaGlobe,
  FaBalanceScale
} from "react-icons/fa";

// ============================================================
// 🛠️ DEVELOPER CONFIG — GAT Subjects Data
// ============================================================
const SUBJECT_DATA = [
  { 
    id: "english", 
    label: "English", 
    desc: "Grammar · Comprehension · Vocabulary", 
    pdfUrl: "https://drive.google.com/file/d/18tItIGxbJCJpkG0uG3EMQftdZ3gyfixP/view?usp=drive_link", 
    icon: FaLanguage 
  },
  { 
    id: "physics", 
    label: "Physics", 
    desc: "Mechanics · Optics · Thermodynamics", 
    pdfUrl: "https://drive.google.com/file/d/176CCIc_TIuJ-ef0uYOTaZ8dqocAfRX_t/view?usp=drive_link", 
    icon: FaAtom 
  },
  { 
    id: "chemistry", 
    label: "Chemistry", 
    desc: "Physical · Organic · Inorganic", 
    pdfUrl: "https://drive.google.com/file/d/1W1ovYvE97dDrF7k91Jto1C_4RBPInNwU/view?usp=drive_link", 
    icon: FaFlask 
  },
  { 
    id: "biology", 
    label: "Biology", 
    desc: "Botany · Zoology · Human Physiology", 
    pdfUrl: "https://drive.google.com/file/d/1XD-uzYbKoR3FdzLG2x_9rbHwPNaaHp36/view?usp=drive_link", 
    icon: FaDna 
  },
  { 
    id: "history", 
    label: "History", 
    desc: "Ancient · Medieval · Modern India", 
    pdfUrl: "https://drive.google.com/file/d/1dkwSyRY2PzZHaKHaEn8_ToSRDxXGUhJQ/view?usp=drive_link", 
    icon: FaLandmark 
  },
  { 
    id: "geography", 
    label: "Geography", 
    desc: "Physical · Indian · World Geography", 
    pdfUrl: "https://drive.google.com/file/d/1Iv1CiBQnpFUCz1nEbi6r2NQep3Z04Zgf/view?usp=drive_link", 
    icon: FaGlobe 
  },
  { 
    id: "civics", 
    label: "Civics", 
    desc: "Constitution · Governance · Rights", 
    pdfUrl: "https://drive.google.com/file/d/1Hb6a6ek5KNGaE4s9IskzbuhXzdTzQylm/view?usp=drive_link", 
    icon: FaBalanceScale 
  },
];
// ============================================================

// ============================================================
// 🏠 Main Component
// ============================================================
function NDAGATPractice() {
  const [search, setSearch] = useState("");

  const filteredSubjects = SUBJECT_DATA.filter((subject) =>
    subject.label.toLowerCase().includes(search.toLowerCase())
  );

  // Redirects directly to the PDF in a new tab/viewer
  const openPdfNatively = (pdfUrl) => {
    if (pdfUrl && !pdfUrl.includes("REPLACE")) {
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleViewPDF = (e, pdfUrl) => {
    e.stopPropagation();
    openPdfNatively(pdfUrl);
  };

  // Triggers browser download
  const handleDownloadPDF = (e, pdfUrl, subjectName) => {
    e.stopPropagation();
    if (!pdfUrl || pdfUrl.includes("REPLACE")) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = `${subjectName.replace(/\s+/g, "_")}_NDA_GAT.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-gray-950 dark:via-gray-900 dark:to-black pt-40 md:pt-32 pb-28 px-6 font-sans">

        {/* ===== Background Glow Orbs ===== */}
        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-blue-500/30 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/30 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[350px] h-[350px] bg-indigo-400/20 blur-[140px] rounded-full pointer-events-none" />

        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full flex flex-col items-center justify-center text-center mb-16 relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent pb-2 text-center w-full">
            NDA GAT Practice
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg mt-5 max-w-xl mx-auto text-center w-full">
            Select a subject to start solving NDA level General Ability Test questions.
          </p>
        </motion.div>

        {/* ===== Search Bar ===== */}
        <div className="max-w-xl mx-auto mb-16 relative z-10">
          <div className="flex items-center gap-3 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-4 shadow-lg">
            <FaSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search subjects..."
              className="bg-transparent outline-none w-full text-gray-700 dark:text-white"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* ===== Subjects Grid ===== */}
        <div className="max-w-7xl mx-auto grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 relative z-10">
          {filteredSubjects.map((subject, index) => {
            const hasPDF = Boolean(subject.pdfUrl && !subject.pdfUrl.includes("REPLACE"));
            const Icon = subject.icon;

            return (
              <motion.div
                key={subject.id}
                whileHover={{ scale: 1.03, y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group cursor-pointer"
                onClick={() => hasPDF && openPdfNatively(subject.pdfUrl)}
              >
                <div className="relative h-full flex flex-col backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-[2px] border-white/40 dark:border-gray-700 rounded-3xl p-7 shadow-xl overflow-hidden transition duration-500">

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-br from-blue-500 to-purple-500 transition duration-500 pointer-events-none" />

                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-bold shadow-md mb-5 group-hover:scale-110 transition shrink-0">
                    {index + 1}
                  </div>

                  <Icon className="text-indigo-500 text-2xl mb-3 shrink-0" />

                  <h2 className="text-xl font-bold text-gray-800 dark:text-white leading-snug">
                    {subject.label}
                  </h2>

                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 flex-grow">
                    {subject.desc}
                  </p>

                  {hasPDF ? (
                    <div className="mt-4 flex items-center gap-1 text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-wide">
                      <FaFilePdf className="text-sm" />
                      <span>PDF Available</span>
                    </div>
                  ) : (
                    <div className="mt-4 flex items-center gap-1 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                      <FaFilePdf className="text-sm" />
                      <span>No PDF yet</span>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={(e) => handleViewPDF(e, subject.pdfUrl)}
                      disabled={!hasPDF}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold transition
                        ${hasPDF
                          ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-200 dark:hover:bg-indigo-800/60"
                          : "bg-gray-100 dark:bg-gray-700/40 text-gray-400 cursor-not-allowed"
                        }`}
                    >
                      <FaFilePdf />
                      View
                    </button>

                    <button
                      onClick={(e) => handleDownloadPDF(e, subject.pdfUrl, subject.label)}
                      disabled={!hasPDF}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold transition
                        ${hasPDF
                          ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800/60"
                          : "bg-gray-100 dark:bg-gray-700/40 text-gray-400 cursor-not-allowed"
                        }`}
                    >
                      <FaDownload />
                      Download
                    </button>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (hasPDF) openPdfNatively(subject.pdfUrl);
                    }}
                    className="mt-5 text-indigo-600 dark:text-indigo-400 font-bold group-hover:text-indigo-800 dark:group-hover:text-indigo-300 transition text-left"
                  >
                    Start Practice →
                  </button>

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-tr from-transparent via-white/30 to-transparent transition duration-700 pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-24 text-center text-sm text-gray-500 dark:text-gray-400 relative z-10 font-semibold">
          © 2025 NDA GAT Practice Portal · Designed for Aspirants
        </div>
      </div>
    </>
  );
}

export default NDAGATPractice;