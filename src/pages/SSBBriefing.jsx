import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  FaYoutube,
  FaList,
  FaIdCard,
  FaBrain,
  FaPuzzlePiece,
  FaUserTie,
  FaMapMarkedAlt,
  FaCalendarAlt,
  FaComments,
  FaStar,
  FaFilePdf,
} from "react-icons/fa";


// ─── Helpers ────────────────────────────────────────────────────────────────
function isPlaylist(url) {
  try {
    const p = new URL(url);
    return (
      p.searchParams.has("list") &&
      !p.pathname.startsWith("/live/") &&
      !p.hostname.replace("www.", "").includes("youtu.be")
    );
  } catch {
    return false;
  }
}


// ─── 3D Tilt Card Wrapper ────────────────────────────────────────────────────
function TiltCard({ children, className, style }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", ...style }}
      className={className}
    >
      {children}
    </motion.div>
  );
}


// ─── Floating Particle ───────────────────────────────────────────────────────
function Particle({ style, isDark }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ ...style, opacity: isDark ? undefined : 0.5 }}
      animate={{
        y: [0, -120, 0],
        opacity: [0, isDark ? 1 : 0.5, 0],
        scale: [0.5, 1.2, 0.5],
      }}
      transition={{
        duration: style.duration,
        repeat: Infinity,
        delay: style.delay,
        ease: "easeInOut",
      }}
    />
  );
}


// ─── Main Component ──────────────────────────────────────────────────────────
const cardThemes = [
  {
    icon: FaIdCard,
    tag: "Screening Guide",
    gradient: "from-blue-600 via-cyan-500 to-teal-400",
    glow: "rgba(6,182,212,0.55)",
    glowLight: "rgba(6,182,212,0.25)",
    tagBg: "bg-cyan-100 text-cyan-700 border-cyan-300 dark:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/40",
    shimmer: "from-cyan-400 via-blue-300 to-cyan-400",
  },
  {
    icon: FaBrain,
    tag: "OIR Guide",
    gradient: "from-indigo-600 via-violet-500 to-purple-400",
    glow: "rgba(139,92,246,0.55)",
    glowLight: "rgba(139,92,246,0.25)",
    tagBg: "bg-violet-100 text-violet-700 border-violet-300 dark:bg-violet-500/20 dark:text-violet-300 dark:border-violet-500/40",
    shimmer: "from-violet-400 via-indigo-300 to-violet-400",
  },
  {
    icon: FaPuzzlePiece,
    tag: "Psychological Tests",
    gradient: "from-rose-600 via-pink-500 to-fuchsia-400",
    glow: "rgba(244,63,94,0.55)",
    glowLight: "rgba(244,63,94,0.25)",
    tagBg: "bg-pink-100 text-pink-700 border-pink-300 dark:bg-pink-500/20 dark:text-pink-300 dark:border-pink-500/40",
    shimmer: "from-pink-400 via-rose-300 to-pink-400",
  },
  {
    icon: FaUserTie,
    tag: "Interview Experience",
    gradient: "from-emerald-600 via-green-500 to-lime-400",
    glow: "rgba(16,185,129,0.55)",
    glowLight: "rgba(16,185,129,0.25)",
    tagBg: "bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40",
    shimmer: "from-emerald-400 via-green-300 to-emerald-400",
  },
  {
    icon: FaMapMarkedAlt,
    tag: "GTO Guide",
    gradient: "from-orange-600 via-amber-500 to-yellow-400",
    glow: "rgba(245,158,11,0.55)",
    glowLight: "rgba(245,158,11,0.25)",
    tagBg: "bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/40",
    shimmer: "from-amber-400 via-orange-300 to-amber-400",
  },
  {
    icon: FaCalendarAlt,
    tag: "5 Day Experience",
    gradient: "from-violet-700 via-purple-600 to-indigo-400",
    glow: "rgba(124,58,237,0.55)",
    glowLight: "rgba(124,58,237,0.25)",
    tagBg: "bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/40",
    shimmer: "from-purple-400 via-violet-300 to-purple-400",
  },
  {
    icon: FaComments,
    tag: "Language System",
    gradient: "from-sky-600 via-blue-500 to-indigo-400",
    glow: "rgba(14,165,233,0.55)",
    glowLight: "rgba(14,165,233,0.25)",
    tagBg: "bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-500/40",
    shimmer: "from-sky-400 via-blue-300 to-sky-400",
  },
  {
    icon: FaStar,
    tag: "Real Life Experience",
    gradient: "from-fuchsia-600 via-pink-500 to-rose-400",
    glow: "rgba(217,70,239,0.55)",
    glowLight: "rgba(217,70,239,0.25)",
    tagBg: "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-300 dark:bg-fuchsia-500/20 dark:text-fuchsia-300 dark:border-fuchsia-500/40",
    shimmer: "from-fuchsia-400 via-pink-300 to-fuchsia-400",
  },
  {
    icon: FaFilePdf,
    tag: "Study Material",
    gradient: "from-red-600 via-rose-500 to-pink-400",
    glow: "rgba(225,29,72,0.55)",
    glowLight: "rgba(225,29,72,0.25)",
    tagBg: "bg-red-100 text-red-700 border-red-300 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/40",
    shimmer: "from-red-400 via-rose-300 to-red-400",
  },
];

