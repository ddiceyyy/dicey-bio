import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "../../config";
import { Glass, Eyebrow } from "./Glass";

export const Experience = () => (
  <ol data-testid="experience-content" className="flex flex-col gap-3">
    {EXPERIENCE.map((e, i) => (
      <motion.li key={e.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * i }}>
        <Glass
          as="a"
          href={e.link}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`experience-card-${e.id}`}
          className="group flex items-center gap-4 rounded-3xl p-3 pr-5 sm:gap-6 sm:p-4 sm:pr-7"
        >
          <span className="exp-frame h-16 w-16 shrink-0 sm:h-24 sm:w-24">
            <img src={e.image} alt={e.org} className="mono-img h-full w-full object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <Eyebrow>{e.role}</Eyebrow>
            <span className="mt-1.5 block truncate font-display text-2xl leading-tight text-white sm:text-4xl">{e.org}</span>
            <span className="block truncate text-xs text-zinc-400 sm:text-sm">{e.sub}</span>
          </span>
          <ArrowUpRight size={20} strokeWidth={1.25} className="shrink-0 text-zinc-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
        </Glass>
      </motion.li>
    ))}
  </ol>
);
