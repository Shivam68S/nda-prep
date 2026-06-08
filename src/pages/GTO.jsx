import React from "react";
import { useNavigate } from "react-router-dom";
import { FaDumbbell, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";

function GTO() {

  const navigate = useNavigate();

  const options = [
    {
      title: "Practice Sets",
      desc: "Practice real GTO tasks and improve leadership, teamwork and obstacle handling skills.",
      icon: <FaDumbbell size={34} />,
      path: "/ssb/gto/practice",
      gradient: "from-blue-500 via-indigo-500 to-purple-600"
    },
    {
      title: "YouTube Reference",
      desc: "Watch real GTO demonstrations, strategies and officer-like behaviour examples.",
      icon: <FaYoutube size={34} />,
      path: "/ssb/gto/youtube",
      gradient: "from-red-500 via-pink-500 to-orange-500"
    }
  ];

  return (

    <div className="relative min-h-screen flex flex-col items-center justify-center
      bg-gradient-to-br from-slate-100 via-white to-blue-50
      dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-slate-950
      overflow-hidden px-6 py-20 transition-colors duration-500">

      {/* PREMIUM BACKGROUND BLOBS */}

      <div className="absolute w-[600px] h-[600px] bg-purple-300 dark:bg-purple-600 opacity-30 blur-[160px] rounded-full -top-40 -left-40"></div>
      <div className="absolute w-[600px] h-[600px] bg-blue-300 dark:bg-blue-600 opacity-30 blur-[160px] rounded-full bottom-[-200px] right-[-200px]"></div>
      <div className="absolute w-[400px] h-[400px] bg-pink-300 dark:bg-pink-500 opacity-20 blur-[150px] rounded-full top-[40%] left-[40%]"></div>

      {/* HEADING */}

      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-extrabold text-center mb-20
        bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
        dark:from-blue-400 dark:via-purple-400 dark:to-pink-400
        text-transparent bg-clip-text tracking-wide"
      >
        GTO Practice Section
      </motion.h1>

      {/* CARDS */}

      <div className="grid md:grid-cols-2 gap-14 max-w-5xl w-full">

        {options.map((option, index) => (

          <motion.div
            key={index}
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            onClick={() => navigate(option.path)}
            className="group relative cursor-pointer"
          >

            {/* Animated Gradient Border */}

            <div
              className={`absolute inset-0 rounded-3xl
              bg-gradient-to-r ${option.gradient}
              blur opacity-30 dark:opacity-40 group-hover:opacity-70 dark:group-hover:opacity-80
              transition duration-500`}
            ></div>

            {/* CARD */}

            <div
              className="relative p-12 rounded-3xl
              bg-white/70 dark:bg-white/10 backdrop-blur-xl
              border border-slate-200 dark:border-white/20
              shadow-xl dark:shadow-2xl
              text-center
              transition duration-500
              group-hover:shadow-[0_20px_80px_rgba(0,0,0,0.15)] dark:group-hover:shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
            >

              {/* ICON */}

              <div
                className={`w-20 h-20 mx-auto flex items-center justify-center rounded-full
                bg-gradient-to-r ${option.gradient}
                text-white shadow-lg mb-6
                transition duration-500 group-hover:scale-110`}
              >
                {option.icon}
              </div>

              {/* TITLE */}

              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 tracking-wide">
                {option.title}
              </h2>

              {/* DESCRIPTION */}

              <p className="text-slate-500 dark:text-gray-300 leading-relaxed text-sm max-w-xs mx-auto">
                {option.desc}
              </p>

              {/* BUTTON */}

              <div className="mt-8">

                <span
                  className={`px-6 py-2 rounded-full text-sm font-semibold
                  bg-gradient-to-r ${option.gradient}
                  text-white shadow-lg
                  group-hover:shadow-2xl transition`}
                >
                  Explore
                </span>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default GTO; 