import React from "react";

function SRTPractice() {
  const practicePDFs = [
    {
      title: "Practice Set 1",
      file: "https://drive.google.com/file/d/1SAZhthjmcnxN8EagytL22q80t5sKzN1X/view?usp=drive_link",
      icon: "⚡",
      gradient: "from-yellow-400 via-orange-500 to-red-500"
    },
    {
      title: "Practice Set 2",
      file: "https://drive.google.com/file/d/1xKYhVwh0jxYoZVLrY_YXmMwm3m-8Devk/view?usp=drive_link",
      icon: "📄",
      gradient: "from-amber-500 via-orange-500 to-red-600"
    },
    {
      title: "Practice Set 3",
      file: "https://drive.google.com/file/d/1ZAQ4fcy8yk5BFF6Xqa9PSk6SLbhIdwjb/view?usp=drive_link",
      icon: "🔥",
      gradient: "from-red-500 via-rose-500 to-pink-500"
    },
    {
      title: "Practice Set 4",
      file: "https://drive.google.com/file/d/1WAYUl-dItvHLRpYFL0V59Mb3dz6X1l9I/view?usp=drive_link",
      icon: "🚀",
      gradient: "from-rose-500 via-red-500 to-orange-500"
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden
                    bg-gradient-to-br 
                    from-slate-100 via-blue-50 to-indigo-100
                    dark:from-gray-950 dark:via-gray-900 dark:to-black
                    py-28 px-6">

      {/* ===== Animated Background Glow ===== */}
      <div className="absolute top-20 left-10 w-96 h-96 
                      bg-yellow-400/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 
                      bg-orange-400/30 blur-3xl rounded-full"></div>
      <div className="absolute top-1/2 left-1/3 w-96 h-96 
                      bg-red-400/20 blur-3xl rounded-full"></div>

      {/* ===== Header ===== */}
      <div className="text-center mb-20 relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold
                       bg-gradient-to-r
                       from-yellow-500 via-orange-500 to-red-500
                       bg-clip-text text-transparent">
          SRT Practice Sets
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
          Download high-quality SRT sets to practice your situation reactions. 
          Set a timer and write quick, officer-like responses.
        </p>
      </div>

      {/* ===== Cards Section ===== */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 relative z-10">
        {practicePDFs.map((pdf) => (
          <a
            key={pdf.title}
            href={pdf.file}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block cursor-pointer
                       rounded-3xl backdrop-blur-xl
                       bg-white/60 dark:bg-gray-800/60
                       border border-white/30 dark:border-gray-700
                       shadow-xl hover:shadow-2xl
                       hover:-translate-y-4 hover:scale-105
                       transition duration-500 overflow-hidden"
          >
            {/* Glow Border */}
            <div className={`absolute inset-0 rounded-3xl p-[2px]
                            bg-gradient-to-r ${pdf.gradient}
                            opacity-0 group-hover:opacity-100
                            transition duration-500`}>
              <div className="w-full h-full rounded-3xl 
                              bg-white/70 dark:bg-gray-900"></div>
            </div>

            {/* Card Content */}
            <div className="relative z-10 p-12 text-center flex flex-col h-full justify-between">
              <div>
                <div 
                  className="text-5xl mb-6 group-hover:scale-125 transition duration-500"
                  role="img" 
                  aria-label="document icon"
                >
                  {pdf.icon}
                </div>

                <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                  {pdf.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                  Contains multiple situations designed to test your perception and reactions.
                </p>
              </div>

              {/* Button Wrapper */}
              <div className="mt-auto">
                <span
                  className={`inline-block px-8 py-3 rounded-xl
                             bg-gradient-to-r ${pdf.gradient}
                             text-white font-semibold
                             shadow-md
                             group-hover:scale-110
                             transition duration-300`}
                >
                  Open PDF →
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* ===== Bottom Motivation ===== */}
      <div className="text-center mt-24 relative z-10">
        <div className="inline-block px-12 py-6
                        bg-white/60 dark:bg-gray-800/60
                        backdrop-blur-xl
                        border border-white/30 dark:border-gray-700
                        rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
            Time Management is Key <span role="img" aria-label="timer">⏱️</span>
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Remember: Keep your answers practical, effective, and brief!
          </p>
        </div>
      </div>
    </div>
  );
}

export default SRTPractice;
