import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBook, FaShieldAlt, FaAtom, FaArrowRight, FaMoon, FaSun,
} from "react-icons/fa";

// ─────────────────────────────────────────────────────────────────────────────
//  FLOATING OBJECTS  — study-themed emojis + math symbols
// ─────────────────────────────────────────────────────────────────────────────
const ITEMS = [
  { label: "⚛",  size: 48 }, { label: "📖", size: 44 },
  { label: "∑",  size: 40 }, { label: "🛡",  size: 44 },
  { label: "⚗",  size: 46 }, { label: "🧬", size: 44 },
  { label: "📐", size: 42 }, { label: "🔬", size: 44 },
  { label: "📝", size: 40 }, { label: "🏅", size: 42 },
  { label: "⚡", size: 38 }, { label: "🧪", size: 42 },
  { label: "🌍", size: 44 }, { label: "📊", size: 40 },
  { label: "∫",  size: 42 }, { label: "π",  size: 38 },
  { label: "📚", size: 44 }, { label: "🎯", size: 40 },
  { label: "🔭", size: 42 }, { label: "💡", size: 38 },
  { label: "🧮", size: 40 }, { label: "📏", size: 36 },
];

// ─────────────────────────────────────────────────────────────────────────────
//  ZERO-GRAVITY PHYSICS CANVAS
// ─────────────────────────────────────────────────────────────────────────────
function ZeroGravityCanvas({ isDark }) {
  const canvasRef = useRef(null);
  const cleanupRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const setSize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();

    const ctx = canvas.getContext("2d");

    const FILLS = isDark
      ? [
          "rgba(99,102,241,0.50)",  "rgba(16,185,129,0.46)",
          "rgba(236,72,153,0.46)",  "rgba(245,158,11,0.46)",
          "rgba(59,130,246,0.50)",  "rgba(139,92,246,0.48)",
          "rgba(20,184,166,0.46)",  "rgba(244,63,94,0.44)",
        ]
      : [
          "rgba(99,102,241,0.14)",  "rgba(16,185,129,0.14)",
          "rgba(236,72,153,0.14)",  "rgba(245,158,11,0.14)",
          "rgba(59,130,246,0.14)",  "rgba(139,92,246,0.14)",
          "rgba(20,184,166,0.14)",  "rgba(244,63,94,0.12)",
        ];

    const STROKES = isDark
      ? [
          "rgba(99,102,241,0.95)",  "rgba(16,185,129,0.90)",
          "rgba(236,72,153,0.90)",  "rgba(245,158,11,0.90)",
          "rgba(59,130,246,0.95)",  "rgba(139,92,246,0.92)",
          "rgba(20,184,166,0.90)",  "rgba(244,63,94,0.88)",
        ]
      : [
          "rgba(99,102,241,0.50)",  "rgba(16,185,129,0.50)",
          "rgba(236,72,153,0.50)",  "rgba(245,158,11,0.50)",
          "rgba(59,130,246,0.50)",  "rgba(139,92,246,0.50)",
          "rgba(20,184,166,0.50)",  "rgba(244,63,94,0.46)",
        ];

    const TEXT_C  = isDark ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.78)";

    const W = canvas.width;
    const H = canvas.height;
    const rand = (a, b) => a + Math.random() * (b - a);

    // Scale down items on small screens
    const scaleFactor = Math.min(1, window.innerWidth / 768);

    const bodies = ITEMS.map((item, i) => {
      const r   = (item.size / 2 + rand(0, 8)) * scaleFactor;
      const ci  = i % FILLS.length;
      const spd = rand(0.28, 0.78);
      const ang = rand(0, Math.PI * 2);
      const shape = i % 3;
      return {
        x: rand(r + 10, W - r - 10),
        y: rand(r + 10, H - r - 10),
        r,
        vx:    Math.cos(ang) * spd,
        vy:    Math.sin(ang) * spd,
        rot:   rand(0, Math.PI * 2),
        vrot:  rand(-0.007, 0.007),
        label: item.label,
        fill:   FILLS[ci],
        stroke: STROKES[ci],
        shape,
        glow: STROKES[ci],
        phase: rand(0, Math.PI * 2),
      };
    });

    const mouse = { x: -9999, y: -9999 };
    const REPEL_RADIUS = 140;
    const REPEL_FORCE  = 0.065;
    const MAX_SPEED    = 3.0;
    const FRICTION     = 0.9995;

    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    // Touch support
    const onTouch = (e) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };
    const onTouchEnd = () => { mouse.x = -9999; mouse.y = -9999; };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    const pathRoundedRect = (cx, cy, w, h, rad) => {
      const x = cx - w / 2, y = cy - h / 2;
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.arcTo(x + w, y, x + w, y + rad, rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
      ctx.lineTo(x + rad, y + h);
      ctx.arcTo(x, y + h, x, y + h - rad, rad);
      ctx.lineTo(x, y + rad);
      ctx.arcTo(x, y, x + rad, y, rad);
      ctx.closePath();
    };

    let frame = 0;
    let animId;

    const tick = () => {
      frame++;
      const CW = canvas.width;
      const CH = canvas.height;
      ctx.clearRect(0, 0, CW, CH);

      for (const b of bodies) {
        const dx   = b.x - mouse.x;
        const dy   = b.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < REPEL_RADIUS && dist > 1) {
          const strength = ((REPEL_RADIUS - dist) / REPEL_RADIUS) * REPEL_FORCE;
          b.vx += (dx / dist) * strength;
          b.vy += (dy / dist) * strength;
        }

        b.vx *= FRICTION;
        b.vy *= FRICTION;
        const spd = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
        if (spd > MAX_SPEED) {
          b.vx = (b.vx / spd) * MAX_SPEED;
          b.vy = (b.vy / spd) * MAX_SPEED;
        }
        if (spd < 0.18) {
          const a = Math.atan2(b.vy, b.vx);
          b.vx = Math.cos(a) * 0.18;
          b.vy = Math.sin(a) * 0.18;
        }

        b.x   += b.vx;
        b.y   += b.vy;
        b.rot += b.vrot;
        b.phase += 0.018;

        if (b.x - b.r < 0)   { b.x = b.r;       b.vx =  Math.abs(b.vx) * 0.92; }
        if (b.x + b.r > CW)  { b.x = CW - b.r;  b.vx = -Math.abs(b.vx) * 0.92; }
        if (b.y - b.r < 0)   { b.y = b.r;        b.vy =  Math.abs(b.vy) * 0.92; }
        if (b.y + b.r > CH)  { b.y = CH - b.r;   b.vy = -Math.abs(b.vy) * 0.92; }

        const breathe  = 0.75 + 0.25 * Math.sin(b.phase);
        const baseAlpha = isDark ? 0.82 : 0.70;
        ctx.globalAlpha = baseAlpha * breathe;

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);

        const side = b.r * 1.9;

        if (isDark) {
          ctx.shadowColor = b.glow;
          ctx.shadowBlur  = 14 * breathe;
        }

        if (b.shape === 0) {
          ctx.beginPath();
          ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        } else if (b.shape === 1) {
          pathRoundedRect(0, 0, side, side, b.r * 0.38);
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, b.r, b.r * 0.72, 0, 0, Math.PI * 2);
        }

        ctx.fillStyle   = b.fill;
        ctx.strokeStyle = b.stroke;
        ctx.lineWidth   = isDark ? 1.6 : 1.2;
        ctx.fill();
        ctx.stroke();

        ctx.shadowBlur = 0;

        const isEmoji  = b.label.length > 1 || b.label.charCodeAt(0) > 127;
        const fontSize = b.r * (isEmoji ? 0.85 : 1.05);
        ctx.font         = `${fontSize}px serif`;
        ctx.textAlign    = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle    = TEXT_C;
        ctx.fillText(b.label, 0, 0);

        ctx.restore();
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(tick);
    };

    tick();

    const onResize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    cleanupRef.current = () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", onResize);
    };

    return () => cleanupRef.current?.();
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      "fixed",
        inset:         0,
        width:         "100vw",
        height:        "100vh",
        zIndex:        0,
        display:       "block",
        pointerEvents: "none",
      }}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  SECTION DATA
