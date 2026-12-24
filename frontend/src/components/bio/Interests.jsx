import { motion } from "framer-motion";
import { Crosshair } from "lucide-react";
import { OVERWATCH } from "../../config";
import { Glass, Eyebrow } from "./Glass";
import { RobloxCard } from "./RobloxCard";

const OverwatchCard = () => (
  <Glass data-testid="overwatch-card" className="flex flex-col rounded-3xl p-6 sm:p-7">
    <div className="flex items-center justify-between">
      <Eyebrow>Overwatch</Eyebrow>
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="brand-glow text-white"
      >
        <Crosshair size={28} strokeWidth={1.25} />
      </motion.span>
    </div>
    <div className="mt-10">
      <span className="block font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400">Main</span>
      <span data-testid="overwatch-main" className="mt-2 block font-display text-5xl italic leading-none text-white sm:text-6xl">
        {OVERWATCH.main}
      </span>
    </div>
    <div className="mt-auto flex flex-wrap gap-2 pt-10">
      {OVERWATCH.tags.map((t) => (
        <span key={t} className="chip">{t}</span>
      ))}
    </div>
  </Glass>
);

export const Interests = () => (
  <div data-testid="interests-content">
    <Eyebrow>Favorite games</Eyebrow>
    <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <OverwatchCard />
      <RobloxCard />
    </div>
  </div>
);
