import React from "react";
import { useNavigate } from "react-router-dom";

function SD() {

  const navigate = useNavigate();

  const options = [
    {
      title: "Practice Sets",
      desc: "Write Self Description responses based on real SSB format",
      icon: "📄",
      path: "/ssb/sd/practice",
      gradient: "from-blue-500 via-indigo-500 to-purple-500"
    },
    {
      title: "YouTube Reference",
      desc: "Watch expert guidance for Self Description writing",
      icon: "🎥",
      path: "/ssb/sd/youtube",
      gradient: "from-pink-500 via-red-500 to-orange-500"
    }
  ];

  return (

    <div className="min-h-screen relative overflow-hidden
                    bg-gradient-to-br
                    from-slate-100 via-blue-50 to-indigo-100
                    dark:from-gray-950 dark:via-gray-900 dark:to-black
                    py-28 px-6">

      {/* Background Glow Effects */}

      <div className="absolute top-20 left-10 w-96 h-96 
                      bg-blue-400/30 blur-3xl rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-96 h-96 
                      bg-purple-400/30 blur-3xl rounded-full"></div>

      <div className="absolute top-1/2 left-1/3 w-96 h-96 
                      bg-pink-400/20 blur-3xl rounded-full"></div>


      {/* Header */}

      <div className="text-center mb-20 relative z-10">

        <h1 className="text-5xl md:text-6xl font-extrabold
                       bg-gradient-to-r
                       from-blue-500 via-indigo-500 to-purple-600
                       bg-clip-text text-transparent">

          Self Description Practice

        </h1>

        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">

          Understand your personality and express it clearly —
          a key quality of future officers.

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

            {/* Gradient Border */}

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


      {/* Motivation Section */}

      <div className="text-center mt-24 relative z-10">

        <div className="inline-block px-12 py-6
                        bg-white/60 dark:bg-gray-800/60
                        backdrop-blur-xl
                        border border-white/30
                        rounded-2xl shadow-lg">

          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">

            Know Yourself, Lead Others 🧠

          </h3>

          <p className="text-gray-600 dark:text-gray-300 mt-2">

            The Self Description test reflects your self-awareness,
            honesty, and leadership potential.

          </p>

        </div>

      </div>

    </div>
  );
}

export default SD;