import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../gsap";
import { cakesList, type CardCake } from "../data";
import { useMediaQuery } from "../useMediaQuery";
import Arrow from "./Arrow";

interface Props {
  reducedMotion: boolean;
  onInquire: (cake: CardCake | "bespoke") => void;
}

const WHATSAPP_NUMBER = "918848310248";
const INITIAL_VISIBLE_CAKES = 8;

function enquireOnWhatsApp(cake: CardCake) {
  const imageUrl = new URL(cake.image, window.location.origin).toString();
  const message = `Hi, I would like to enquire about this cake.\n\nCake: ${cake.name}\nImage: ${imageUrl}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function Collection({ reducedMotion, onInquire }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const cloneRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const compact = useMediaQuery("(max-width: 900px)");
  const [showAll, setShowAll] = useState(false);

  const visibleCakes = showAll
    ? cakesList
    : cakesList.slice(0, INITIAL_VISIBLE_CAKES);
  const remainingCount = Math.max(0, cakesList.length - INITIAL_VISIBLE_CAKES);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const clone = cloneRef.current;
    const heroImage = "/assets/strwbary.webp"; // matches the hero velvet cake visual
    const targetIndex = Math.max(
      0,
      cakesList.findIndex((cake) => cake.image === heroImage),
    );
    const cardOne = cardRefs.current[targetIndex];
    const cardArt = cardOne?.querySelector<HTMLElement>(".card-art");
    const target = cardOne?.querySelector<HTMLElement>(".card-disc");
    const heroCake = document.querySelector<HTMLElement>(
      '[data-hero-cake="velvet"]',
    );
    const source = heroCake?.querySelector<HTMLElement>(".cake-disc");
    const heroInner = document.querySelector<HTMLElement>(".hero-inner");

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.from(".card", {
          y: 56,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cards",
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from(".cards-foot > *", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".cards-foot",
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, section);

    let flight: { kill: () => void } | undefined;

    const reset = () => {
      if (clone) {
        clone.style.display = "none";
        clone.style.left = "";
        clone.style.top = "";
        clone.style.transform = "";
        clone.style.width = "";
        clone.style.height = "";
      }
      if (heroCake) heroCake.style.opacity = "";
      if (cardArt) cardArt.style.opacity = "1";
    };

    if (!reducedMotion && clone && cardArt && target && heroCake && source) {
      cardArt.style.opacity = "0";
      clone.style.display = "none";

      const apply = (progress: number) => {
        const p = gsap.utils.clamp(0, 1, progress);
        const targetRect = target.getBoundingClientRect();

        if (p <= 0.002) {
          heroCake.style.opacity = "";
          cardArt.style.opacity = "0";
          clone.style.display = "none";
          return;
        }

        if (p >= 0.999) {
          heroCake.style.opacity = "0";
          cardArt.style.opacity = "1";
          clone.style.display = "none";
          return;
        }

        if (!targetRect.width) return;

        // Keep the resting position stable after the hero pin ends.
        const liveRect = source.getBoundingClientRect();
        const innerRect = heroInner?.getBoundingClientRect();
        const startRect = {
          left: liveRect.left,
          top: innerRect ? liveRect.top - innerRect.top : liveRect.top,
          width: liveRect.width,
          height: liveRect.height,
        };
        if (!startRect.width) return;

        heroCake.style.opacity = "0";
        cardArt.style.opacity = "0";
        clone.style.display = "block";

        const eased = gsap.parseEase("power2.inOut")(p);
        const fromX = startRect.left + startRect.width / 2;
        const fromY = startRect.top + startRect.height / 2;
        const toX = targetRect.left + targetRect.width / 2;
        const toY = targetRect.top + targetRect.height / 2;

        const centerX = fromX + (toX - fromX) * eased;
        const centerY = fromY + (toY - fromY) * eased;
        const scale = 1 + (targetRect.width / startRect.width - 1) * eased;
        const rotation = Math.sin(Math.PI * p) * 6;
        const size = startRect.width;

        clone.style.width = `${size}px`;
        clone.style.height = `${size}px`;
        clone.style.left = `${centerX}px`;
        clone.style.top = `${centerY}px`;
        clone.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`;
      };

      const st = ScrollTrigger.create({
        trigger: section.querySelector(".cards") ?? section,
        start: "top bottom",
        end: "top 28%",
        invalidateOnRefresh: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      flight = st;
      apply(st.progress);
    } else {
      reset();
    }

    return () => {
      flight?.kill();
      ctx.revert();
      reset();
    };
  }, [compact, reducedMotion]);

  return (
    <section className="collection" id="collection" ref={sectionRef}>
      <div className="cards">
        {visibleCakes.map((cake, index) => (
          <article
            className={`card card--${index + 1}${index >= INITIAL_VISIBLE_CAKES ? " card--extra" : ""}`}
            key={cake.name}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
          >
            <div className="card-disc">
              <div className="card-art">
                <img
                  src={cake.image}
                  alt={cake.name}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
              <span className="cake-sheen" aria-hidden="true" />
              <span className="cake-rim" aria-hidden="true" />
            </div>

            <div className="card-body">
              <div className="card-title-row">
                <h3>{cake.name}</h3>
              </div>
              <p className="card-blurb">{cake.description}</p>
              <button
                className="btn btn--card btn--whatsapp"
                type="button"
                onClick={() => enquireOnWhatsApp(cake)}
                aria-label={`Enquire about ${cake.name} on WhatsApp`}
              >
                <svg
                  className="btn-whatsapp-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    fill="currentColor"
                    d="M20.52 3.48A11.8 11.8 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.38a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.89-9.88 9.89Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
                  />
                </svg>
                <span>WhatsApp enquiry</span>
              </button>

            </div>
          </article>
        ))}
      </div>

      {!showAll && remainingCount > 0 && (
        <div className="collection-more">
          <button
            className="btn btn--ghost collection-more-btn"
            type="button"
            onClick={() => setShowAll(true)}
          >
            See more ({remainingCount} more)
            <Arrow />
          </button>
        </div>
      )}

      {/* <div className="cards-foot">
        <span>Each cake serves 10–14</span>
        <span>48 hours&apos; notice for bespoke orders</span>
        <button
          className="link-btn"
          type="button"
          onClick={() => onInquire("bespoke")}
        >
          Not sure? Start an inquiry
          <Arrow />
        </button>
      </div> */}

      <div className="flight" ref={cloneRef} aria-hidden="true">
        <div className="cake-disc flight-disc">
          <div className="cake-art">
            <img src="/assets/strwbary.webp" alt="" draggable={false} />
          </div>
          <span className="cake-sheen" aria-hidden="true" />
          <span className="cake-rim" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
