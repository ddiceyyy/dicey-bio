import { useRef } from "react";

// Liquid glass surface with a pointer-tracked specular sheen.
export const Glass = ({ as: Tag = "div", className = "", children, ...rest }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag ref={ref} onPointerMove={onMove} className={`glass ${className}`} {...rest}>
      {children}
    </Tag>
  );
};

export const Eyebrow = ({ children, className = "" }) => (
  <span className={`font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400 ${className}`}>{children}</span>
);