// ─────────────────────────────────────────────────────────────────────────────
const SECTIONS = [
  {
    title: "Board Preparation",
    desc:  "Ace Class 10 & 12 with chapter-wise PDFs, structured notes and mock trials.",
    icon:  <FaBook />,
    path:  "/board-preparation",
    gradient:   "from-blue-600 to-cyan-500",
    glowColor:  "rgba(59,130,246,0.30)",
    badgeClass: "bg-blue-100/80 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
    badge: "Classes 10 & 12",
    accentLight: "#2563EB",
    accentDark:  "#93C5FD",
  },
  {
    title: "Defence Academy",
    desc:  "Elite NDA & CDS preparation. Structured modules to forge your path to service.",
    icon:  <FaShieldAlt />,
    path:  "/defence",
    gradient:   "from-emerald-600 to-teal-500",
    glowColor:  "rgba(17, 249, 52, 0.5)",
    badgeClass: "bg-emerald-100/80 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
    badge: "NDA · CDS",
    accentLight: "#059624",
    accentDark:  "#6EE7B7",
  },
  {
    title: "NEET / JEE Mastery",
    desc:  "Master core sciences with video lectures, PYQs and India's most advanced prep.",
    icon:  <FaAtom />,
    path:  "/neetjee",
    gradient:   "from-violet-600 to-fuchsia-600",
    glowColor:  "rgba(139,92,246,0.28)",
    badgeClass: "bg-violet-100/80 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300",
    badge: "NEET · JEE",
    accentLight: "#7C3AED",
    accentDark:  "#C4B5FD",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
//  HOME
// ─────────────────────────────────────────────────────────────────────────────
export default function Home() {
  const navigate = useNavigate();

  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // ── derived tokens ────────────────────────────────────────────
  const pageBg      = isDark
    ? "radial-gradient(ellipse at 55% 0%, #0d1b3e 0%, #020617 55%)"
    : "radial-gradient(ellipse at 55% 0%, #eef2ff 0%, #f8faff 60%)";

  const textPrimary   = isDark ? "#F1F5F9"  : "#0F172A";
  const textSecondary = isDark ? "#94A3B8"  : "#475569";
  const textMuted     = isDark ? "#475569"  : "#94A3B8";

  const cardBg      = isDark ? "rgba(10,17,38,0.68)"    : "rgba(255,255,255,0.68)";
  const cardBorder  = isDark ? "rgba(255,255,255,0.07)" : "rgba(15,23,42,0.09)";
  const cardShadow  = isDark ? "0 12px 40px rgba(0,0,0,0.55)" : "0 12px 40px rgba(15,23,42,0.10)";

  const pillBg     = isDark ? "rgba(79,70,229,0.16)" : "rgba(79,70,229,0.07)";
  const pillBorder = isDark ? "rgba(99,102,241,0.35)" : "rgba(79,70,229,0.22)";
  const pillText   = isDark ? "#A5B4FC" : "#4F46E5";

  return (
    <div
      className="min-h-screen w-full relative selection:bg-indigo-500 selection:text-white"
      style={{
        color: textPrimary,
        /* Prevent horizontal overflow on any screen */
        overflowX: "hidden",
        /* Ensure box model is sane */
        boxSizing: "border-box",
      }}
    >
      {/* ── Layer 0: page background colour ───────────────────── */}
      <div
        style={{
          position:   "fixed",
          inset:      0,
          zIndex:     -1,
          background: pageBg,
          transition: "background 0.55s ease",
        }}
      />

      {/* ── Layer 1: zero-gravity canvas ──────────────────────── */}
      <ZeroGravityCanvas isDark={isDark} />

      {/* ── Layer 2: all UI content ────────────────────────────── */}
      <div style={{ position: "relative", zIndex: 10, overflowX: "hidden" }}>

        {/* ── MAIN CONTENT ──────────────────────────────────────── */}
        <main
          style={{
            maxWidth: 1200,
            width: "100%",
            margin:   "0 auto",
            /* Responsive horizontal padding: less on small screens */
            padding:  "0 clamp(16px, 4vw, 24px)",
            boxSizing: "border-box",
          }}
        >
          {/* ── HERO ──────────────────────────────────────────── */}
          <div
            style={{
              textAlign:    "center",
              /* Tighter top padding on mobile */
              paddingTop:   "clamp(80px, 14vh, 160px)",
              paddingBottom: "clamp(40px, 7vh, 96px)",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.90, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Eyebrow pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
                style={{
                  display:        "inline-flex",
                  alignItems:     "center",
                  gap:            8,
                  marginBottom:   24,
                  padding:        "6px 16px",
                  borderRadius:   999,
                  background:     pillBg,
                  border:         `1px solid ${pillBorder}`,
                  color:          pillText,
                  /* Clamp font size so it never breaks layout on mobile */
                  fontSize:       "clamp(11px, 3vw, 13px)",
                  fontWeight:     600,
                  letterSpacing:  "0.04em",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  /* Prevent overflow */
                  maxWidth: "90vw",
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    width:        8,
                    height:       8,
                    flexShrink:   0,
                    borderRadius: "50%",
                    background:   "#6366F1",
                    animation:    "pulse 2s infinite",
                    display:      "inline-block",
                  }}
                />
                India's Premier Study Platform
              </motion.div>

              {/* Big headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="text-gray-900 dark:text-slate-100"
                style={{
                  /*
                   * KEY FIX: tighter clamp so the headline never
                   * exceeds the viewport width on narrow screens.
                   * Old: clamp(3rem, 9.5vw, 8rem) — 9.5vw of 430px ≈ 41px
                   * which still overflows because of letter-spacing.
                   * New floor is 2rem, and we tighten the vw multiplier.
                   */
                  fontSize:     "clamp(2rem, 8vw, 8rem)",
                  fontWeight:   900,
                  lineHeight:   0.95,
                  letterSpacing: "-0.03em",
                  marginBottom: 20,
                  textShadow:   isDark ? "0 0 60px rgba(99,102,241,0.20)" : "none",
                  /* Prevent word-break overflow */
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                Master{" "}
                <br />
                <span
                  style={{
                    backgroundImage:       "linear-gradient(120deg,#4F46E5 0%,#7C3AED 45%,#10B981 100%)",
                    WebkitBackgroundClip:  "text",
                    WebkitTextFillColor:   "transparent",
                    backgroundClip:        "text",
                    display:               "inline-block",
                    paddingRight:          "0.12em",
                  }}
                >
                  Your Potential
                </span>
              </motion.h1>

              {/* Sub-line */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.40, duration: 0.75, ease: "easeOut" }}
                style={{
                  fontSize:   "clamp(0.875rem, 3.5vw, 1.25rem)",
                  color:      textSecondary,
                  maxWidth:   560,
                  /* Ensure it doesn't overflow narrow screens */
                  width: "100%",
                  margin:     "0 auto 40px",
                  lineHeight: 1.65,
                  fontWeight: 400,
                  boxSizing: "border-box",
                }}
              >
                Choose your discipline and begin your journey to excellence.
              </motion.p>

              {/* Scroll hint */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.7 }}
                style={{
                  display:    "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap:        8,
                  color:      textMuted,
                  fontSize:   "clamp(10px, 2.5vw, 12px)",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  style={{ fontSize: 16 }}
                >
                  ↓
                </motion.div>
                Scroll to explore
              </motion.div>
            </motion.div>
          </div>

          {/* ── CARDS ─────────────────────────────────────────── */}
          <div
            style={{
              display:             "grid",
              /*
               * KEY FIX: on very small screens (< ~340px) a single
               * 300px minmax column would overflow. Use 1fr as the
               * minimum so cards always fit within the grid container.
               */
              gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
              gap:                 "clamp(12px, 3vw, 32px)",
              paddingBottom:       "clamp(40px, 8vw, 80px)",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {SECTIONS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 56 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay:    0.5 + idx * 0.15,
                  duration: 0.78,
                  ease:     [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -12, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(item.path)}
                className="group"
                style={{
                  position: "relative",
                  cursor: "pointer",
                  /* Prevent card itself from overflowing */
                  minWidth: 0,
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                {/* Glow halo */}
                <div
                  style={{
                    position:     "absolute",
                    inset:        -4,
                    borderRadius: "2.6rem",
                    background:   `radial-gradient(ellipse at 50% 0%, ${item.glowColor}, transparent 70%)`,
                    opacity:      0,
                    transition:   "opacity 0.45s ease",
                    zIndex:       -1,
                    pointerEvents: "none",
                  }}
                  className="group-hover:opacity-100"
                />

                {/* Card body */}
                <div
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = isDark ? item.accentDark : item.accentLight;
                    e.currentTarget.style.boxShadow = `0 0 40px -5px ${item.glowColor}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = cardBorder;
                    e.currentTarget.style.boxShadow = cardShadow;
                  }}
                  style={{
                    height:              "100%",
                    /* Responsive padding */
                    padding:             "clamp(20px, 5vw, 44px)",
                    borderRadius:        "2.2rem",
                    overflow:            "hidden",
                    position:            "relative",
                    background:          cardBg,
                    border:              `3px solid ${cardBorder}`,
                    backdropFilter:      "blur(28px)",
                    WebkitBackdropFilter: "blur(28px)",
                    boxShadow:           cardShadow,
                    transition:          "box-shadow 0.35s, border-color 0.35s",
                    boxSizing:           "border-box",
                    width:               "100%",
                  }}
                >
                  {/* Subtle top shimmer strip */}
                  <div
                    style={{
                      position:   "absolute",
                      top:        0,
                      left:       "10%",
                      right:      "10%",
                      height:     1,
                      background: isDark
                        ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)"
                        : "linear-gradient(90deg, transparent, rgba(255,255,255,0.90), transparent)",
                      borderRadius: 1,
                    }}
                  />

                  {/* Ghost icon watermark */}
                  <div
                    style={{
                      position:      "absolute",
                      right:         -8,
                      top:           -8,
                      fontSize:      "6.5rem",
                      lineHeight:    1,
                      opacity:       isDark ? 0.055 : 0.042,
                      pointerEvents: "none",
                      userSelect:    "none",
                      transition:    "transform 0.6s, opacity 0.4s",
                    }}
                    className="group-hover:scale-110 group-hover:opacity-[0.08]"
                  >
                    {item.icon}
                  </div>

                  {/* Badge */}
                  <span
                    className={item.badgeClass}
                    style={{
                      display:       "inline-block",
                      marginBottom:  16,
                      padding:       "4px 12px",
                      borderRadius:  999,
                      fontSize:      "clamp(10px, 2.5vw, 11px)",
                      fontWeight:    700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {item.badge}
                  </span>

                  {/* Icon chip */}
                  <div
                    className={`bg-gradient-to-br ${item.gradient} group-hover:scale-110 group-hover:rotate-3`}
                    style={{
                      width:          56,
                      height:         56,
                      borderRadius:   18,
                      display:        "flex",
                      alignItems:     "center",
                      justifyContent: "center",
                      color:          "#fff",
                      fontSize:       22,
                      marginBottom:   24,
                      boxShadow:      `0 8px 24px ${item.glowColor}`,
                      transition:     "transform 0.4s, box-shadow 0.4s",
                      flexShrink:     0,
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h2
                    style={{
                      fontSize:      "clamp(1.1rem, 4vw, 1.75rem)",
                      fontWeight:    800,
                      letterSpacing: "-0.025em",
                      color:         textPrimary,
                      marginBottom:  10,
                      transition:    "color 0.3s",
                      /* Prevent overflow */
                      wordBreak:     "break-word",
                    }}
                    className="group-hover:text-blue-500"
                  >
                    {item.title}
                  </h2>

                  {/* Description */}
                  <p
                    style={{
                      fontSize:     "clamp(13px, 3.2vw, 15px)",
                      lineHeight:   1.7,
                      color:        textSecondary,
                      marginBottom: 28,
                    }}
                  >
                    {item.desc}
                  </p>

                  {/* CTA row */}
                  <div
                    style={{
                      display:       "flex",
                      alignItems:    "center",
                      gap:           10,
                      fontSize:      "clamp(10px, 2.5vw, 12px)",
                      fontWeight:    800,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color:         isDark ? item.accentDark : item.accentLight,
                    }}
                  >
                    Enter Track
                    <div
                      style={{
                        height:       2,
                        borderRadius: 2,
                        background:   isDark ? item.accentDark : item.accentLight,
                        opacity:      0.4,
                        width:        20,
                        transition:   "width 0.5s ease",
                      }}
                      className="group-hover:w-[52px]"
                    />
                    <FaArrowRight
                      style={{ transition: "transform 0.3s" }}
                      className="group-hover:translate-x-1.5"
                    />
                  </div>

                  {/* Bottom gradient accent bar */}
                  <div
                    className={`bg-gradient-to-r ${item.gradient} group-hover:opacity-100`}
                    style={{
                      position:   "absolute",
                      bottom:     0,
                      left:       0,
                      right:      0,
                      height:     3,
                      opacity:    0,
                      transition: "opacity 0.45s ease",
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </main>

        {/* ── FOOTER ────────────────────────────────────────────── */}
        <footer
          style={{
            padding:       "clamp(20px, 4vw, 32px) 24px",
            textAlign:     "center",
            fontSize:      "clamp(10px, 2.5vw, 12px)",
            fontWeight:    600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color:         textMuted,
          }}
        >
          &copy; 2026 Lumina Educational Systems
        </footer>
      </div>

      {/* Global responsive overrides + pulse keyframe */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.88); }
        }

        /* Ensure the html/body never cause horizontal scroll */
        html, body {
          overflow-x: hidden;
          max-width: 100vw;
        }

        /* On very small screens, collapse card border-radius a little */
        @media (max-width: 400px) {
          /* target card bodies via inline styles won't apply here,
             but we can still catch any Tailwind-generated overflows */
          * { box-sizing: border-box; }
        }
      `}</style>
    </div>
  );
}