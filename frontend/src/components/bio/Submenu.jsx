import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

const spring = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 };

export const Submenu = ({ id, index, title, hint, open, onToggle, children }) => (
  <motion.section
    id={id}
    layout
    transition={spring}
    data-testid={`submenu-${id}`}
    className={`glass submenu ${open ? "is-open" : ""}`}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
  >
    <motion.button
      layout="position"
      data-testid={`submenu-toggle-${id}`}
      onClick={onToggle}
      whileTap={{ scale: 0.985 }}
      aria-expanded={open}
      className="flex w-full items-center gap-4 px-5 py-6 text-left sm:gap-8 sm:px-8 sm:py-8"
    >
      <span className="font-mono text-xs text-zinc-400">{String(index).padStart(2, "0")}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-3xl leading-none text-white sm:text-5xl">{title}</span>
        <span className="mt-2 block truncate text-sm text-zinc-400">{hint}</span>
      </span>
      <motion.span
        animate={{ rotate: open ? 135 : 0 }}
        transition={spring}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border ${open ? "border-white/60 bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.45)]" : "border-white/15 text-white"}`}
      >
        <Plus size={18} strokeWidth={1.5} />
      </motion.span>
    </motion.button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="body"
          data-testid={`submenu-body-${id}`}
          initial={{ height: 0, opacity: 0, filter: "blur(10px)" }}
          animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
          exit={{ height: 0, opacity: 0, filter: "blur(8px)" }}
          transition={{ height: spring, opacity: { duration: 0.35 }, filter: { duration: 0.4 } }}
          className="overflow-hidden"
        >
          <div className="px-5 pb-6 sm:px-8 sm:pb-8">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.section>
);
