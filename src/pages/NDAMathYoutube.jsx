import React, { useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
//  DEVELOPER CONFIG — paste any YouTube URL format here
// ─────────────────────────────────────────────────────────────────────────────
const chapters = [
  { name: "Binomial Theorem",                          link: "https://www.youtube.com/live/wNVNHXdYC6g?si=dAkSlpJlwKp5Evwr"   },
  { name: "Matrices & Determinants",                   link: "https://www.youtube.com/live/LC9n-fNZPa0?si=lS2tA_0jZ-qttaHE"   },
  { name: "Trigonometry",                              link: "https://www.youtube.com/live/-zz7EnuQvR0?si=mjRSprwuFL4KvUJg"   },
  { name: "Inverse Trigonometry",                      link: "https://www.youtube.com/live/YKR1fzn13Fs?si=XLbB4dO_-8XdsAlT"   },
  { name: "(2D) Geometry (Straight Lines)",            link: "https://www.youtube.com/live/gSAwaVJS4oc?si=gsJ6JYDr38hrGzsv"   },
  { name: "(2D) Geometry (Revision)",                   link: "https://www.youtube.com/live/xmdn1TJlK_Q?si=vrnpOyqFuZY6fhsz"   },
  { name: "(3D) Geometry",                             link: "https://www.youtube.com/live/lE1tRuZ5_n0?si=TzYciyJFXC-INLfD"   },
  { name: "Vector Algebra",                            link: "https://www.youtube.com/live/3IfGtGJcu2k?si=bafSNI04Pz-CGSO8"   },
  { name: "Statistics",                                link: "https://youtu.be/2KcRsQLtkPw?si=7ue7X2pYqRYihSfT"               },
  { name: "Statistics (REVISION)",                     link: "https://www.youtube.com/live/qBs1RYblX_o?si=rh6YM4s9qnnMerf1"   },
  { name: "Permutation & Combination",                 link: "https://youtu.be/-dElRH-5P2A?si=k1TVNazQqKqdxXUf"               },
  { name: "Permutation & Combination (REVISION)",      link: "https://www.youtube.com/live/osK2wvMzgps?si=4tBcO1sKxOlR1L7R"   },
  { name: "Probability",                               link: "https://youtu.be/zhsM19B30n8?si=R79S6aWn4dWgIBvk"               },
  { name: "Probability (REVISION)",                    link: "https://www.youtube.com/live/iQjZyw-Y7uA?si=cRGIaDQ5pTBVU9GT"   },
  { name: "Permutation, Combination & Probability",    link: "https://www.youtube.com/live/8R3AN0Bj1XE?si=VRgxwrPOUuNb4bc4"   },
  { name: "Functions",                                 link: "https://www.youtube.com/live/3j4PfehKHC0?si=PY3zc5fcAANuflcT"   },
  { name: "Complex Numbers",                           link: "https://www.youtube.com/live/uykH6KnPLcU?si=el8ZMg-btRGoOtal"   },
  { name: "Sequences & Series",                        link: "https://www.youtube.com/live/IpB-kiaTDAg?si=CCet_rSjt-rJv1N5"   },
  { name: "Quadratic Equations",                       link: "https://www.youtube.com/live/cs6R_awDIj0?si=y1DoGhAVH3ofj-gp"   },
  { name: "Limits & Continuity",                       link: "https://www.youtube.com/live/oAgmlAZywDY?si=zC49jTbgGnjOd4Q7"   },
  { name: "Differentiation",                           link: "https://www.youtube.com/live/6Cd0RP008gk?si=bOmQ-HuWHch0pLEm"   },
  { name: "Application of Derivatives",                link: "https://www.youtube.com/live/3ShS2CDzYZA?si=BO3ExsRFRZWbW4_5"               },
  { name: "Indefinite Integration",                    link: "https://youtu.be/pQkZYGOsXfE?si=MdhwYcCIzoTIQbqc"               },
  { name: "Definite Integration",                      link: "https://youtu.be/XRf_k-aXyQo?si=XSjLU0eK19j5gWZZ"               },
  { name: "Differential Equations",                    link: "https://youtu.be/GgPAyDocFPo?si=zR14REVBBOlJEMdv"               },
  { name: "Conic Sections",                            link: "https://www.youtube.com/live/Z1xNI5GsD2c?si=s8-P6uVF3Qc3XPZm"   },
];
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
//  Extracts the bare video ID from any YouTube URL:
//    youtube.com/watch?v=ID  |  /live/ID  |  youtu.be/ID
// ─────────────────────────────────────────────────────────────────────────────
function extractVideoId(url) {
  if (!url) return null;
  try {
    const p    = new URL(url);
    const host = p.hostname.replace("www.", "");

    // youtu.be/<id>
    if (host === "youtu.be") {
      return p.pathname.slice(1).split("?")[0].trim() || null;
    }
    // /live/<id>
    if (p.pathname.startsWith("/live/")) {
      return p.pathname.replace("/live/", "").split("?")[0].trim() || null;
    }
    // watch?v=<id>
    return p.searchParams.get("v") || null;
  } catch {
    return null;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
//  Thumbnail image component — tries hqdefault, falls back to a gradient banner
// ─────────────────────────────────────────────────────────────────────────────
function Thumbnail({ link, name, index }) {
  const [error, setError] = React.useState(false);
  const videoId = extractVideoId(link);

  // Cycle through a set of gradient colours for the fallback banner
  const gradients = [
    "from-indigo-500 to-purple-500",
    "from-red-500 to-pink-500",
    "from-blue-500 to-cyan-500",
    "from-emerald-500 to-teal-500",
    "from-amber-500 to-orange-500",
    "from-violet-500 to-fuchsia-500",
  ];
  const fallbackGrad = gradients[index % gradients.length];

  if (videoId && !error) {
    return (
      <img
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt={name}
        className="w-full h-[160px] object-cover"
        onError={() => setError(true)}
      />
    );
  }

  // Fallback banner when no ID or image fails
  return (
    <div className={`w-full h-[160px] bg-gradient-to-br ${fallbackGrad}
      flex items-center justify-center`}>
      <span className="text-white text-4xl opacity-80">▶</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function NDAMathYoutube() {
  const [search, setSearch] = useState("");

  const filtered = chapters.filter((ch) =>
    ch.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen relative overflow-hidden
      bg-gradient-to-br
      from-indigo-50 via-blue-50 to-purple-100
      dark:from-gray-950 dark:via-gray-900 dark:to-black
      px-6 py-20">

      {/* Glow Background */}
      <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-indigo-400/30 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-purple-400/30 blur-[140px] rounded-full" />
      <div className="absolute top-1/2 left-1/3 w-[350px] h-[350px] bg-pink-400/20 blur-[120px] rounded-full" />

      {/* Title */}
      <div className="text-center mb-14 relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold
          bg-gradient-to-r
          from-red-500 via-pink-500 to-purple-600
          dark:from-red-400 dark:via-pink-400 dark:to-purple-400
          bg-clip-text text-transparent">
          🎥 NDA Mathematics Lectures
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg">
          Chapter-wise concept videos for NDA preparation
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-16 relative z-10">
        <input
          type="text"
          placeholder="Search Chapter..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-6 py-4 rounded-full
            bg-white/70 dark:bg-gray-800/70
            backdrop-blur-xl
            border border-white/40 dark:border-gray-700
            shadow-lg outline-none
            text-gray-800 dark:text-white
            focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid
        grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
        gap-8 relative z-10">

        {filtered.map((chapter, index) => (
          <a
            key={index}
            href={chapter.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative cursor-pointer"
          >
            {/* Glow Border */}
            <div className="absolute inset-0 rounded-2xl
              bg-gradient-to-r from-red-500 via-pink-500 to-purple-500
              blur opacity-40 group-hover:opacity-80 transition duration-500" />

            {/* Card */}
            <div className="relative
              bg-white/70 dark:bg-gray-800/70
              backdrop-blur-xl
              border border-white/40 dark:border-gray-700
              rounded-2xl overflow-hidden shadow-lg
              transform transition duration-500
              group-hover:-translate-y-3 group-hover:scale-105">

              {/* ── THUMBNAIL ── */}
              <div className="relative overflow-hidden">
                <Thumbnail link={chapter.link} name={chapter.name} index={index} />

                {/* Play overlay on hover */}
                <div className="absolute inset-0 bg-black/40
                  opacity-0 group-hover:opacity-100 transition duration-300
                  flex items-center justify-center">
                  <div className="bg-red-500 text-white rounded-full p-4 text-xl shadow-lg
                    group-hover:scale-110 transition duration-300">
                    ▶
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">

                {/* Header row */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-semibold
                    bg-red-100 text-red-600 px-3 py-1 rounded-full">
                    YouTube
                  </span>
                  <span className="text-gray-400 text-sm">#{index + 1}</span>
                </div>

                {/* Chapter title */}
                <h3 className="text-base font-semibold
                  text-gray-800 dark:text-white mb-4
                  group-hover:text-red-500 transition leading-snug">
                  {chapter.name}
                </h3>

                {/* Footer */}
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Watch Lecture</span>
                  <div className="bg-gradient-to-r from-red-500 to-pink-500
                    text-white px-4 py-2 rounded-lg text-sm font-semibold
                    group-hover:scale-105 transition">
                    ▶ Play
                  </div>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}