const rawVideos = [
  { title: "SSB Screening Test Briefing", link: "https://youtu.be/wuat_OH4VP4?si=7i4bsmMR5QLXoEi7" },
  { title: "What is OIR?", link: "https://youtu.be/myzHczKTNwY?si=oi9PCDcHKV-6QCtM" },
  { title: "SSB Psychological Test Briefing", link: "https://youtu.be/SchRBpMbnYQ?si=DAMKEp8l3LCYgGwT" },
  { title: "SSB Interview Experience", link: "https://youtu.be/kKxKcvR-ieM?si=ptz-kbiXyppfze0w" },
  { title: "SSB GTO Briefing", link: "https://youtu.be/ZiWmr7QM2wA?si=YQ87yJO3-lQt7Alk" },
  { title: "5 Days in SSB", link: "https://youtu.be/h_bAoXUDZYY?si=9acoE6gyCGLFrVNY" },
  { title: "Can We Use Hindi in SSB Interview?", link: "https://youtu.be/oQJyz3FPix8?si=3_IqdMfs7fqvL2IS" },
  { title: "SSB Real Life Experience", link: "https://youtu.be/7Q63UvNr4PQ?si=1YOeFboUwMNddnfH" },
  { title: "THUMB RULES - WAT, TAT, SRT", file: "/pdfs/thumb-rules.pdf" },
];

const videos = rawVideos.map((v, i) => ({ ...v, ...cardThemes[i] }));

