import { motion } from "framer-motion";
import { Guitar, Droplets, Gamepad2, CarFront } from "lucide-react";
import { BIOGRAPHY, PROFILE } from "../../config";
import { Glass } from "./Glass";

const ICONS = [Guitar, Droplets, Gamepad2, CarFront];

export const Biography = () => (
  <div data-testid="biography-content">
    <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
      {PROFILE.name}, {PROFILE.age}. Off the clock, it comes down to four things.
    </p>
    <div data-testid="biography-grid-pillars" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {BIOGRAPHY.map((b, i) => {
        const Icon = ICONS[i] ?? Gamepad2;
        return (
          <motion.div key={b} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.07 * i, type: "spring", stiffness: 240, damping: 24 }}>
            <Glass data-testid={`bio-pillar-${i}`} className="group flex aspect-[4/5] flex-col justify-between rounded-3xl p-5 sm:aspect-square sm:p-6">
              <span className="font-mono text-[11px] text-zinc-400">0{i + 1}</span>
              <span className="brand-glow self-center text-white transition-transform duration-500 group-hover:scale-110">
                <Icon size={44} strokeWidth={1} />
              </span>
              <span className="font-display text-2xl leading-none text-white sm:text-3xl">{b}</span>
            </Glass>
          </motion.div>
        );
      })}
    </div>
  </div>
);
