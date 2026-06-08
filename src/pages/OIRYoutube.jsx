import React from "react";
import { motion } from "framer-motion";
import { 
  FaYoutube, 
  FaList,
  FaBrain, 
  FaPuzzlePiece, 
  FaLightbulb, 
  FaCubes, 
  FaChartBar 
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

function OIRYoutube() {
  
  // Base list of 25 OIR Videos (Kept intact)
  const rawVideos = [
    { title: "OIR Video 1",  link: "https://www.youtube.com/live/TF0E833PMMo?si=ApqTctuaq0tE5-fy" },
    { title: "OIR Video 2",  link: "https://www.youtube.com/live/IFtmJUx9fx8?si=fzcHQnZlEwhuWrfs" },
    { title: "OIR Video 3",  link: "https://www.youtube.com/live/-Jzrx_0XPgc?si=7GUawsnLlbg6mMSz" },
    { title: "OIR Video 4",  link: "https://www.youtube.com/live/pVzDvuM4RK4?si=fcT0EfE1LLeU0_mU" },
    { title: "OIR Video 5",  link: "https://www.youtube.com/live/KhTOKBlYYtA?si=aqY-90-wcdby2wey" },
    { title: "OIR Video 6",  link: "https://www.youtube.com/live/hcOLZbUc6r8?si=PmCtczMxBU1txqJk" },
    { title: "OIR Video 7",  link: "https://www.youtube.com/live/-gQ9oZop63Y?si=fZPExzYAWqNaV9nf" },
    { title: "OIR Video 8",  link: "https://www.youtube.com/live/Sr2oHZoUXbQ?si=WGCWWHiaunySt8cq" },
    { title: "OIR Video 9",  link: "https://www.youtube.com/live/BPG5gZGl-3E?si=huW207e5o3lkO_od" },
    { title: "OIR Video 10", link: "https://www.youtube.com/live/cUPPCHSjuQU?si=VT31YkULEXzF3rLQ" },
    { title: "OIR Video 11", link: "https://www.youtube.com/live/4apL4LCawEM?si=CszlsZFeUFjQqZF0" },
    { title: "OIR Video 12", link: "https://www.youtube.com/live/CyoSQArJxBw?si=8I5FdmfbR__5BbTh" },
    { title: "OIR Video 13", link: "https://www.youtube.com/live/qYeG4F7gZ_0?si=5uhkO68DJWIo49fz" },
    { title: "OIR Video 14", link: "https://www.youtube.com/live/qYeG4F7gZ_0?si=-EzEPDutU-tQ4_YH" },
    { title: "OIR Video 15", link: "https://www.youtube.com/live/EjI6wInfh78?si=votOB5rIyUBWlkd2" },
    { title: "OIR Video 16", link: "https://www.youtube.com/live/wqGSUfv1oe8?si=bRSMdvNpVqY8k4Bk" },
    { title: "OIR Video 17", link: "https://www.youtube.com/live/v8fmKuomy1w?si=5HaM4W49MAYVPMGa" },
    { title: "OIR Video 18", link: "https://www.youtube.com/live/ZGnmJZeJACE?si=Ka4lM0ZPPrKbo20-" },
    { title: "OIR Video 19", link: "https://www.youtube.com/live/RXi2tBahYV0?si=GWv_OFe11NJw2wZz" },
    { title: "OIR Video 20", link: "https://www.youtube.com/live/9zOFndjuSsg?si=3OA3ydXduxb0nfBi" },
    { title: "OIR Video 21", link: "https://www.youtube.com/live/cOOJdMcBBfQ?si=T28bv4n3JdC_HQkz" },
    { title: "OIR Video 22", link: "https://youtu.be/bsZ88UXb8k8?si=bDYrjSYKaH-_Nib9"             },
    { title: "OIR Video 23", link: "https://youtube.com/playlist?list=PL3M0QAJjbrLhLAW6emrM-gWTG8NkjMctn&si=teQMg-92ANrKOrgy" },
    { title: "OIR Video 24", link: "https://www.youtube.com/live/d_SwqGL2QpE?si=2bWfhiRn7Qp3m3AZ" },
    { title: "OIR Video 25", link: "https://www.youtube.com/live/RUqTuJooGTM?si=4Da_fOQj7Ftzq73M" },
  ];

  // Intelligence-themed icons, now with Reddish-Pink and Purple gradients
  const cardThemes = [
    {
      icon: FaBrain,
      baseGradient: "from-rose-500 to-pink-500",
      hoverGradient: "group-hover:from-rose-500 group-hover:to-pink-500",
      cardGlow: "hover:shadow-rose-500/50 dark:hover:shadow-rose-400/40",
      buttonGlow: "group-hover:shadow-rose-500/50 dark:group-hover:shadow-rose-400/40"
    },
    {
      icon: FaPuzzlePiece,
      baseGradient: "from-fuchsia-500 to-purple-600",
      hoverGradient: "group-hover:from-fuchsia-500 group-hover:to-purple-600",
      cardGlow: "hover:shadow-fuchsia-500/50 dark:hover:shadow-fuchsia-400/40",
      buttonGlow: "group-hover:shadow-fuchsia-500/50 dark:group-hover:shadow-fuchsia-400/40"
    },
    {
      icon: FaLightbulb,
      baseGradient: "from-purple-600 to-violet-500",
      hoverGradient: "group-hover:from-purple-600 group-hover:to-violet-500",
      cardGlow: "hover:shadow-purple-500/50 dark:hover:shadow-purple-400/40",
      buttonGlow: "group-hover:shadow-purple-500/50 dark:group-hover:shadow-purple-400/40"
    },
    {
      icon: FaCubes,
      baseGradient: "from-pink-500 to-red-600",
      hoverGradient: "group-hover:from-pink-500 group-hover:to-red-600",
      cardGlow: "hover:shadow-pink-500/50 dark:hover:shadow-pink-400/40",
      buttonGlow: "group-hover:shadow-pink-500/50 dark:group-hover:shadow-pink-400/40"
    },
    {
      icon: FaChartBar,
      baseGradient: "from-fuchsia-600 to-pink-400",
      hoverGradient: "group-hover:from-fuchsia-600 group-hover:to-pink-400",
      cardGlow: "hover:shadow-fuchsia-600/50 dark:hover:shadow-fuchsia-400/40",
      buttonGlow: "group-hover:shadow-fuchsia-600/50 dark:group-hover:shadow-fuchsia-400/40"
    }
  ];

  // Map raw videos to themes
  const videos = rawVideos.map((video, index) => ({
    ...video,
    ...cardThemes[index % cardThemes.length]
  }));

  return (
    <>
      <style>
        {`
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-blob { animation: blob 8s infinite; }
          .animation-delay-2000 { animation-delay: 2s; }
          .animation-delay-4000 { animation-delay: 4s; }
          .animation-delay-6000 { animation-delay: 6s; }
        `}
      </style>

      <div
        className="
        min-h-screen w-full
        relative overflow-hidden
        bg-pink-50
        dark:bg-[#0a010c]
        py-24 px-6
        font-sans
        "
      >
        {/* Updated Reddish-Pink and Purple Background Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-rose-400/30 dark:bg-rose-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob pointer-events-none"></div>
        <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-fuchsia-400/30 dark:bg-fuchsia-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-purple-400/30 dark:bg-purple-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000 pointer-events-none"></div>
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 bg-violet-400/30 dark:bg-violet-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-6000 pointer-events-none"></div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20 relative z-10"
        >
          <span className="inline-block mb-4 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-700">
            🧠 SSB Intelligence Series
          </span>
          <h1
            className="
            text-5xl md:text-6xl font-extrabold tracking-tight
            bg-gradient-to-r
            from-rose-600 via-fuchsia-600 to-purple-600
            dark:from-rose-400 dark:via-fuchsia-400 dark:to-purple-400
            bg-clip-text text-transparent
            drop-shadow-sm
            "
          >
            OIR YouTube Reference
          </h1>
          <p className="mt-6 text-rose-900/80 dark:text-rose-100/70 max-w-xl mx-auto text-lg font-medium">
            Learn how to solve Officer Intelligence Rating questions through
            structured video lectures and concept explanations.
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
            const isPlaylistLink = isPlaylist(video.link);

            return (
              <motion.a
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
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
                <div className={`absolute inset-0 bg-gradient-to-br ${video.baseGradient} opacity-0 group-hover:opacity-5 dark:group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}></div>
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${video.baseGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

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

                <h2 className="text-xl font-bold mb-8 text-rose-950 dark:text-gray-100 transition-colors duration-300">
                  {video.title}
                </h2>

                <div className="flex justify-center relative z-10">
                  <span
                    className={`
                    inline-flex items-center gap-2
                    bg-rose-50 dark:bg-rose-950/40
                    text-rose-700 dark:text-rose-200
                    group-hover:bg-gradient-to-r ${video.hoverGradient} group-hover:text-white
                    ${video.buttonGlow}
                    px-6 py-2.5
                    rounded-full
                    font-semibold tracking-wide
                    transition-all duration-300
                    shadow-sm
                    `}
                  >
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

export default OIRYoutube;