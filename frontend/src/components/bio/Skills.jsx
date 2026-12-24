import { motion } from "framer-motion";
import { Box, Code2, Compass } from "lucide-react";
import { SKILLS } from "../../config";
import { Glass, Eyebrow } from "./Glass";

const ICONS = { "3d": Box, code: Code2, lead: Compass };

export const Skills = () => (
  <div data-testid="skills-content" className="grid gap-3 md:grid-cols-3">
    {SKILLS.map((s, i) => {
      const Icon = ICONS[s.id];
      return (
        <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }}>
          <Glass data-testid={`skill-card-${s.id}`} className="flex h-full flex-col rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="brand-glow text-white"><Icon size={26} strokeWidth={1.25} /></span>
              <Eyebrow>{s.level}</Eyebrow>
            </div>
            <h3 className="mt-10 font-display text-3xl leading-none text-white">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{s.text}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {s.tags.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </Glass>
        </motion.div>
      );
    })}
  </div>
);
