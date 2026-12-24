import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PROFILE } from "../../config";
import { Glass, Eyebrow } from "./Glass";
import { Logo } from "./Logo";
import { SocialDock } from "./SocialDock";

const ease = [0.16, 1, 0.3, 1];

const Line = ({ children, delay, className = "", pad = "pb-[0.08em]" }) => (
  <span className={`block overflow-hidden ${pad}`}>
    <motion.span
      className={`block ${className}`}
      initial={{ y: "110%", rotate: 3 }}
      animate={{ y: "0%", rotate: 0 }}
      transition={{ duration: 1.3, delay, ease }}
    >
      {children}
    </motion.span>
  </span>
);

const TiltMark = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [18, -18]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-22, 22]), { stiffness: 140, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <motion.div
      data-testid="hero-tilt-mark"
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.6, delay: 0.6, ease }}
      className="relative hidden aspect-square w-[280px] justify-self-end [perspective:900px] lg:block xl:w-[300px]"
    >
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="glass tilt-card absolute inset-0 grid place-items-center rounded-[2.5rem]">
        <div className="[transform:translateZ(60px)]">
          <Logo size={120} className="logo-glow text-white" />
        </div>
        <span className="absolute bottom-6 left-7 font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-400 [transform:translateZ(30px)]">
          roll / 01
        </span>
      </motion.div>
    </motion.div>
  );
};

const Fact = ({ label, value, testid }) => (
  <Glass data-testid={testid} className="flex min-w-0 flex-col gap-2 rounded-3xl px-4 py-4 sm:px-5">
    <Eyebrow className="truncate !tracking-[0.18em] sm:!tracking-[0.28em]">{label}</Eyebrow>
    <span className="truncate font-display text-[1.7rem] leading-none text-white sm:text-4xl">{value}</span>
  </Glass>
);

export const Hero = () => (
  <section id="top" data-testid="hero-section" className="relative mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pt-44">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}>
      <Eyebrow>Biography — Vol. 01</Eyebrow>
    </motion.div>
    <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
      <h1 data-testid="hero-title" className="font-display leading-[0.82] tracking-[-0.03em] text-white">
        <Line delay={0.25} pad="-mb-[0.2em] pb-[0.26em] pr-[0.12em] -mr-[0.12em]" className="hero-glow text-[26vw] italic sm:text-[22vw] md:text-[15rem] lg:text-[17rem]">
          {PROFILE.name}
        </Line>
      </h1>
      <TiltMark />
    </div>
    <div className="mt-6 max-w-xl text-base text-zinc-300 sm:text-lg">
      <Line delay={0.55}>Modeler, engineer and project lead.</Line>
    </div>
    <motion.div
      data-testid="hero-age-pronouns"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.85, duration: 1, ease }}
      className="mt-10 grid max-w-xl grid-cols-3 gap-3"
    >
      <Fact testid="fact-age" label="Age" value={PROFILE.age} />
      <Fact testid="fact-gender" label="Gender" value={PROFILE.gender} />
      <Fact testid="fact-pronouns" label="Pronouns" value={PROFILE.pronouns} />
    </motion.div>
    <SocialDock />
  </section>
);
