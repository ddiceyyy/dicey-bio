import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { PROFILE } from "../../config";
import { scrollToId } from "../../lib/scroll";

export const Footer = () => (
  <footer data-testid="footer" className="mx-auto mt-24 max-w-6xl px-5 pb-10 sm:px-8">
    <div className="flex flex-col gap-8 border-t border-white/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-center gap-4 text-white">
        <Logo size={40} className="logo-glow" />
        <span className="font-display text-5xl italic leading-none sm:text-6xl">{PROFILE.name}</span>
      </div>
      <div className="flex items-center gap-4">
        <span data-testid="footer-static-badge" className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-400">
          © {new Date().getFullYear()} · {PROFILE.name}
        </span>
        <motion.button data-testid="back-to-top-button" whileTap={{ scale: 0.9 }} whileHover={{ y: -3 }} onClick={() => scrollToId("top")} className="pill-btn" aria-label="Back to top">
          <ArrowUp size={14} strokeWidth={1.5} />
        </motion.button>
      </div>
    </div>
  </footer>
);
