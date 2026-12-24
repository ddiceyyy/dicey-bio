import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowUpRight, Copy } from "lucide-react";
import { SOCIALS } from "../../config";
import { BrandIcon } from "./BrandIcon";
import { Eyebrow } from "./Glass";

const copy = async (s) => {
  try {
    await navigator.clipboard.writeText(s.handle);
  } catch {
    const t = document.createElement("textarea");
    t.value = s.handle;
    document.body.appendChild(t);
    t.select();
    document.execCommand("copy");
    t.remove();
  }
  toast(`${s.label} copied`, { description: s.handle });
};

const SocialTile = ({ s, i }) => {
  const ready = Boolean(s.handle);
  const isLink = s.action === "link" && ready;
  const Tag = isLink ? motion.a : motion.button;
  const linkProps = isLink ? { href: s.url(s.handle), target: "_blank", rel: "noopener noreferrer" } : {};
  const onClick = () => {
    if (!ready) toast(`${s.label} coming soon`);
    else if (s.action === "copy") copy(s);
  };
  return (
    <Tag
      data-testid={`social-dock-${s.id}`}
      {...linkProps}
      onClick={isLink ? undefined : onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 + i * 0.07, type: "spring", stiffness: 200, damping: 22 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.95 }}
      className={`glass social-tile group ${ready ? "" : "is-empty"}`}
    >
      <BrandIcon src={s.icon} size={24} />
      <span className="mt-auto flex w-full items-end justify-between gap-2">
        <span className="min-w-0">
          <span className="block text-sm text-white">{s.label}</span>
          <span className="block truncate font-mono text-[11px] text-zinc-400">{ready ? s.handle : "soon"}</span>
        </span>
        {s.action === "copy" ? (
          <Copy size={14} strokeWidth={1.5} className="shrink-0 text-zinc-400 group-hover:text-white" />
        ) : (
          <ArrowUpRight size={15} strokeWidth={1.5} className="shrink-0 text-zinc-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
        )}
      </span>
    </Tag>
  );
};

export const SocialDock = () => (
  <div data-testid="social-dock" className="mt-14">
    <Eyebrow>Find me</Eyebrow>
    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {SOCIALS.map((s, i) => (
        <SocialTile key={s.id} s={s} i={i} />
      ))}
    </div>
  </div>
);
