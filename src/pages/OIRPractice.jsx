import React from "react";

function OIRPractice() {
  const practicePDFs = [
    {
      title: "Practice Set 1",
      file: "https://drive.google.com/file/d/1F3kQCwtkm7tUYrygrjwxwsBO0wODYgXd/view?usp=drive_link",
      icon: "🧠",
      gradient: "from-indigo-500 via-purple-500 to-pink-500"
    },
    {
      title: "Practice Set 2",
      file: "https://drive.google.com/file/d/1NGaVWyPWyyeSQfCljSjyL0S4wRYbfVQJ/view?usp=drive_link",
      icon: "🧩",
      gradient: "from-blue-500 via-indigo-500 to-purple-500"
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
                      bg-indigo-400/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 
                      bg-purple-400/30 blur-3xl rounded-full"></div>
      <div className="absolute top-1/2 left-1/3 w-96 h-96 
                      bg-pink-400/20 blur-3xl rounded-full"></div>

      {/* ===== Header ===== */}
      <div className="text-center mb-20 relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold
                       bg-gradient-to-r
                       from-indigo-500 via-purple-500 to-pink-500
                       bg-clip-text text-transparent">
          OIR Practice Sets
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
          Download OIR test sets to practice your Officer Intelligence Rating skills including verbal and non-verbal reasoning.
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
                  Get familiar with spatial reasoning, logical puzzles, and pattern recognition.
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
            Accuracy and Speed <span role="img" aria-label="rocket">🚀</span>
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Remember: Your reasoning skills pave the way for success in screening!
          </p>
        </div>
      </div>
    </div>
  );
}

export default OIRPractice;
