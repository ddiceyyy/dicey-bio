import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RotateCw, ArrowUpRight } from "lucide-react";
import { loadRoblox, fmt } from "../../lib/roblox";
import { ROBLOX } from "../../config";
import { Glass, Eyebrow } from "./Glass";
import { BrandIcon } from "./BrandIcon";

const Stat = ({ label, value, testid }) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
    <Eyebrow>{label}</Eyebrow>
    <span data-testid={testid} className="mt-1 block truncate font-mono text-base text-white sm:text-xl">{value}</span>
  </div>
);

const Limited = ({ l, i }) => (
  <motion.li
    data-testid={`roblox-limited-${l.id}`}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.05 * i }}
    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 pr-4"
  >
    <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-white/[0.06]">
      {l.thumb ? <img src={l.thumb} alt={l.name} className="mono-img h-full w-full object-contain" /> : null}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate text-sm text-white">{l.name}</span>
      <span className="block font-mono text-[11px] text-zinc-400">
        RAP {fmt(l.rap)} · Value {fmt(l.value)}
      </span>
    </span>
    {l.qty > 1 && <span className="chip">×{l.qty}</span>}
  </motion.li>
);

const Skeleton = () => <div className="h-[420px] animate-pulse rounded-2xl bg-white/[0.04]" />;

export const RobloxCard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setData(await loadRoblox());
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    refresh();
  }, [refresh]);

  const limiteds = Array.isArray(data?.limiteds) ? data.limiteds : [];
  return (
    <Glass data-testid="roblox-profile-card" className="rounded-3xl p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-3">
          <BrandIcon src={`${process.env.PUBLIC_URL}/assets/roblox.svg`} size={16} />
          <Eyebrow>Roblox · {loading ? "Syncing" : data?.source ?? "Snapshot"}</Eyebrow>
        </span>
        <motion.button
          data-testid="roblox-refresh-button"
          onClick={refresh}
          whileTap={{ scale: 0.9 }}
          className="pill-btn"
          aria-label="Refresh Roblox data"
        >
          <motion.span animate={loading ? { rotate: 360 } : { rotate: 0 }} transition={loading ? { repeat: Infinity, duration: 1, ease: "linear" } : {}}>
            <RotateCw size={13} strokeWidth={1.5} />
          </motion.span>
          <span>{data?.updatedAt ? data.updatedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—"}</span>
        </motion.button>
      </div>
      {!data ? (
        <div className="mt-6"><Skeleton /></div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-[180px_minmax(0,1fr)]">
          <div className="flex flex-col items-center sm:items-start">
            <div className="avatar-stage relative aspect-square w-48 sm:w-full">
              {data.avatar && <img data-testid="roblox-avatar" src={data.avatar} alt={data.username} className="mono-img relative z-10 h-full w-full object-contain" />}
            </div>
            <span className="mt-3 font-display text-3xl italic text-white">{data.displayName}</span>
            <a
              data-testid="roblox-profile-link"
              href={`https://www.roblox.com/users/${ROBLOX.userId}/profile`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-white"
            >
              @{data.username} <ArrowUpRight size={12} />
            </a>
          </div>
          <div className="min-w-0">
            <div className="grid grid-cols-3 gap-2">
              <Stat testid="roblox-rap-stat" label="RAP" value={fmt(data.rap)} />
              <Stat testid="roblox-value-stat" label="Value" value={fmt(data.value)} />
              <Stat testid="roblox-limited-count" label="Items" value={limiteds.reduce((a, l) => a + (l.qty ?? 1), 0)} />
            </div>
            <Eyebrow className="mt-6 block">Limiteds</Eyebrow>
            <ul data-testid="roblox-limiteds-list" className="mt-3 flex flex-col gap-2">
              {limiteds.map((l, i) => (
                <Limited key={l.id} l={l} i={i} />
              ))}
            </ul>
          </div>
        </div>
      )}
    </Glass>
  );
};
