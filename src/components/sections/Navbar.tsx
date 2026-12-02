"use client";
import { motion, useScroll, useSpring, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Mail, Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { useLanguage } from "@/components/ui/language-provider";
import type { Lang } from "@/lib/i18n";

const navHrefs = [
  { key: "about" as const, href: "#about" },
  { key: "stack" as const, href: "#stack" },
  { key: "experience" as const, href: "#experience" },
  { key: "contact" as const, href: "#contact" },
];

// Section ids watched for the active-link highlight; "top" (the hero) clears it.
const observedIds = ["top", ...navHrefs.map((l) => l.key)];

function HintBubble({ align, theme, t }: { align: "center" | "right"; theme: "light" | "dark"; t: { hintLight: string; hintDark: string } }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.88 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4, scale: 0.92 }}
      transition={{ type: "spring", stiffness: 340, damping: 26 }}
      className={`absolute top-full mt-3 z-50 pointer-events-none ${
        align === "right" ? "right-0" : "left-1/2 -translate-x-1/2"
      }`}
    >
      <div
        className={`absolute -top-1.5 w-3 h-3 rotate-45 bg-gray-900 dark:bg-zinc-100 rounded-sm ${
          align === "right" ? "right-3" : "left-1/2 -translate-x-1/2"
        }`}
      />
      <div className="relative bg-gray-900 dark:bg-zinc-100 text-white dark:text-gray-900 text-xs font-medium px-3 py-2 rounded-xl shadow-xl whitespace-nowrap">
        {theme === "dark" ? t.hintLight : t.hintDark}
      </div>
    </motion.div>
  );
}

function LangDropdown({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Switch language"
        className="flex items-center gap-1 p-2 rounded-full text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 transition-all duration-200 text-xs font-semibold"
      >
        <Globe size={14} />
        {lang.toUpperCase()}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute right-0 top-full mt-2 z-50 min-w-[72px] rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl overflow-hidden"
          >
            {(["en", "de"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setOpen(false); }}
                className={`block w-full text-left px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                  lang === l
                    ? "bg-purple-500/10 text-purple-600 dark:text-purple-400"
                    : "text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const [showHint, setShowHint] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    observedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const show = setTimeout(() => setShowHint(true), 1400);
    return () => clearTimeout(show);
  }, []);

  useEffect(() => {
    if (!showHint) return;
    const hide = setTimeout(() => setShowHint(false), 4000);
    return () => clearTimeout(hide);
  }, [showHint]);

  const handleToggle = () => {
    toggle();
    setShowHint(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200/60 dark:border-zinc-800/60 shadow-lg shadow-gray-200/20 dark:shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute top-0 left-0 right-0 h-0.5 origin-left bg-linear-to-r from-purple-500 to-blue-500"
      />
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="text-gray-900 dark:text-white font-bold text-lg tracking-tight">
          AG<span className="text-purple-500">.</span>
        </a>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-1">
            {navHrefs.map((link) => (
              <a
                key={link.key}
                href={link.href}
                aria-current={active === link.key ? "true" : undefined}
                className={`relative px-3 py-1.5 text-sm transition-colors duration-200 ${
                  active === link.key
                    ? "text-purple-700 dark:text-purple-300"
                    : "text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {active === link.key && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-purple-500/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{t.nav[link.key]}</span>
              </a>
            ))}
          </div>
          <LangDropdown lang={lang} setLang={setLang} />
          <div className="relative">
            <button
              onClick={handleToggle}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 transition-all duration-200"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <AnimatePresence>
              {showHint && <HintBubble align="center" theme={theme} t={t.nav} />}
            </AnimatePresence>
          </div>
          <a
            href="mailto:goldoner@gmail.com"
            className="inline-flex items-center gap-1.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold px-4 py-1.5 transition-all duration-200"
          >
            <Mail size={14} />
            {t.nav.cta}
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <LangDropdown lang={lang} setLang={setLang} />
          <div className="relative">
            <button
              onClick={handleToggle}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 transition-all duration-200"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <AnimatePresence>
              {showHint && <HintBubble align="right" theme={theme} t={t.nav} />}
            </AnimatePresence>
          </div>
          <button
            className="text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-6 bg-current transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-current transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800 px-4 py-4 space-y-3"
        >
          {navHrefs.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block py-1 transition-colors ${
                active === link.key
                  ? "text-purple-700 dark:text-purple-300"
                  : "text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              {t.nav[link.key]}
            </a>
          ))}
          <a
            href="mailto:goldoner@gmail.com"
            className="block text-center rounded-full bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold px-4 py-2 transition-all"
          >
            {t.nav.cta}
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
