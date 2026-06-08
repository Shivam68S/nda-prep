import React from "react";
import { motion } from "framer-motion";
import { 
  FaYoutube, 
  FaList,
  FaUserEdit 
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

function SDYoutube() {
  
  // Single SD Video
  const video = { 
    title: "Self Description Test Briefing", 
    link: "https://youtu.be/a84OFHYQAGM?si=ZnPMdPxtZ28zvZ45",
    icon: FaUserEdit,
    baseGradient: "from-amber-500 to-orange-500",
    hoverGradient: "group-hover:from-amber-500 group-hover:to-orange-500",
    cardGlow: "hover:shadow-orange-500/50 dark:hover:shadow-orange-400/40",
    buttonGlow: "group-hover:shadow-orange-500/50 dark:group-hover:shadow-orange-400/40"
  };

  const IconComponent = video.icon;
  const isPlaylistLink = isPlaylist(video.link);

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
        dark:bg-[#0f0902]
        py-24 px-6
        font-sans
        flex flex-col
        "
      >
        {/* Warm Animated Background Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-amber-400/30 dark:bg-amber-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob pointer-events-none"></div>
        <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-orange-400/30 dark:bg-orange-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-yellow-400/30 dark:bg-yellow-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000 pointer-events-none"></div>
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 bg-rose-400/20 dark:bg-rose-600/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-6000 pointer-events-none"></div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 relative z-10"
        >
          <span className="inline-block mb-4 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-700/50">
            👤 SSB Psychological Series
          </span>
          <h1
            className="
            text-5xl md:text-6xl font-extrabold tracking-tight
            bg-gradient-to-r
            from-amber-500 via-orange-500 to-yellow-500
            dark:from-amber-400 dark:via-orange-400 dark:to-yellow-400
            bg-clip-text text-transparent
            drop-shadow-sm
            "
          >
            SD YouTube Reference
          </h1>
          <p className="mt-6 text-slate-700 dark:text-slate-300 max-w-xl mx-auto text-lg font-medium">
            Master your Self Description Test concepts with these essential video guides and psychological resources.
          </p>
        </motion.div>

        {/* Centered Large Video Card */}
        <div className="flex justify-center items-center flex-grow relative z-10 w-full max-w-2xl mx-auto">
          <motion.a
            href={video.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            
            // Smooth physical press animation
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.96 }} 
            
            className={`
            group block w-full
            backdrop-blur-2xl
            bg-white/70 dark:bg-gray-900/60
            border border-white/60 dark:border-gray-700/50
            rounded-[2.5rem]
            shadow-xl
            p-10 md:p-14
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
            <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${video.baseGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

            {/* Dynamic Icon inside Colored Block (Made larger) */}
            <div className="flex justify-center mb-8 relative z-10">
              <div
                className={`
                w-20 h-20 md:w-24 md:h-24
                rounded-[2rem]
                bg-gradient-to-br ${video.baseGradient}
                flex items-center justify-center
                text-white text-4xl md:text-5xl
                shadow-md group-hover:shadow-2xl
                group-hover:scale-110 group-hover:-rotate-6
                transition-all duration-300 ease-out
                `}
              >
                <IconComponent />
              </div>
            </div>

            {/* Title (Made larger) */}
            <h2
              className="
              text-2xl md:text-3xl font-bold
              text-slate-800 dark:text-gray-100
              mb-10 relative z-10
              transition-colors duration-300
              "
            >
              {video.title}
            </h2>

            {/* Watch / Playlist Button with Matching Glow (Made larger) */}
            <div className="flex justify-center relative z-10">
              <span
                className={`
                inline-flex items-center gap-3
                bg-slate-100 dark:bg-gray-800
                text-slate-700 dark:text-gray-300
                
                /* Dynamic hover styles */
                group-hover:bg-gradient-to-r ${video.hoverGradient} group-hover:text-white
                ${video.buttonGlow}
                
                px-8 py-3 md:text-lg
                rounded-full
                font-semibold tracking-wide
                transition-all duration-300
                shadow-sm
                `}
              >
                {/* Render different icon based on if it's a playlist or video */}
                {isPlaylistLink ? (
                  <FaList className="text-xl group-hover:animate-bounce" />
                ) : (
                  <FaYoutube className="text-xl group-hover:animate-bounce" />
                )}
                {isPlaylistLink ? "Open Playlist" : "Watch Video"}
              </span>
            </div>
          </motion.a>
        </div>
      </div>
    </>
  );
}

export default SDYoutube;