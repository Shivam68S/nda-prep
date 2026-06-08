import React from "react";
import { useNavigate } from "react-router-dom";

function TAT() {

  const navigate = useNavigate();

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
                       from-indigo-600 via-purple-600 to-pink-600
                       bg-clip-text text-transparent">

          TAT Practice Section

        </h1>

        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">

          Train your imagination and leadership thinking through
          Thematic Apperception Test stories used in SSB psychology tests.

        </p>

      </div>


      {/* ===== Cards Section ===== */}

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 relative z-10">


        {/* Practice Card */}

        <div
          onClick={() => navigate("/ssb/tat/practice")}
          className="group relative cursor-pointer
                     rounded-3xl backdrop-blur-xl
                     bg-white/60 dark:bg-gray-800/60
                     border border-white/30 dark:border-gray-700
                     shadow-xl hover:shadow-2xl
                     hover:-translate-y-4 hover:scale-105
                     transition duration-500 overflow-hidden"
        >

          {/* Glow Border */}

          <div className="absolute inset-0 rounded-3xl p-[2px]
                          bg-gradient-to-r
                          from-indigo-500 via-purple-500 to-pink-500
                          opacity-0 group-hover:opacity-100
                          transition duration-500">

            <div className="w-full h-full rounded-3xl 
                            bg-white/70 dark:bg-gray-900"></div>

          </div>


          {/* Card Content */}

          <div className="relative z-10 p-12 text-center">

            <div className="text-5xl mb-6
                            group-hover:scale-125
                            transition duration-500">
              🖼️
            </div>

            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
              Practice Sets
            </h2>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">

              Practice TAT stories using real SSB pictures
              with countdown timer and structured story writing.

            </p>

            <button
              className="mt-6 px-6 py-2 rounded-xl
                         bg-gradient-to-r
                         from-indigo-500 via-purple-500 to-pink-500
                         text-white font-semibold
                         shadow-md
                         group-hover:scale-110
                         transition duration-300">

              Start Practice →

            </button>

          </div>

        </div>



        {/* YouTube Card */}

        <div
          onClick={() => navigate("/ssb/tat/youtube")}
          className="group relative cursor-pointer
                     rounded-3xl backdrop-blur-xl
                     bg-white/60 dark:bg-gray-800/60
                     border border-white/30 dark:border-gray-700
                     shadow-xl hover:shadow-2xl
                     hover:-translate-y-4 hover:scale-105
                     transition duration-500 overflow-hidden"
        >

          {/* Glow Border */}

          <div className="absolute inset-0 rounded-3xl p-[2px]
                          bg-gradient-to-r
                          from-red-500 via-orange-500 to-yellow-500
                          opacity-0 group-hover:opacity-100
                          transition duration-500">

            <div className="w-full h-full rounded-3xl 
                            bg-white/70 dark:bg-gray-900"></div>

          </div>


          {/* Card Content */}

          <div className="relative z-10 p-12 text-center">

            <div className="text-5xl mb-6
                            group-hover:scale-125
                            transition duration-500">
              🎥
            </div>

            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
              YouTube Reference
            </h2>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">

              Watch expert explanations and learn how to build
              officer-like stories in the TAT psychological test.

            </p>

            <button
              className="mt-6 px-6 py-2 rounded-xl
                         bg-gradient-to-r
                         from-red-500 via-orange-500 to-yellow-500
                         text-white font-semibold
                         shadow-md
                         group-hover:scale-110
                         transition duration-300">

              Watch Lectures →

            </button>

          </div>

        </div>

      </div>



      {/* Bottom Motivation */}

      <div className="text-center mt-24 relative z-10">

        <div className="inline-block px-12 py-6
                        bg-white/60 dark:bg-gray-800/60
                        backdrop-blur-xl
                        border border-white/30
                        rounded-2xl shadow-lg">

          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">

            Think Like an Officer 🧠

          </h3>

          <p className="text-gray-600 dark:text-gray-300 mt-2">

            Show initiative, leadership and responsibility in every story.

          </p>

        </div>

      </div>

    </div>

  );
}

export default TAT;