import React from "react";
import { motion } from "framer-motion";
import { 
  FaYoutube, 
  FaList,
  FaBookOpen, 
  FaPenNib, 
  FaListOl, 
  FaBolt, 
  FaExclamationTriangle, 
  FaTasks 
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

function WATYoutube() {
  
  // Mapped WAT videos with a warm Rose/Orange/Amber palette matching the exact UI structure
  const videos = [
    { 
      title: "WAT Introduction",         
      link: "https://youtu.be/mWzCY4I9Vww?si=NPa77inVyIuNUbUP",
      icon: FaBookOpen,
      baseGradient: "from-rose-500 to-orange-400",
      hoverGradient: "group-hover:from-rose-500 group-hover:to-orange-400",
      cardGlow: "hover:shadow-orange-500/50 dark:hover:shadow-orange-400/40",
      buttonGlow: "group-hover:shadow-orange-500/50 dark:group-hover:shadow-orange-400/40"
    },
    { 
      title: "WAT Practice 1",     
      link: "https://youtube.com/playlist?list=PLYp2T63WYtqv7bQ0tGtuKu1EBPzx_sHxa&si=iXBn1Ivo3JIeUg_E",
      icon: FaPenNib,
      baseGradient: "from-orange-500 to-amber-500",
      hoverGradient: "group-hover:from-orange-500 group-hover:to-amber-500",
      cardGlow: "hover:shadow-amber-500/50 dark:hover:shadow-amber-400/40",
      buttonGlow: "group-hover:shadow-amber-500/50 dark:group-hover:shadow-amber-400/40"
    },
    { 
      title: "WAT Practice 2",       
      link: "https://youtube.com/playlist?list=PLCefbennVdH4qgH-SywLKwdJz8GSeefA6&si=Qz0UOs9zLGmU3CSj",
      icon: FaListOl,
      baseGradient: "from-pink-500 to-rose-400",
      hoverGradient: "group-hover:from-pink-500 group-hover:to-rose-400",
      cardGlow: "hover:shadow-pink-500/50 dark:hover:shadow-pink-400/40",
      buttonGlow: "group-hover:shadow-pink-500/50 dark:group-hover:shadow-pink-400/40"
    },
    { 
      title: "WAT Practice 3",       
      link: "https://youtube.com/playlist?list=PLzIL3NlCpUBg2ZBgIpAe40EEREQx2IISx&si=y4OW1cIRdMafNY9c",
      icon: FaTasks,
      baseGradient: "from-fuchsia-500 to-pink-500",
      hoverGradient: "group-hover:from-fuchsia-500 group-hover:to-pink-500",
      cardGlow: "hover:shadow-fuchsia-500/50 dark:hover:shadow-fuchsia-400/40",
      buttonGlow: "group-hover:shadow-fuchsia-500/50 dark:group-hover:shadow-fuchsia-400/40"
    },
    { 
      title: "WAT Speed Writing",       
      link: "https://youtu.be/Piy-jivlUeI?si=7AeeOIl2-F7H1_h4",
      icon: FaBolt,
      baseGradient: "from-amber-500 to-yellow-400",
      hoverGradient: "group-hover:from-amber-500 group-hover:to-yellow-400",
      cardGlow: "hover:shadow-yellow-500/50 dark:hover:shadow-yellow-400/40",
      buttonGlow: "group-hover:shadow-yellow-500/50 dark:group-hover:shadow-yellow-400/40"
    },
    { 
      title: "Common WAT Mistakes",  
      link: "https://youtu.be/gW8yfQiOzBw?si=SsYETJ4XzIXcoYUI",
      icon: FaExclamationTriangle,
      baseGradient: "from-red-500 to-rose-600",
      hoverGradient: "group-hover:from-red-500 group-hover:to-rose-600",
      cardGlow: "hover:shadow-rose-600/50 dark:hover:shadow-rose-500/40",
      buttonGlow: "group-hover:shadow-rose-600/50 dark:group-hover:shadow-rose-500/40"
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
        bg-orange-50
        dark:bg-[#110508]
        py-24 px-6
        font-sans
        "
      >
        {/* Warm Animated Background Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-rose-400/30 dark:bg-rose-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob pointer-events-none"></div>
        <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-orange-400/30 dark:bg-orange-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-fuchsia-400/30 dark:bg-fuchsia-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000 pointer-events-none"></div>
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 bg-amber-400/30 dark:bg-amber-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-6000 pointer-events-none"></div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20 relative z-10"
        >
          <span className="inline-block mb-4 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300">
            ✍️ SSB Psychological Series
          </span>
          <h1
            className="
            text-5xl md:text-6xl font-extrabold tracking-tight
            bg-gradient-to-r
            from-rose-600 via-orange-500 to-amber-500
            dark:from-rose-400 dark:via-orange-400 dark:to-amber-400
            bg-clip-text text-transparent
            drop-shadow-sm
            "
          >
            WAT YouTube Reference
          </h1>
          <p className="mt-6 text-slate-700 dark:text-slate-300 max-w-xl mx-auto text-lg font-medium">
            Improve your Word Association Test performance through expert
            psychology strategies, speed writing practice, and real SSB tips.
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

export default WATYoutube;