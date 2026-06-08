import React from "react";
import { motion } from "framer-motion";
import { 
  FaYoutube, 
  FaUsers, 
  FaComments, 
  FaTasks, 
  FaBrain, 
  FaMicrophoneAlt, 
  FaChalkboardTeacher 
} from "react-icons/fa";
import { MdOutlineAssignment, MdLeaderboard } from "react-icons/md";

function GTOYoutube() {
  
  // Mapped your GTO videos to use the exact same gradient, hover, and glow structure as the Interview UI
  const videos = [
    {
      title: "GTO Tasks Explanation -1",
      link: "https://youtube.com/playlist?list=PLA823IPKUcX6KbrdVKT35y93HuqeopzDX&si=Gx_0_W4zhkABqok2",
      icon: MdOutlineAssignment,
      baseGradient: "from-violet-500 to-purple-500",
      hoverGradient: "group-hover:from-violet-500 group-hover:to-purple-500",
      cardGlow: "hover:shadow-violet-500/50 dark:hover:shadow-violet-400/40",
      buttonGlow: "group-hover:shadow-violet-500/50 dark:group-hover:shadow-violet-400/40"
    },
    {
      title: "GTO Tasks Explanation -2",
      link: "https://youtube.com/playlist?list=PLxmWcZRRnGmokom4GO37YuSRcGdKAKBPX&si=a27kRtUCjcIJc92p",
      icon: FaTasks,
      baseGradient: "from-fuchsia-500 to-pink-500",
      hoverGradient: "group-hover:from-fuchsia-500 group-hover:to-pink-500",
      cardGlow: "hover:shadow-fuchsia-500/50 dark:hover:shadow-fuchsia-400/40",
      buttonGlow: "group-hover:shadow-fuchsia-500/50 dark:group-hover:shadow-fuchsia-400/40"
    },
    {
      title: "Group Discussion Demo -1",
      link: "https://youtu.be/VI5ER5xYwo0?si=pTEuX4zeRMYbMbqq",
      icon: FaComments,
      baseGradient: "from-pink-500 to-rose-400",
      hoverGradient: "group-hover:from-pink-500 group-hover:to-rose-400",
      cardGlow: "hover:shadow-pink-500/50 dark:hover:shadow-pink-400/40",
      buttonGlow: "group-hover:shadow-pink-500/50 dark:group-hover:shadow-pink-400/40"
    },
    {
      title: "Group Discussion Demo -2",
      link: "https://youtu.be/Z5FICwkZLwo?si=WIbWuORP4wqw8fVq",
      icon: FaUsers,
      baseGradient: "from-rose-500 to-red-500",
      hoverGradient: "group-hover:from-rose-500 group-hover:to-red-500",
      cardGlow: "hover:shadow-rose-500/50 dark:hover:shadow-rose-400/40",
      buttonGlow: "group-hover:shadow-rose-500/50 dark:group-hover:shadow-rose-400/40"
    },
    {
      title: "Type of Command Task",
      link: "https://youtu.be/EZ0UcPqT6Yg?si=wNUNTr0vjmavYN1T",
      icon: MdLeaderboard,
      baseGradient: "from-amber-500 to-orange-400",
      hoverGradient: "group-hover:from-amber-500 group-hover:to-orange-400",
      cardGlow: "hover:shadow-amber-500/50 dark:hover:shadow-amber-400/40",
      buttonGlow: "group-hover:shadow-amber-500/50 dark:group-hover:shadow-amber-400/40"
    },
    {
      title: "Group Planning Exercise",
      link: "https://youtu.be/4tfKgB67j2s?si=2BhOnPJwhnGZHMZL",
      icon: FaBrain,
      baseGradient: "from-emerald-500 to-teal-400",
      hoverGradient: "group-hover:from-emerald-500 group-hover:to-teal-400",
      cardGlow: "hover:shadow-emerald-500/50 dark:hover:shadow-emerald-400/40",
      buttonGlow: "group-hover:shadow-emerald-500/50 dark:group-hover:shadow-emerald-400/40"
    },
    {
      title: "Lecturette Briefing",
      link: "https://youtu.be/2nGHHnnWAwg?si=lj1LWjflOt2j2Aym",
      icon: FaMicrophoneAlt,
      baseGradient: "from-sky-500 to-blue-400",
      hoverGradient: "group-hover:from-sky-500 group-hover:to-blue-400",
      cardGlow: "hover:shadow-sky-500/50 dark:hover:shadow-sky-400/40",
      buttonGlow: "group-hover:shadow-sky-500/50 dark:group-hover:shadow-sky-400/40"
    },
    {
      title: "Lecturette Demo",
      link: "https://youtu.be/9IQMzM7Mmes?si=Kf0q7qVVVzveGIca",
      icon: FaChalkboardTeacher,
      baseGradient: "from-indigo-500 to-blue-600",
      hoverGradient: "group-hover:from-indigo-500 group-hover:to-blue-600",
      cardGlow: "hover:shadow-indigo-500/50 dark:hover:shadow-indigo-400/40",
      buttonGlow: "group-hover:shadow-indigo-500/50 dark:group-hover:shadow-indigo-400/40"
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

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20 relative z-10"
        >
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
            GTO YouTube Reference
          </h1>
          <p className="mt-6 text-slate-700 dark:text-slate-300 max-w-xl mx-auto text-lg font-medium">
            Master Group Testing Officer tasks, strategies, and group behavior techniques.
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

            return (
              <motion.a
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                
                // Replaced custom manual state classes with smooth framer-motion physical press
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
                    <FaYoutube className="text-lg group-hover:animate-bounce" />
                    Watch Video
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

export default GTOYoutube;