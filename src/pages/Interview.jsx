import React from "react";
import { useNavigate } from "react-router-dom";

function Interview() {

  const navigate = useNavigate();

  const options = [
    {
      title: "Interview Practice",
      desc: "Practice common SSB interview questions asked by IO officers",
      icon: "🧑🏻‍🎓",
      path: "/ssb/interview/practice",
      gradient: "from-purple-500 via-pink-500 to-red-500"
    },
    {
      title: "YouTube Guidance",
      desc: "Watch expert guidance and real SSB interview tips",
      icon: "🎥",
      path: "/ssb/interview/youtube",
      gradient: "from-blue-500 via-cyan-500 to-teal-400"
    }
  ];

  return (

    <div className="min-h-screen relative overflow-hidden
                    bg-gradient-to-br
                    from-slate-100 via-indigo-50 to-purple-100
                    dark:from-gray-950 dark:via-gray-900 dark:to-black
                    py-28 px-6">

      {/* Glow Background Effects */}

      <div className="absolute top-10 left-10 w-96 h-96 
                      bg-purple-400/30 blur-3xl rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-96 h-96 
                      bg-pink-400/30 blur-3xl rounded-full"></div>

      <div className="absolute top-1/2 left-1/3 w-96 h-96 
                      bg-blue-400/20 blur-3xl rounded-full"></div>


      {/* Header */}

      <div className="text-center mb-20 relative z-10">

        <h1 className="text-5xl md:text-6xl font-extrabold
                       bg-gradient-to-r
                       from-purple-600 via-pink-600 to-red-500
                       bg-clip-text text-transparent">

          SSB Interview Preparation

        </h1>

        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">

          Prepare for personal interview questions, personality assessment,
          and officer-like qualities evaluation.

        </p>

      </div>


      {/* Cards */}

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 relative z-10">

        {options.map((option, index) => (

          <div
            key={index}
            onClick={() => navigate(option.path)}

            className="group relative cursor-pointer
                       rounded-3xl backdrop-blur-xl
                       bg-white/60 dark:bg-gray-800/60
                       border border-white/30 dark:border-gray-700
                       shadow-xl hover:shadow-2xl
                       hover:-translate-y-4 hover:scale-105
                       transition duration-500 overflow-hidden"
          >

            {/* Animated Gradient Border */}

            <div className={`absolute inset-0 rounded-3xl p-[2px]
                            bg-gradient-to-r ${option.gradient}
                            opacity-0 group-hover:opacity-100
                            transition duration-500`}>

              <div className="w-full h-full rounded-3xl 
                              bg-white/70 dark:bg-gray-900"></div>

            </div>


            {/* Card Content */}

            <div className="relative z-10 p-12 text-center">

              <div className="text-5xl mb-6
                              group-hover:scale-125
                              transition duration-500">

                {option.icon}

              </div>

              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                {option.title}
              </h2>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {option.desc}
              </p>

              <button
                className={`mt-6 px-6 py-2 rounded-xl
                           bg-gradient-to-r ${option.gradient}
                           text-white font-semibold
                           shadow-md
                           group-hover:scale-110
                           transition duration-300`}>

                Explore →

              </button>

            </div>

          </div>

        ))}

      </div>


      {/* Bottom Motivation Section */}

      <div className="text-center mt-24 relative z-10">

        <div className="inline-block px-12 py-6
                        bg-white/60 dark:bg-gray-800/60
                        backdrop-blur-xl
                        border border-white/30
                        rounded-2xl shadow-lg">

          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">

            Speak with Confidence 🎯

          </h3>

          <p className="text-gray-600 dark:text-gray-300 mt-2">

            Your personality and leadership potential matter more than memorized answers.

          </p>

        </div>

      </div>

    </div>
  );
}

export default Interview;