import React from "react";
import Layout from "../components/Layout";
import { motion } from "framer-motion";
import {
  FaBookOpen, FaCalculator, FaGlobeAsia,
  FaLightbulb, FaRoute, FaYoutube, FaExternalLinkAlt
} from "react-icons/fa";

// ─────────────────────────────────────────────────────────────────────────────
//  DEVELOPER: Add your YouTube links below.
// ─────────────────────────────────────────────────────────────────────────────
const YOUTUBE_RESOURCES = [
  {
    title: "NDA Preparation Strategy",
    url: "https://youtu.be/XiE2TYIRXfY?si=WZUP2FhOZf9AJI98",
    description: "All important Points related to NDA Preparation",
    category: "Strategy",
    categoryColor: "from-purple-500 to-indigo-600",
    categoryTextColor: "text-purple-600 dark:text-purple-400",
    categoryBg: "bg-purple-100 dark:bg-purple-900/40",
  },
];
// ─────────────────────────────────────────────────────────────────────────────

function NDAWrittenGuide() {

  const sections = [
    {
      icon: <FaBookOpen size={26} />,
      title: "1. NDA Exam Pattern",
      points: [
        "Two papers are conducted in NDA written exam.",
        "Mathematics – 300 Marks",
        "General Ability Test – 600 Marks",
        "Total Marks – 900",
        "Negative Marking applicable."
      ],
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      icon: <FaCalculator size={26} />,
      title: "2. Mathematics Preparation Strategy",
      points: [
        "Focus on Probability, Permutation, Combination, Complex Numbers, Functions, Trigonometry, Statistics, Matrix and Determinants, Limits and Continuity, Differentiation, Vector, 3D Geometry.",
        "Practice Previous Year Questions regularly.",
        "Solve at least 50 questions daily.",
        "Revise formulas weekly.",
        "Each correct answer carries 2.5 marks.",
        "0.83 marks deducted for incorrect answer."
      ],
      gradient: "from-purple-500 to-indigo-600"
    },
    {
      icon: <FaGlobeAsia size={26} />,
      title: "3. General Ability Test Strategy",
      points: [
        "English tests grammar and vocabulary.",
        "Physics – 25 Questions (~100 Marks)",
        "Chemistry – 15 Questions (~60 Marks)",
        "Biology – 10 Questions (~40 Marks)",
        "History / Polity / Economics – 20 Questions",
        "Geography – 20 Questions",
        "Current Affairs – 10 Questions",
        "Read newspaper daily."
      ],
      gradient: "from-green-500 to-teal-600"
    },
    {
      icon: <FaLightbulb size={26} />,
      title: "4. Important Tips to Crack NDA",
      points: [
        "Maintain speed and accuracy.",
        "Attempt easy questions first.",
        "Avoid blind guessing due to negative marking.",
        "Practice full-length mock tests regularly."
      ],
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <FaRoute size={26} />,
      title: "5. NDA Preparation Roadmap",
      points: [
        "Step 1: Understand the NDA syllabus completely.",
        "Step 2: Start with Mathematics fundamentals.",
        "Step 3: Study GAT subjects daily.",
        "Step 4: Solve Previous Year Questions regularly.",
        "Step 5: Revise formulas and important concepts weekly.",
        "Step 6: Attempt mock tests every week.",
        "Step 7: Improve weak areas using analysis.",
        "Step 8: Practice time management before exam."
      ],
      gradient: "from-pink-500 to-purple-600"
    }
  ];

  return (
    <Layout>
      <div className="relative min-h-screen px-6 py-16
        bg-gradient-to-br
        from-blue-50 via-indigo-50 to-purple-100
        dark:from-slate-900 dark:via-slate-950 dark:to-black
        overflow-hidden">

        {/* Background Glow */}
        <div className="absolute w-[500px] h-[500px] bg-blue-500 opacity-20 blur-[150px] rounded-full top-[-150px] left-[-150px]" />
        <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-[150px] rounded-full bottom-[-150px] right-[-150px]" />

        <div className="max-w-6xl mx-auto relative">

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold text-center mb-14
              bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600
              text-transparent bg-clip-text"
          >
            NDA Written Exam Complete Guide
          </motion.h1>

          {/* Guide Cards */}
          <div className="grid md:grid-cols-2 gap-10">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="group relative"
              >
                {/* Glow */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${section.gradient} blur opacity-30 group-hover:opacity-60 transition duration-500`} />

                {/* Card */}
                <div className="relative bg-white/70 dark:bg-white/10 backdrop-blur-xl
                  border border-white/40 dark:border-white/20
                  rounded-2xl p-8 shadow-xl transition duration-500">

                  <div className="flex items-center gap-3 mb-5">
                    <div className={`p-3 rounded-full text-white bg-gradient-to-r ${section.gradient}`}>
                      {section.icon}
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                      {section.title}
                    </h2>
                  </div>

                  <ul className="space-y-3 text-gray-700 dark:text-gray-300 leading-relaxed">
                    {section.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-blue-500">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── YOUTUBE RESOURCES SECTION ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20"
          >
            {/* Section heading */}
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/40">
                <FaYoutube size={28} className="text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white">
                  6. YouTube Video Resources
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Click any card below to open the video directly on YouTube
                </p>
              </div>
            </div>

            {/* ── YouTube cards use the exact same grid + card structure as guide cards ── */}
            <div className="grid md:grid-cols-2 gap-10">
              {YOUTUBE_RESOURCES.map((resource, index) => (
                <motion.a
                  key={index}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="group relative block no-underline"
                >
                  {/* Glow — same as guide cards */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${resource.categoryColor} blur opacity-30 group-hover:opacity-60 transition duration-500`} />

                  {/* Card — identical classes to guide cards: p-8, rounded-2xl, same bg/border/shadow */}
                  <div className="relative bg-white/70 dark:bg-white/10 backdrop-blur-xl
                    border border-white/40 dark:border-white/20
                    rounded-2xl p-8 shadow-xl transition duration-500
                    flex flex-col gap-5">

                    {/* Header row — icon chip + title, mirrors guide card header */}
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-full text-white bg-gradient-to-r ${resource.categoryColor} flex-shrink-0`}>
                        <FaYoutube size={26} />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white
                          group-hover:text-red-600 dark:group-hover:text-red-400
                          transition-colors duration-300">
                          {resource.title}
                        </h2>
                        <span className={`inline-block mt-1 text-[11px] font-bold px-3 py-0.5
                          rounded-full tracking-widest uppercase
                          ${resource.categoryBg} ${resource.categoryTextColor}`}>
                          {resource.category}
                        </span>
                      </div>
                    </div>

                    {/* Description — same text style as guide bullet text */}
                    <ul className="space-y-3 text-gray-700 dark:text-gray-300 leading-relaxed">
                      <li className="flex items-start gap-2">
                        <span className="text-red-500">•</span>
                        {resource.description}
                      </li>
                    </ul>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-sm font-semibold
                      text-red-600 dark:text-red-400
                      group-hover:gap-3 transition-all duration-300 mt-auto">
                      <FaExternalLinkAlt size={12} />
                      Watch on YouTube
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Developer note */}
            <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-8">
              Developer: update the{" "}
              <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">YOUTUBE_RESOURCES</code>{" "}
              array at the top of this file to change the video links.
            </p>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}

export default NDAWrittenGuide;