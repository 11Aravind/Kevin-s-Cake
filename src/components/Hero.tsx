import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../gsap";
import { cakeById, animationCakes, heroOrder, type Cake, type CakeId } from "../data";
import { useMediaQuery } from "../useMediaQuery";
import CakeArt from "./CakeArt";
import IngredientIcon from "./IngredientIcon";
import Arrow from "./Arrow";

interface Props {
  ready: boolean;
  reducedMotion: boolean;
  onInquire: (cake: Cake) => void;
}

type SlotName = "left" | "center" | "right";

const SLOT: Record<
  SlotName,
  { xPercent: number; scale: number; zIndex: number; veil: number }
> = {
  center: { xPercent: 0, scale: 1, zIndex: 3, veil: 0 },
  left: { xPercent: -74, scale: 0.54, zIndex: 1, veil: 0.5 },
  right: { xPercent: 74, scale: 0.54, zIndex: 1, veil: 0.5 },
};

const COMPACT_SLOT: typeof SLOT = {
  center: { xPercent: 0, scale: 1, zIndex: 3, veil: 0 },
  left: { xPercent: -60, scale: 0.36, zIndex: 1, veil: 0.55 },
  right: { xPercent: 60, scale: 0.36, zIndex: 1, veil: 0.55 },
};

const HERO_STATES: CakeId[] = [...heroOrder, "velvet"];
const HERO_STATES_INDEX = HERO_STATES;

function slotFor(cakeIndex: number, state: number): SlotName {
  const rel = (cakeIndex - state + 3) % 3;
  return rel === 0 ? "center" : rel === 1 ? "right" : "left";
}

