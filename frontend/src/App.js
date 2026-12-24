import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import "@/App.css";
import { setLenis, scrollToId } from "./lib/scroll";
import { Background } from "./components/bio/Background";
import { Nav } from "./components/bio/Nav";
import { Hero } from "./components/bio/Hero";
import { Marquee } from "./components/bio/Marquee";
import { Submenu } from "./components/bio/Submenu";
import { Interests } from "./components/bio/Interests";
import { Skills } from "./components/bio/Skills";
import { Experience } from "./components/bio/Experience";
import { Biography } from "./components/bio/Biography";
import { Footer } from "./components/bio/Footer";
import { Eyebrow } from "./components/bio/Glass";

const MENUS = [
  { id: "interests", title: "Interests", hint: "Overwatch · Roblox", Body: Interests },
  { id: "skill-sets", title: "Skill Sets", hint: "3D · Python & Luau · Leadership", Body: Skills },
  { id: "past-experience", title: "Past Experience", hint: "Liethal · Anomic RP · Anomic Competitive", Body: Experience },
  { id: "biography", title: "Biography", hint: "Guitar · Fragrances · Games · Cars", Body: Biography },
];

function App() {
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, wheelMultiplier: 1, syncTouch: false, autoResize: true });
    setLenis(lenis);
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  const jump = (id) => {
    setOpenId(id);
    setTimeout(() => scrollToId(id), 120);
  };

  return (
    <div className="relative min-h-screen text-white">
      <Background />
      <Nav onJump={jump} />
      <main>
        <Hero />
        <Marquee />
        <section data-testid="index-section" className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-6 flex items-end justify-between">
            <Eyebrow>Index</Eyebrow>
            <Eyebrow>Tap to open</Eyebrow>
          </div>
          <div className="flex flex-col gap-3">
            {MENUS.map(({ id, title, hint, Body }, i) => (
              <Submenu
                key={id}
                id={id}
                index={i + 1}
                title={title}
                hint={hint}
                open={openId === id}
                onToggle={() => setOpenId((o) => (o === id ? null : id))}
              >
                <Body />
              </Submenu>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <Toaster
        position="bottom-center"
        theme="dark"
        toastOptions={{ className: "glass-toast", style: { background: "rgba(18,19,22,0.72)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", borderRadius: "18px" } }}
      />
    </div>
  );
}

export default App;
