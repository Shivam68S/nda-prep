import React from "react";
import { motion } from "framer-motion";
import {
  FaYoutube,
  FaPlayCircle,
  FaBrain,
  FaPencilAlt,
  FaClipboardList,
  FaFilm,
  FaExclamationTriangle,
  FaLightbulb,
  FaSearch,
  FaScroll,
  FaListUl
} from "react-icons/fa";
import { MdOutlineAssignment } from "react-icons/md";

// Helper function to check if the link is a playlist
function isPlaylist(url) {
  try {
    const p = new URL(url);
    return (
      p.searchParams.has("list") &&
      !p.pathname.startsWith("/live/") &&
      !p.hostname.replace("www.", "").includes("youtu.be")
    );
  } catch {
    return false;
  }
}

function PPDTYoutube() {
  // Mapped your PPDT videos to use the exact same gradient, hover, and glow structure as the previous UI
  const videos = [
    {
      title: "PPDT Complete Guide",
      link: "https://youtu.be/2TDKq4evgso?si=ioYTb_M3t5Vpg9qf",
      icon: FaBrain,
      baseGradient: "from-violet-500 to-purple-500",
      hoverGradient: "group-hover:from-violet-500 group-hover:to-purple-500",
      cardGlow: "hover:shadow-violet-500/50 dark:hover:shadow-violet-400/40",
      buttonGlow: "group-hover:shadow-violet-500/50 dark:group-hover:shadow-violet-400/40",
    },
    {
      title: "PPDT Story Writing Tips",
      link: "https://youtu.be/xkXKktGXyWc?si=blsMAhWcwyNWWEeR",
      icon: FaPencilAlt,
      baseGradient: "from-cyan-500 to-blue-500",
      hoverGradient: "group-hover:from-cyan-500 group-hover:to-blue-500",
      cardGlow: "hover:shadow-cyan-500/50 dark:hover:shadow-cyan-400/40",
      buttonGlow: "group-hover:shadow-cyan-500/50 dark:group-hover:shadow-cyan-400/40",
    },
    {
      title: "PPDT Practice Set - 1",
      link: "https://youtube.com/playlist?list=PL1_E-tu-nExkO748jPXhcZDMsys5CgyUg&si=_szeOcEpUz3epoZw",
      icon: FaClipboardList,
      baseGradient: "from-pink-500 to-rose-500",
      hoverGradient: "group-hover:from-pink-500 group-hover:to-rose-500",
      cardGlow: "hover:shadow-pink-500/50 dark:hover:shadow-pink-400/40",
      buttonGlow: "group-hover:shadow-pink-500/50 dark:group-hover:shadow-pink-400/40",
    },
    {
      title: "PPDT Practice Set - 2",
      link: "https://youtube.com/playlist?list=PL5yoAnomp9SNNrCEJ2ogfwAdDX-tuYggF&si=wWYrENoxrKiueF2b",
      icon: MdOutlineAssignment,
      baseGradient: "from-fuchsia-500 to-pink-500",
      hoverGradient: "group-hover:from-fuchsia-500 group-hover:to-pink-500",
      cardGlow: "hover:shadow-fuchsia-500/50 dark:hover:shadow-fuchsia-400/40",
      buttonGlow: "group-hover:shadow-fuchsia-500/50 dark:group-hover:shadow-fuchsia-400/40",
    },
    {
      title: "Practical Example of PPDT - 1",
      link: "https://youtu.be/rDO-71nvSs8?si=S4MmQMNCHTMPG8Qk",
      icon: FaFilm,
      baseGradient: "from-blue-500 to-indigo-500",
      hoverGradient: "group-hover:from-blue-500 group-hover:to-indigo-500",
      cardGlow: "hover:shadow-blue-500/50 dark:hover:shadow-blue-400/40",
      buttonGlow: "group-hover:shadow-blue-500/50 dark:group-hover:shadow-blue-400/40",
    },
    {
      title: "Practical Example of PPDT - 2",
      link: "https://youtu.be/fBo2ukXMEPw?si=GuqKe9He0Mfjq3jX",
      icon: FaFilm,
      baseGradient: "from-emerald-500 to-teal-500",
      hoverGradient: "group-hover:from-emerald-500 group-hover:to-teal-500",
      cardGlow: "hover:shadow-emerald-500/50 dark:hover:shadow-emerald-400/40",
      buttonGlow: "group-hover:shadow-emerald-500/50 dark:group-hover:shadow-emerald-400/40",
    },
    {
      title: "Common PPDT Mistakes - 1",
      link: "https://youtu.be/4WgYRWmras8?si=edxF-hrnqCeSVrOP",
      icon: FaExclamationTriangle,
      baseGradient: "from-red-500 to-orange-500",
      hoverGradient: "group-hover:from-red-500 group-hover:to-orange-500",
      cardGlow: "hover:shadow-red-500/50 dark:hover:shadow-red-400/40",
      buttonGlow: "group-hover:shadow-red-500/50 dark:group-hover:shadow-red-400/40",
    },
    {
      title: "Common PPDT Mistakes - 2",
      link: "https://youtu.be/qbReeY1vqB0?si=KfwcK7_bpUsFw0Nc",
      icon: FaExclamationTriangle,
      baseGradient: "from-orange-500 to-amber-500",
      hoverGradient: "group-hover:from-orange-500 group-hover:to-amber-500",
      cardGlow: "hover:shadow-orange-500/50 dark:hover:shadow-orange-400/40",
      buttonGlow: "group-hover:shadow-orange-500/50 dark:group-hover:shadow-orange-400/40",
    },
    {
      title: "Should We Create Problem PPDT Stories?",
      link: "https://youtu.be/6n-xx0XJKeI?si=JYMQP4vtuLRgZNL-",
      icon: FaLightbulb,
      baseGradient: "from-amber-400 to-yellow-500",
      hoverGradient: "group-hover:from-amber-400 group-hover:to-yellow-500",
      cardGlow: "hover:shadow-yellow-500/50 dark:hover:shadow-yellow-400/40",
      buttonGlow: "group-hover:shadow-yellow-500/50 dark:group-hover:shadow-yellow-400/40",
    },
    {
      title: "Best Way to Identify Theme of Story",
      link: "https://youtu.be/ftFFQGLz4Wg?si=C3wIziAqQA68-B-b",
      icon: FaSearch,
      baseGradient: "from-purple-500 to-fuchsia-500",
      hoverGradient: "group-hover:from-purple-500 group-hover:to-fuchsia-500",
      cardGlow: "hover:shadow-purple-500/50 dark:hover:shadow-purple-400/40",
      buttonGlow: "group-hover:shadow-purple-500/50 dark:group-hover:shadow-purple-400/40",
    },
    {
      title: "PPDT Sample Stories",
      link: "https://youtu.be/odJQlcKQyl8?si=2qPIO-8dEwEhfvmy",
      icon: FaScroll,
      baseGradient: "from-indigo-500 to-violet-500",
      hoverGradient: "group-hover:from-indigo-500 group-hover:to-violet-500",
      cardGlow: "hover:shadow-indigo-500/50 dark:hover:shadow-indigo-400/40",
      buttonGlow: "group-hover:shadow-indigo-500/50 dark:group-hover:shadow-indigo-400/40",
    },
  ];

  return (
    <>
      {/* CSS for Background Blob Animation */}
      <style>
        {`
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-blob {
            animation: blob 8s infinite;
          }
          .animation-delay-2000 { animation-delay: 2s; }
          .animation-delay-4000 { animation-delay: 4s; }
          .animation-delay-6000 { animation-delay: 6s; }
        `}
      </style>

      <div
        className="
        min-h-screen w-full
        relative overflow-hidden
        bg-slate-50
        dark:bg-slate-950
        py-24 px-6
        "
      >
        {/* Vibrant Animated Background Blobs matching previous UI */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cyan-400/40 dark:bg-cyan-600/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob pointer-events-none"></div>
        <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-fuchsia-400/40 dark:bg-fuchsia-600/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-violet-400/40 dark:bg-violet-600/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000 pointer-events-none"></div>
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 bg-amber-400/40 dark:bg-amber-600/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-6000 pointer-events-none"></div>

        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20 relative z-10"
        >
          <span className="inline-block mb-6 px-4 py-1.5 rounded-full text-sm font-bold
            uppercase tracking-widest shadow-sm
            bg-purple-100 dark:bg-purple-900/40
            text-purple-600 dark:text-purple-300
            border border-purple-200 dark:border-purple-700/50">
            🖼️ SSB Psychological Series
          </span>

          <h1
            className="
            text-5xl md:text-6xl font-extrabold tracking-tight
            bg-gradient-to-r
            from-violet-600 via-fuchsia-600 to-cyan-600
            dark:from-violet-400 dark:via-fuchsia-400 dark:to-cyan-400
            bg-clip-text text-transparent
            drop-shadow-sm
            "
          >
            PPDT YouTube Reference
          </h1>
          <p className="mt-6 text-slate-700 dark:text-slate-300 max-w-xl mx-auto text-lg font-medium">
            Learn how to write effective PPDT stories and perform confidently
            in the group discussion through curated video lectures.
          </p>
        </motion.div>

        {/* Video Cards Grid */}
        <div
          className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
          gap-8
          max-w-7xl
          mx-auto
          relative z-10
          "
        >
          {videos.map((video, index) => {
            const IconComponent = video.icon;
            const isVidPlaylist = isPlaylist(video.link);

            return (
              <motion.a
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                
                // Smooth framer-motion physical press matching previous UI
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.95 }} 
                
                className={`
                group block
                backdrop-blur-2xl
                bg-white/70 dark:bg-gray-900/60
                border border-white/60 dark:border-gray-700/50
                rounded-3xl
                shadow-lg
                p-8
                text-center
                transition-all duration-500 ease-out
                cursor-pointer
                relative
                overflow-hidden
                ${video.cardGlow}
                `}
              >
                {/* Colorful Background Wash on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${video.baseGradient} opacity-0 group-hover:opacity-5 dark:group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}></div>

                {/* Dynamic Top Accent Bar */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${video.baseGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                {/* Dynamic Icon inside Colored Block */}
                <div className="flex justify-center mb-6 relative z-10">
                  <div
                    className={`
                    w-16 h-16
                    rounded-2xl
                    bg-gradient-to-br ${video.baseGradient}
                    flex items-center justify-center
                    text-white text-3xl
                    shadow-md group-hover:shadow-xl
                    group-hover:scale-110 group-hover:-rotate-6
                    transition-all duration-300 ease-out
                    `}
                  >
                    <IconComponent />
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="
                  text-xl font-bold
                  text-slate-800 dark:text-gray-100
                  mb-8 relative z-10
                  transition-colors duration-300
                  "
                >
                  {video.title}
                </h2>

                {/* Watch Button with Matching Glow */}
                <div className="flex justify-center relative z-10">
                  <span
                    className={`
                    inline-flex items-center gap-2
                    bg-slate-100 dark:bg-gray-800
                    text-slate-700 dark:text-gray-300
                    
                    /* Dynamic hover styles matching the card's specific color */
                    group-hover:bg-gradient-to-r ${video.hoverGradient} group-hover:text-white
                    ${video.buttonGlow}
                    
                    px-6 py-2.5
                    rounded-full
                    font-semibold tracking-wide
                    transition-all duration-300
                    shadow-sm
                    `}
                  >
                    {isVidPlaylist ? (
                      <FaListUl className="text-lg group-hover:animate-bounce" />
                    ) : (
                      <FaYoutube className="text-lg group-hover:animate-bounce" />
                    )}
                    {isVidPlaylist ? "Open Playlist" : "Watch Video"}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default PPDTYoutube;