export default function Hero({ ready, reducedMotion, onInquire }: Props) {
  const heroRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const compact = useMediaQuery("(max-width: 900px)");

  useEffect(() => {
    if (!heroRef.current) return;
    const root = heroRef.current;
    const slotMap = compact ? COMPACT_SLOT : SLOT;
    const cakeEls = Array.from(root.querySelectorAll<HTMLElement>(".cake"));
    const veilEls = cakeEls.map((el) =>
      el.querySelector<HTMLElement>(".cake-veil"),
    );
    const chipsByCake = cakeEls.map((el) =>
      Array.from(el.querySelectorAll<HTMLElement>(".chip")),
    );
    const flavourEls = Array.from(
      root.querySelectorAll<HTMLElement>(".flavour"),
    );
    const auraEls = Array.from(
      root.querySelectorAll<HTMLElement>(".stage-aura-layer"),
    );

    const place = (state: number) => {
      cakeEls.forEach((el, i) => {
        const slot = slotMap[slotFor(i, state)];
        gsap.set(el, {
          xPercent: slot.xPercent,
          scale: slot.scale,
          zIndex: slot.zIndex,
        });
        if (veilEls[i]) gsap.set(veilEls[i], { opacity: slot.veil });
      });
    };

    place(0);
    gsap.set(flavourEls, { autoAlpha: 0, y: 24 });
    gsap.set(flavourEls[0], { autoAlpha: 1, y: 0 });
    gsap.set(auraEls, { opacity: 0 });
    gsap.set(auraEls[0], { opacity: 1 });
    gsap.set(chipsByCake.flat(), { autoAlpha: 0, scale: 0.55 });
    gsap.set(chipsByCake[0], { autoAlpha: 1, scale: 1 });

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const progressFill = root.querySelector<HTMLElement>(
        ".hero-progress-fill",
      );

      const tl = gsap.timeline({
        scrollTrigger: compact
          ? {
              // Mobile/tablet: pin the inner for 2× viewport height so the
              // 3-step cake swap has enough scroll room to play fully.
              trigger: root,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 2)}`,
              pin: innerRef.current,
              pinSpacing: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            }
          : {
              trigger: root,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 3.2)}`,
              pin: innerRef.current,
              pinSpacing: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
      });

      for (let step = 0; step < 3; step += 1) {
        const at = step;
        const leaving = HERO_STATES_INDEX[step];
        const entering = HERO_STATES_INDEX[step + 1];
        const leavingCakeIndex = animationCakes.findIndex((c) => c.id === leaving);
        const enteringCakeIndex = animationCakes.findIndex((c) => c.id === entering);

        tl.to(
          flavourEls[step],
          { autoAlpha: 0, y: -20, duration: 0.2, ease: "power1.in" },
          at + 0.02,
        );

        tl.to(
          chipsByCake[leavingCakeIndex],
          {
            autoAlpha: 0,
            scale: 0.55,
            duration: 0.2,
            stagger: 0.025,
            ease: "power1.in",
          },
          at + 0.02,
        );

        tl.to(
          auraEls[leavingCakeIndex],
          { opacity: 0, duration: 0.45, ease: "sine.inOut" },
          at + 0.08,
        );

        cakeEls.forEach((el, i) => {
          const slot = slotMap[slotFor(i, step + 1)];
          tl.to(
            el,
            {
              xPercent: slot.xPercent,
              scale: slot.scale,
              zIndex: slot.zIndex,
              duration: 0.7,
              ease: "power3.inOut",
            },
            at + 0.08,
          );
          if (veilEls[i]) {
            tl.to(
              veilEls[i],
              {
                opacity: slot.veil,
                duration: 0.6,
                ease: "power2.inOut",
              },
              at + 0.08,
            );
          }
        });

        tl.to(
          auraEls[enteringCakeIndex],
          { opacity: 1, duration: 0.5, ease: "sine.inOut" },
          at + 0.4,
        );

        tl.fromTo(
          flavourEls[step + 1],
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
            ease: "power2.out",
            immediateRender: false,
          },
          at + 0.5,
        );

        tl.fromTo(
          chipsByCake[enteringCakeIndex],
          { autoAlpha: 0, scale: 0.55 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.38,
            stagger: 0.04,
            ease: "back.out(1.5)",
            immediateRender: false,
          },
          at + 0.52,
        );
      }

      tl.to(
        cakeEls[0],
        { scale: 1.035, duration: 0.26, ease: "sine.out" },
        3,
      );
      tl.to(
        cakeEls[0],
        { scale: 1, duration: 0.37, ease: "sine.inOut" },
        3.28,
      );

      if (progressFill) {
        tl.fromTo(
          progressFill,
          { scaleX: 0 },
          { scaleX: 1, duration: 3.65, ease: "none" },
          0,
        );
      }
    }, root);

    return () => ctx.revert();
  }, [compact, reducedMotion]);

  useLayoutEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.set(".hero-eyebrow, .hero-copy, .hero-flavours, .stage-stamp", {
        autoAlpha: 0,
      });
      gsap.set(".hero-eyebrow", { y: 18 });
      gsap.set(".hero-copy", { y: 22 });
      gsap.set(".hero-flavours", { y: 26 });
      gsap.set(".hero-title .line-inner", { yPercent: 120 });
      gsap.set(".hero-foot > *", { autoAlpha: 0, y: 12 });
      gsap.set(".stage", { autoAlpha: 0, scale: 0.94 });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!ready || reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(".hero-eyebrow", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.05)
        .to(
          ".hero-title .line-inner",
          { yPercent: 0, duration: 1.05, stagger: 0.09, ease: "power4.out" },
          0.12,
        )
        .to(".hero-copy", { autoAlpha: 1, y: 0, duration: 0.8 }, 0.5)
        .to(".hero-flavours", { autoAlpha: 1, y: 0, duration: 0.9 }, 0.62)
        .to(
          ".hero-foot > *",
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 },
          0.82,
        )
        .to(".stage", { autoAlpha: 1, scale: 1, duration: 1.3 }, 0.18)
        .to(".stage-stamp", { autoAlpha: 1, duration: 0.9 }, 0.9);
    }, heroRef);
    return () => ctx.revert();
  }, [ready, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const stage = stageRef.current;
    if (!stage) return;
    const tilt = stage.querySelector<HTMLElement>(".stage-tilt");
    if (!tilt) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rotateY = gsap.quickTo(tilt, "rotationY", {
      duration: 0.9,
      ease: "power3",
    });
    const rotateX = gsap.quickTo(tilt, "rotationX", {
      duration: 0.9,
      ease: "power3",
    });

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      rotateY(nx * 8);
      rotateX(ny * -6);
    };

    const onLeave = () => {
      rotateY(0);
      rotateX(0);
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(tilt);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!heroRef.current) return;
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    const timer = window.setTimeout(refresh, 400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="top" ref={heroRef} aria-label="Maison Velvet">
      <div className="hero-inner" ref={innerRef}>
        <div className="hero-grid">
          <div className="hero-copy-col">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Cake atelier · Hyderabad · Est. 2019
            </p>

            <h1 className="hero-title">
              <span className="line">
                <span className="line-inner">Cakes with</span>
              </span>
              <span className="line">
                <span className="line-inner">
                  a little <em>theatre.</em>
                </span>
              </span>
            </h1>

            <p className="hero-copy">
              Small-batch layer cakes, composed by hand and finished with a
              little drama. Choose your muse — we&apos;ll bring the occasion.
            </p>

            <div className="hero-flavours">
              {HERO_STATES.map((id, index) => {
                const cake = cakeById(id);
                const isFinal = index === 3;
                return (
                  <article
                    className="flavour"
                    data-flavour={index}
                    key={`${id}-${index}`}
                  >
                    {/* <div className="flavour-meta">
                      <span className="flavour-index">
                        {String((index % 3) + 1).padStart(2, "0")}
                      </span>
                      <span className="flavour-tag">
                        {isFinal ? "Signature · since 2019" : cake.tag}
                      </span>
                      <span className="flavour-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                    </div> */}

                    <h2>{cake.name}</h2>
                    <p className="flavour-desc">{cake.description}</p>

                    {/* <div className="notes">
                      {cake.notes.map((note, noteIndex) => (
                        <span key={note}>
                          {note}
                          {noteIndex < cake.notes.length - 1 && (
                            <i aria-hidden="true">·</i>
                          )}
                        </span>
                      ))}
                    </div> */}

                    <div className="flavour-actions">
                
                      <button
                        className="btn btn--ghost"
                        type="button"
                        onClick={() => onInquire(cake)}
                      >
                        Inquire
                        <Arrow />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="stage" ref={stageRef}>
            <div className="stage-glow" aria-hidden="true" />
            <div className="stage-tilt" data-stage-tilt>
              <div className="stage-ring stage-ring--solid" aria-hidden="true" />
              <div
                className="stage-ring stage-ring--dashed"
                aria-hidden="true"
              />

              <svg
                className="stage-stamp"
                viewBox="0 0 200 200"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="stage-stamp-path"
                    d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0"
                  />
                </defs>
                <text>
                  <textPath href="#stage-stamp-path" startOffset="0%">
                    MAISON VELVET · CAKE ATELIER · MADE BY HAND · SINCE 2019 ·
                  </textPath>
                </text>
              </svg>

              {animationCakes.map((cake, index) => (
                <div
                  className="stage-aura-layer"
                  key={`aura-${cake.id}`}
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${cake.palette.glow} 0%, transparent 68%)`,
                    opacity: index === 0 ? 1 : 0,
                  }}
                  aria-hidden="true"
                />
              ))}

              <div className="cake-track">
                {animationCakes.map((cake) => (
                  <div
                    className="cake"
                    data-cake-id={cake.id}
                    data-hero-cake={cake.id}
                    key={cake.id}
                  >
                    <div
                      className="cake-disc"
                      style={{ background: cake.palette.disc }}
                    >
                      <div className="cake-art">
                        <CakeArt variant={cake.id} />
                      </div>
                      <span className="cake-sheen" aria-hidden="true" />
                      <span className="cake-rim" aria-hidden="true" />
                      <span className="cake-veil" aria-hidden="true" />
                    </div>

                    <div className="cake-chips">
                      {cake.ingredients.map((ingredient, chipIndex) => (
                        <div
                          className={`chip chip--${chipIndex}`}
                          key={ingredient.label}
                        >
                          <div className="chip-float">
                            <div
                              className="chip-inner"
                              style={{ background: cake.palette.chip }}
                            >
                              <IngredientIcon
                                name={ingredient.icon}
                                className="chip-icon"
                              />
                              <span>{ingredient.label}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="stage-caption" aria-hidden="true">
              <span>01 — 03</span>
              <span>Hand-finished daily</span>
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <div className="hero-scroll">
            <span className="hero-scroll-line" aria-hidden="true">
              <i />
            </span>
            Scroll to explore
          </div>
          <div className="hero-foot-note">
            Three cakes · Baked to order · Hyderabad
          </div>
          <div className="hero-progress" aria-hidden="true">
            <span className="hero-progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
