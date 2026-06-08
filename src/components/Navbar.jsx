import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  FaAtom, FaHome, FaFighterJet, FaMedal, FaGraduationCap,
  FaClipboardList, FaRocket, FaHeartbeat, FaUserCircle,
  FaMoon, FaSun, FaTimes, FaBars, FaChevronRight, FaSignOutAlt
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();
  const headerRef = useRef(null);

  // Hide LUMINA logo on JEE/NEET pages
  const hideLogo = ["/jee-prep", "/neet-prep"].includes(location.pathname);

  // Publish header height as a CSS variable so pages can avoid overlap with fixed header
  useEffect(() => {
    const setHeaderHeight = () => {
      if (headerRef.current) {
        const h = headerRef.current.offsetHeight;
        document.documentElement.style.setProperty('--app-header-height', `${h}px`);
      }
    };
    setHeaderHeight();
    window.addEventListener('resize', setHeaderHeight);
    return () => window.removeEventListener('resize', setHeaderHeight);
  }, [menuOpen]);

  // Theme state
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const s = localStorage.getItem('theme');
    if (s) return s === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [menuOpen]);

  // Helper function to generate dynamic classes with unique active colors
  const getNavLinkClass = (isActive, activeColor) =>
    `flex items-center justify-between py-3.5 px-6 transition-all duration-300 group rounded-2xl mx-3 my-1 ${isActive
      ? `${activeColor} backdrop-blur-md text-white shadow-md`
      : 'text-gray-600 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white'
    }`;

  // Array of navigation items with distinct colors
  const navItems = [
    { path: "/", label: "Home", icon: FaHome, color: "bg-indigo-500/90 dark:bg-indigo-600/90" },
    { path: "/nda", label: "NDA Preparation", icon: FaFighterJet, color: "bg-sky-500/90 dark:bg-sky-600/90" },
    { path: "/cds", label: "CDS Preparation", icon: FaMedal, color: "bg-emerald-500/90 dark:bg-emerald-600/90" },
    { path: "/board-preparation", label: "Board Exams", icon: FaGraduationCap, color: "bg-purple-500/90 dark:bg-purple-600/90" },
    { path: "/mocktest", label: "Mock Tests (NDA/CDS)", icon: FaClipboardList, color: "bg-amber-500/90 dark:bg-amber-600/90" },
    { path: "/jee-prep", label: "JEE Preparation", icon: FaRocket, color: "bg-rose-500/90 dark:bg-rose-600/90" },
    { path: "/neet-prep", label: "NEET Preparation", icon: FaHeartbeat, color: "bg-teal-500/90 dark:bg-teal-600/90" },
  ];

  return (
    <>
      {/* Floating Header - Enhanced Glass Effect */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="px-6 py-4 flex items-center gap-4 max-w-7xl mx-auto pointer-events-auto">
          {/* Hamburger Trigger */}
          <button
            className="p-3 rounded-2xl bg-white/60 dark:bg-black/40 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/40 dark:border-white/10 text-gray-700 dark:text-white/90 hover:scale-105 active:scale-95 transition-all"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <FaBars size={18} />
          </button>

          {/* Logo Section — hidden on JEE / NEET pages */}
          {!hideLogo && (
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 dark:bg-black/90 shadow-xl border border-gray-200 dark:border-white/10 group active:scale-95 transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center text-white">
                <FaAtom size={18} className="group-hover:rotate-180 transition-transform duration-1000" />
              </div>
              <span className="text-lg font-black italic uppercase tracking-tighter text-gray-900 dark:text-white">
                LUMINA<span className="text-indigo-600">.</span>
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Dimmed Overlay */}
      <div
        className={`fixed inset-0 bg-gray-900/40 dark:bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-500 ${menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Sidebar - Deep Glassmorphism */}
      <aside
        className={`fixed left-0 top-0 h-full w-[20rem] bg-white/70 dark:bg-[#121212]/60 backdrop-blur-2xl z-[70] shadow-[20px_0_40px_rgba(0,0,0,0.1)] transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border-r border-white/50 dark:border-white/10 ${menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full font-sans">
          {/* Sidebar Close Header */}
          <div className="px-8 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FaAtom className="text-indigo-500 text-lg" />
              <span className="text-[0.65rem] font-medium tracking-[0.25em] text-gray-500 dark:text-white/50 uppercase">
                Explore More
              </span>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-gray-400 dark:text-white/50 hover:text-gray-700 dark:hover:text-white transition-colors"
            >
              <FaTimes size={18} />
            </button>
          </div>

          {/* Nav Options Mapped */}
          <div className="flex-1 overflow-y-auto pb-4 custom-scrollbar">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => getNavLinkClass(isActive, item.color)}
              >
                <div className="flex items-center gap-4">
                  <item.icon size={18} className="opacity-80" />
                  <span className="text-[0.95rem] font-medium tracking-wide">{item.label}</span>
                </div>
                <FaChevronRight size={10} className="opacity-40" />
              </NavLink>
            ))}

            <div className="h-px bg-gray-200/50 dark:bg-white/10 my-4 mx-8" />

            {/* Login / Logout based on auth state */}
            {isAuthenticated ? (
              <>
                {/* User info */}
                <div className="flex items-center gap-3 px-6 py-2 mx-3">
                  {user?.picture ? (
                    <img src={user.picture} alt="" className="w-8 h-8 rounded-full object-cover border-2 border-indigo-400" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-[0.85rem] font-semibold text-gray-800 dark:text-white/90 truncate max-w-[150px]">{user?.name || 'User'}</span>
                    <span className="text-[0.65rem] text-gray-500 dark:text-white/40">{user?.mobile ? `+91 ${user.mobile}` : user?.email || ''}</span>
                  </div>
                </div>
                {/* Logout button */}
                <button
                  onClick={() => { logout(); setMenuOpen(false); navigate('/login'); }}
                  className="flex items-center justify-between py-3.5 px-6 transition-all duration-300 group rounded-2xl mx-3 my-1 text-gray-600 dark:text-white/70 hover:bg-red-500/10 dark:hover:bg-red-500/20 hover:text-red-600 dark:hover:text-red-400"
                >
                  <div className="flex items-center gap-4">
                    <FaSignOutAlt size={18} className="opacity-80" />
                    <span className="text-[0.95rem] font-medium tracking-wide">Logout</span>
                  </div>
                  <FaChevronRight size={10} className="opacity-40" />
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => getNavLinkClass(isActive, "bg-slate-500/90 dark:bg-slate-600/90")}
              >
                <div className="flex items-center gap-4">
                  <FaUserCircle size={18} className="opacity-80" />
                  <span className="text-[0.95rem] font-medium tracking-wide">Login / Sign Up</span>
                </div>
                <FaChevronRight size={10} className="opacity-40" />
              </NavLink>
            )}
          </div>

          {/* Theme Switcher */}
          <div className="p-6">
            <button
              className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/50 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-white/10 shadow-[0_2px_15px_rgba(0,0,0,0.05)] transition-all hover:bg-white/70 dark:hover:bg-black/50"
              onClick={() => setDark(!dark)}
            >
              <div className="flex items-center gap-3">
                {dark ? (
                  <FaMoon className="text-indigo-400 text-lg" />
                ) : (
                  <FaSun className="text-yellow-500 text-lg" />
                )}
                <span className="text-[0.75rem] font-semibold tracking-wider text-gray-700 dark:text-white/80">
                  {dark ? 'DARK MODE' : 'LIGHT MODE'}
                </span>
              </div>
              <div className={`w-11 h-6 rounded-full relative transition-colors duration-300 ease-in-out ${dark ? 'bg-indigo-500' : 'bg-gray-300 dark:bg-white/20'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ease-in-out ${dark ? 'left-6' : 'left-1'}`} />
              </div>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;