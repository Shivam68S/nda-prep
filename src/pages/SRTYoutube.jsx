import React from "react";
import { motion } from "framer-motion";
import { 
  FaYoutube, 
  FaList,
  FaBookOpen, 
  FaListOl, 
  FaPuzzlePiece, 
  FaBrain 
} from "react-icons/fa";

// Helper function to detect if the link is a playlist
function isPlaylist(url) {
  try {
    const p = new URL(url);
    return (
      p.searchParams.has("list") &&
      !p.pathname.startsWith("/live/") &&
      !p.hostname.replace("www.", "").includes("youtu.be")
    );
  } catch { return false; }
}

function SRTYoutube() {
  
  // Mapped SRT videos with a cool Cyan/Sky/Indigo/Violet palette matching the exact UI structure
  const videos = [
    { 
      title: "SRT Introduction",         
      link: "https://youtu.be/j-Ha_HvokdY?si=t5fsfLDFfTHnV3kT",
      icon: FaBookOpen,
      baseGradient: "from-cyan-500 to-sky-400",
      hoverGradient: "group-hover:from-cyan-500 group-hover:to-sky-400",
      cardGlow: "hover:shadow-sky-500/50 dark:hover:shadow-sky-400/40",
      buttonGlow: "group-hover:shadow-sky-500/50 dark:group-hover:shadow-sky-400/40"
    },
    { 
      title: "SRT Practice Set - 1",     
      link: "https://youtube.com/playlist?list=PLIjf1-1nXmN3-8_XXT3z2xNI8xLl86Ms7&si=-mHS4GiHznVrypLU",
      icon: FaListOl,
      baseGradient: "from-sky-500 to-blue-500",
      hoverGradient: "group-hover:from-sky-500 group-hover:to-blue-500",
      cardGlow: "hover:shadow-blue-500/50 dark:hover:shadow-blue-400/40",
      buttonGlow: "group-hover:shadow-blue-500/50 dark:group-hover:shadow-blue-400/40"
    },
    { 
      title: "SRT Practice Set - 2",       
      link: "https://youtube.com/playlist?list=PL_ED9g4TFs3GQmzgHtou0G5z2IpbEaLJ9&si=_wbovkdLdjouIACD",
      icon: FaListOl,
      baseGradient: "from-blue-500 to-indigo-500",
      hoverGradient: "group-hover:from-blue-500 group-hover:to-indigo-500",
      cardGlow: "hover:shadow-indigo-500/50 dark:hover:shadow-indigo-400/40",
      buttonGlow: "group-hover:shadow-indigo-500/50 dark:group-hover:shadow-indigo-400/40"
    },
    { 
      title: "SRT Strategy Breakdown",       
      link: "https://youtube.com/playlist?list=PLl1wOpLpjMR2cCZ_3107bGiKZg0inl6AG&si=E927b10XXxYHZMFB",
      icon: FaPuzzlePiece,
      baseGradient: "from-indigo-500 to-violet-500",
      hoverGradient: "group-hover:from-indigo-500 group-hover:to-violet-500",
      cardGlow: "hover:shadow-violet-500/50 dark:hover:shadow-violet-400/40",
      buttonGlow: "group-hover:shadow-violet-500/50 dark:group-hover:shadow-violet-400/40"
    },
    { 
      title: "SRT Response Strategy",       
      link: "https://youtu.be/Y1ez6Jr-MMM?si=1dFIve0ErgaqvNB0",
      icon: FaBrain,
      baseGradient: "from-violet-500 to-purple-500",
      hoverGradient: "group-hover:from-violet-500 group-hover:to-purple-500",
      cardGlow: "hover:shadow-purple-500/50 dark:hover:shadow-purple-400/40",
      buttonGlow: "group-hover:shadow-purple-500/50 dark:group-hover:shadow-purple-400/40"
    }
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
        bg-sky-50
        dark:bg-[#020b10]
        py-24 px-6
        font-sans
        "
      >
        {/* Cool Cyan/Indigo Animated Background Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cyan-400/30 dark:bg-cyan-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob pointer-events-none"></div>
        <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-sky-400/30 dark:bg-sky-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-indigo-400/30 dark:bg-indigo-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000 pointer-events-none"></div>
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 bg-violet-400/30 dark:bg-violet-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-6000 pointer-events-none"></div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20 relative z-10"
        >
          <span className="inline-block mb-4 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300">
            ⚡ SSB Psychological Series
          </span>
          <h1
            className="
            text-5xl md:text-6xl font-extrabold tracking-tight
            bg-gradient-to-r
            from-cyan-600 via-sky-500 to-violet-600
            dark:from-cyan-400 dark:via-sky-400 dark:to-violet-400
            bg-clip-text text-transparent
            drop-shadow-sm
            "
          >
            SRT YouTube Reference
          </h1>
          <p className="mt-6 text-slate-700 dark:text-slate-300 max-w-xl mx-auto text-lg font-medium">
            Learn how to respond effectively in Situation Reaction Test (SRT)
            with expert strategies and real SSB examples.
          </p>
        </motion.div>

        {/* Video Cards Grid */}
        <div
          className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-8
          max-w-6xl
          mx-auto
          relative z-10
          "
        >
          {videos.map((video, index) => {
            const IconComponent = video.icon;
            const isPlaylistLink = isPlaylist(video.link);

            return (
              <motion.a
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                
                // Smooth physical press animation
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

                {/* Watch / Playlist Button with Matching Glow */}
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
                    {/* Render different icon based on if it's a playlist or video */}
                    {isPlaylistLink ? (
                      <FaList className="text-lg group-hover:animate-bounce" />
                    ) : (
                      <FaYoutube className="text-lg group-hover:animate-bounce" />
                    )}
                    {isPlaylistLink ? "Open Playlist" : "Watch Video"}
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

export default SRTYoutube;