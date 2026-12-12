import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "./gsap";
import { animationCakes, type Cake } from "./data";
import { useTheme } from "./useTheme";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Collection from "./components/Collection";
import Atelier from "./components/Atelier";
import Footer from "./components/Footer";
import InquiryModal from "./components/InquiryModal";

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const [ready, setReady] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryCake, setInquiryCake] = useState<Cake | "bespoke" | null>(
    null,
  );
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      window.requestAnimationFrame(() => setReady(true));
    };
    const timer = window.setTimeout(start, 500);
    document.fonts?.ready.then(start).catch(() => undefined);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .forEach((element) => {
          gsap.from(element, {
            y: 42,
            opacity: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });
        });
    }, revealRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [reducedMotion]);

  const openInquiry = useCallback((cake?: Cake | "bespoke") => {
    setInquiryCake(cake ?? animationCakes[0]);
    setInquiryOpen(true);
  }, []);

  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  return (
    <div className="page" ref={revealRef}>
      <a className="skip-link" href="#collection">
        Skip to the collection
      </a>

      <Nav
        theme={theme}
        onToggleTheme={toggleTheme}
        onOrder={() => openInquiry(animationCakes[0])}
      />

      <main>
        <Hero
          ready={ready}
          reducedMotion={reducedMotion}
          onInquire={openInquiry}
        />

        <Collection reducedMotion={reducedMotion} onInquire={openInquiry} />

        <Atelier onInquire={() => openInquiry(animationCakes[0])} />

        <Footer onInquire={() => openInquiry(animationCakes[0])} />
      </main>

      <InquiryModal
        open={inquiryOpen}
        cake={inquiryCake}
        onClose={closeInquiry}
      />

      <div className="grain" aria-hidden="true" />
    </div>
  );
}
