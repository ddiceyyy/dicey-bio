import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { PROFILE } from "../../config";

const LINKS = [
  { id: "interests", label: "Interests" },
  { id: "skill-sets", label: "Skill Sets" },
  { id: "past-experience", label: "Experience" },
  { id: "biography", label: "Biography" },
];

const Clock = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span data-testid="nav-clock" className="hidden font-mono text-[11px] tracking-[0.2em] text-zinc-300 sm:inline">
      {now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })}
    </span>
  );
};

export const Nav = ({ onJump }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      data-testid="nav-header"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.9, type: "spring", stiffness: 220, damping: 26 }}
      className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-5xl sm:top-6"
    >
      <nav className="glass glass-pill relative flex items-center justify-between gap-3 px-3 py-2 sm:px-4">
        <a href="#top" data-testid="nav-home-link" className="flex items-center gap-2.5 text-white">
          <Logo size={26} className="logo-glow" />
          <span className="font-display text-xl italic leading-none">{PROFILE.name}</span>
        </a>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2">
            <span className="pulse-dot" />
            <Clock />
          </span>
          <motion.button
            data-testid="nav-index-toggle"
            whileTap={{ scale: 0.94 }}
            onClick={() => setOpen((o) => !o)}
            className="pill-btn"
            aria-expanded={open}
          >
            <span className="relative block h-2.5 w-3.5">
              <motion.span animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className="absolute left-0 top-0 h-px w-full bg-white" />
              <motion.span animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} className="absolute bottom-0 left-0 h-px w-full bg-white" />
            </span>
            <span>Index</span>
          </motion.button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              data-testid="nav-index-menu"
              initial={{ opacity: 0, y: -8, scale: 0.96, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, scale: 0.97, filter: "blur(6px)" }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="glass !bg-[rgba(14,15,17,0.94)] absolute right-0 top-[calc(100%+10px)] w-60 origin-top-right rounded-3xl p-2"
            >
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.id}
                  data-testid={`nav-link-${l.id}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setOpen(false);
                    onJump(l.id);
                  }}
                  className="menu-item"
                >
                  <span className="font-mono text-[11px] text-zinc-400">0{i + 1}</span>
                  <span>{l.label}</span>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};
