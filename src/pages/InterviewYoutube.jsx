import React from "react";
import { motion } from "framer-motion";
import { 
  FaYoutube, 
  FaChalkboardTeacher, 
  FaVideo, 
  FaQuestionCircle, 
  FaListAlt, 
  FaFire, 
  FaUserCheck, 
  FaExclamationTriangle, 
  FaMedal, 
  FaLightbulb 
} from "react-icons/fa";

function InterviewYoutube() {

  // Added explicit hover gradients and shadow glows for both the card and the button
  const videos = [
    { 
      title: "SSB Interview Introduction", 
      link: "https://youtu.be/_0id4UHSxhM?si=mZjHqSFCaRy74mig",
      icon: FaChalkboardTeacher,
      baseGradient: "from-blue-500 to-cyan-400",
      hoverGradient: "group-hover:from-blue-500 group-hover:to-cyan-400",
      cardGlow: "hover:shadow-cyan-500/50 dark:hover:shadow-cyan-400/40",
      buttonGlow: "group-hover:shadow-cyan-500/50 dark:group-hover:shadow-cyan-400/40"
    },
    { 
      title: "SSB Interview DEMO", 
      link: "https://youtu.be/kKxKcvR-ieM?si=ptz-kbiXyppfze0w",
      icon: FaVideo,
      baseGradient: "from-indigo-500 to-purple-500",
      hoverGradient: "group-hover:from-indigo-500 group-hover:to-purple-500",
      cardGlow: "hover:shadow-purple-500/50 dark:hover:shadow-purple-400/40",
      buttonGlow: "group-hover:shadow-purple-500/50 dark:group-hover:shadow-purple-400/40"
    },
    { 
      title: "Most Asked SSB Interview Questions -1", 
      link: "https://youtu.be/Er79lRF3Axk?si=ldVo7mS0NvZHJCJT",
      icon: FaQuestionCircle,
      baseGradient: "from-purple-500 to-pink-500",
      hoverGradient: "group-hover:from-purple-500 group-hover:to-pink-500",
      cardGlow: "hover:shadow-pink-500/50 dark:hover:shadow-pink-400/40",
      buttonGlow: "group-hover:shadow-pink-500/50 dark:group-hover:shadow-pink-400/40"
    },
    { 
      title: "Most Asked SSB Interview Questions -2", 
      link: "https://youtu.be/9550AZtfT5E?si=ZR6lN86qekvHBgzD",
      icon: FaListAlt,
      baseGradient: "from-fuchsia-500 to-rose-500",
      hoverGradient: "group-hover:from-fuchsia-500 group-hover:to-rose-500",
      cardGlow: "hover:shadow-rose-500/50 dark:hover:shadow-rose-400/40",
      buttonGlow: "group-hover:shadow-rose-500/50 dark:group-hover:shadow-rose-400/40"
    },
    { 
      title: "SSB Rapid Fire Questions", 
      link: "https://youtu.be/uIF4_iiE2co?si=Hi8iRfEVm2wgy6RZ",
      icon: FaFire,
      baseGradient: "from-orange-500 to-red-500",
      hoverGradient: "group-hover:from-orange-500 group-hover:to-red-500",
      cardGlow: "hover:shadow-red-500/50 dark:hover:shadow-red-400/40",
      buttonGlow: "group-hover:shadow-red-500/50 dark:group-hover:shadow-red-400/40"
    },
    { 
      title: "Body Language in Interview", 
      link: "https://youtu.be/YNTFLHP0UX0?si=aoQGhMlhkOBdlzjQ",
      icon: FaUserCheck,
      baseGradient: "from-emerald-500 to-teal-400",
      hoverGradient: "group-hover:from-emerald-500 group-hover:to-teal-400",
      cardGlow: "hover:shadow-teal-500/50 dark:hover:shadow-teal-400/40",
      buttonGlow: "group-hover:shadow-teal-500/50 dark:group-hover:shadow-teal-400/40"
    },
    { 
      title: "Common Interview Mistakes", 
      link: "https://youtu.be/gcDkyQfJsAU?si=CZDBCyyrlIWKwJLw",
      icon: FaExclamationTriangle,
      baseGradient: "from-red-500 to-rose-600",
      hoverGradient: "group-hover:from-red-500 group-hover:to-rose-600",
      cardGlow: "hover:shadow-rose-600/50 dark:hover:shadow-rose-500/40",
      buttonGlow: "group-hover:shadow-rose-600/50 dark:group-hover:shadow-rose-500/40"
    },
    { 
      title: "Officer Like Qualities in Interview", 
      link: "https://youtu.be/ItVecGi4qcQ?si=P-BHuDMl6UsAcgmc",
      icon: FaMedal,
      baseGradient: "from-amber-400 to-orange-500",
      hoverGradient: "group-hover:from-amber-400 group-hover:to-orange-500",
      cardGlow: "hover:shadow-orange-500/50 dark:hover:shadow-orange-400/40",
      buttonGlow: "group-hover:shadow-orange-500/50 dark:group-hover:shadow-orange-400/40"
    },
    { 
      title: "Confidence Building Tips", 
      link: "https://youtu.be/RfS7K5xfAZs?si=HEwc6Jc7ojkRGzwN",
      icon: FaLightbulb,
      baseGradient: "from-yellow-400 to-amber-500",
      hoverGradient: "group-hover:from-yellow-400 group-hover:to-amber-500",
      cardGlow: "hover:shadow-amber-500/50 dark:hover:shadow-amber-400/40",
      buttonGlow: "group-hover:shadow-amber-500/50 dark:group-hover:shadow-amber-400/40"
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
        bg-slate-50
        dark:bg-slate-950
        py-24 px-6
        "
      >
        {/* Vibrant Animated Background Blobs */}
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
            SSB Interview YouTube Reference
          </h1>
          <p className="mt-6 text-slate-700 dark:text-slate-300 max-w-xl mx-auto text-lg font-medium">
            Learn how to crack the SSB interview with expert guidance,
            real questions, and officer-like personality tips.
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

            return (
              <motion.a
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                
                // Physical Press Animation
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

                {/* Dynamic Icon */}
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
                    
                    /* Dynamic hover styles applied here */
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

export default InterviewYoutube;