const particles = Array.from({ length: 24 }, (_, i) => ({
  width: Math.random() * 4 + 2,
  height: Math.random() * 4 + 2,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  background: ["#818cf8", "#38bdf8", "#f472b6", "#34d399", "#fb923c", "#a78bfa"][i % 6],
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 5,
}));

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function SSBBriefing() {
  const isDark = document.documentElement.classList.contains("dark");

  return (
    <>
      <style>{`
        @keyframes blob {
          0%   { transform: translate(0,0) scale(1); }
          33%  { transform: translate(40px,-60px) scale(1.15); }
          66%  { transform: translate(-30px,30px) scale(0.88); }
          100% { transform: translate(0,0) scale(1); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .blob { animation: blob 9s infinite ease-in-out; }
        .d2   { animation-delay: 2s; }
        .d4   { animation-delay: 4s; }
        .d6   { animation-delay: 6s; }
        .shimmer-border {
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }
        .card-depth { transform-style: preserve-3d; }
        .card-inner  { transform: translateZ(20px); }
      `}</style>

      <div className="relative min-h-screen w-full overflow-hidden
        bg-gradient-to-br from-slate-100 via-white to-blue-50
        dark:bg-gradient-to-br dark:from-[#06081a] dark:via-[#0a0d24] dark:to-[#06081a]
        py-24 px-4 font-sans transition-colors duration-500">

        {/* ── Ambient blobs ── */}
        <div className="blob pointer-events-none absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-indigo-300/30 dark:bg-indigo-700/25 blur-[120px]" />
        <div className="blob d2 pointer-events-none absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-purple-300/25 dark:bg-purple-700/20 blur-[120px]" />
        <div className="blob d4 pointer-events-none absolute -bottom-32 left-1/4 h-[460px] w-[460px] rounded-full bg-cyan-300/25 dark:bg-cyan-700/20 blur-[120px]" />
        <div className="blob d6 pointer-events-none absolute bottom-1/4 right-1/4 h-[360px] w-[360px] rounded-full bg-pink-300/20 dark:bg-pink-700/15 blur-[120px]" />

        {/* ── Floating particles ── */}
        {particles.map((p, i) => (
          <Particle key={i} style={p} isDark={isDark} />
        ))}

        {/* ── Dot-grid overlay ── */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mb-20 text-center"
        >
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border
              border-indigo-400/40 bg-indigo-100/80 text-indigo-700
              dark:border-indigo-500/40 dark:bg-indigo-900/50 dark:text-indigo-300
              px-5 py-1.5 text-xs font-bold uppercase tracking-widest shadow-lg
              dark:shadow-indigo-900/40 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500 dark:bg-indigo-300" />
            </span>
            🎖️ Official SSB Series
          </motion.span>

          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-600 dark:from-indigo-400 dark:via-purple-300 dark:to-pink-400 bg-clip-text text-5xl font-black tracking-tight text-transparent drop-shadow-2xl md:text-7xl">
            SSB Briefing
            <br />
            <span className="text-4xl font-bold text-slate-700 dark:text-white/80 md:text-5xl">
              Reference Hub
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base font-medium text-slate-500 dark:text-slate-400 md:text-lg">
            Master the complete SSB selection process across all testing phases
            with curated expert briefings.
          </p>

          <div className="mx-auto mt-8 h-px w-40 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
        </motion.div>

        {/* ── Cards Grid ── */}
        {/* 
          ✅ CHANGES MADE FOR LARGER CARDS:
          - Grid changed from xl:grid-cols-4 → xl:grid-cols-3 (fewer columns = wider cards)
          - gap-6 → gap-8 (more breathing room between cards)
          - Card padding: p-7 → p-10 (more internal space)
          - Icon box: h-16 w-16 → h-24 w-24 (bigger icon container)
          - Icon size: text-3xl → text-5xl (larger icon)
          - Icon margin: mb-6 mt-5 → mb-8 mt-6
          - Title: text-lg → text-xl (bigger title text)
          - CTA button: px-6 py-2.5 text-sm → px-8 py-3.5 text-base
          - CTA margin: mt-7 → mt-10
          - Tag badge: text-[9px] px-3 py-1 → text-[11px] px-4 py-1.5
          - Top accent bar: h-[3px] → h-[4px], hover h-[4px] → h-[6px]
        -->
        -->
        */}
        <motion.div
          className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {videos.map((video, index) => {
            const Icon = video.icon;
            const isPlaylistLink = isPlaylist(video.link);

            return (
              <motion.div key={index} variants={cardVariants}>
                <TiltCard className="group h-full cursor-pointer">
                  <motion.a
                    href={video.link || video.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.96 }}
                    className="card-depth relative block h-full overflow-hidden rounded-3xl p-[1.5px]"
                    style={{
                      background: `linear-gradient(135deg, ${isDark ? video.glow : video.glowLight}, transparent 60%)`,
                    }}
                  >
                    {/* Shimmer border ring */}
                    <div
                      className={`shimmer-border pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-r ${video.shimmer} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                      style={{ backgroundSize: "200% auto", padding: "1.5px" }}
                    />

                    {/* Card body */}
                    <div className="relative flex h-full flex-col overflow-hidden rounded-[22px]
                      bg-white/80 dark:bg-[#0d1124]/90
                      backdrop-blur-xl p-10
                      shadow-lg dark:shadow-none
                      transition-colors duration-500">

                      {/* Gradient wash */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${video.gradient} opacity-[0.06] dark:opacity-10 transition-opacity duration-500 group-hover:opacity-[0.12] dark:group-hover:opacity-20`}
                      />

                      {/* Top accent bar */}
                      <div
                        className={`absolute left-0 top-0 h-[4px] w-full bg-gradient-to-r ${video.gradient} opacity-70 transition-all duration-500 group-hover:opacity-100 group-hover:h-[6px]`}
                      />

                      {/* Tag badge */}
                      <div className="absolute right-5 top-5 z-20">
                        <span
                          className={`rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm ${video.tagBg}`}
                        >
                          {video.tag}
                        </span>
                      </div>

                      {/* Icon */}
                      <div className="card-inner relative z-10 mb-8 mt-6 flex justify-center">
                        <div className="relative">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            className={`absolute -inset-2 rounded-full bg-gradient-to-r ${video.gradient} opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-60`}
                          />
                          <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                            className={`absolute -inset-[3px] rounded-full border-2 border-dashed border-transparent bg-gradient-to-r ${video.gradient} opacity-0 [mask:padding-box,border-box] [mask-composite:destination-out] transition-opacity duration-300 group-hover:opacity-50`}
                          />
                          {/* Icon box — enlarged */}
                          <div
                            className={`relative flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${video.gradient} text-5xl text-white shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6`}
                            style={{
                              boxShadow: `0 8px 32px ${isDark ? video.glow : video.glowLight}`,
                            }}
                          >
                            <Icon />
                          </div>
                        </div>
                      </div>

                      {/* Title — enlarged */}
                      <h2 className="card-inner relative z-10 mb-auto text-center text-xl font-bold leading-snug
                        text-slate-800 dark:text-white/90
                        transition-colors duration-300
                        group-hover:text-slate-950 dark:group-hover:text-white">
                        {video.title}
                      </h2>

                      {/* CTA Button — enlarged */}
                      <div className="card-inner relative z-10 mt-10 flex justify-center">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full
                            bg-slate-100 dark:bg-white/5
                            px-8 py-3.5 text-base font-semibold tracking-wide
                            text-slate-500 dark:text-white/60
                            ring-1 ring-slate-200 dark:ring-white/10
                            transition-all duration-400
                            group-hover:bg-gradient-to-r ${video.gradient}
                            group-hover:text-white group-hover:ring-0`}
                        >
                          {Icon === FaFilePdf ? (
                            <FaFilePdf className="text-lg transition-transform duration-300 group-hover:scale-125" />
                          ) : isPlaylistLink ? (
                            <FaList className="text-lg transition-transform duration-300 group-hover:scale-125" />
                          ) : (
                            <FaYoutube className="text-lg transition-transform duration-300 group-hover:scale-125" />
                          )}
                          {Icon === FaFilePdf ? "Add / View PDF" : isPlaylistLink ? "Open Playlist" : "Watch Briefing"}
                        </span>
                      </div>
                    </div>
                  </motion.a>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Footer ── */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="relative z-10 mx-auto mt-24 h-px max-w-lg bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="relative z-10 mt-4 text-center text-xs tracking-widest text-slate-400 dark:text-slate-600"
        >
          SSB BRIEFING REFERENCE HUB · ALL PHASES COVERED
        </motion.p>
      </div>
    </>
  );
}