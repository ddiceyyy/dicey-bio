import { MARQUEE } from "../../config";

const Row = ({ hidden }) => (
  <div className="marquee-row" aria-hidden={hidden}>
    {MARQUEE.map((m) => (
      <span key={m} className="flex items-center gap-10 pr-10">
        <span className="font-display text-5xl italic text-white/90 sm:text-7xl">{m}</span>
        <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.9)]" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <div data-testid="editorial-marquee-ribbon" className="marquee my-10 border-y border-white/10 py-6 sm:my-16">
    <div className="marquee-track">
      <Row />
      <Row hidden />
    </div>
  </div>
);
