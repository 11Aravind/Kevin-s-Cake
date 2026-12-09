import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../gsap";
import { cakes, type Cake } from "../data";
import { useMediaQuery } from "../useMediaQuery";
import CakeArt from "./CakeArt";
import Arrow from "./Arrow";

interface Props {
  reducedMotion: boolean;
  onInquire: (cake: Cake) => void;
}

export default function Collection({ reducedMotion, onInquire }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const cloneRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const compact = useMediaQuery("(max-width: 900px)");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const clone = cloneRef.current;
    const cardOne = cardRefs.current[0];
    const cardArt = cardOne?.querySelector<HTMLElement>(".card-art");
    const target = cardOne?.querySelector<HTMLElement>(".card-disc");
    const heroCake = document.querySelector<HTMLElement>(
      '[data-hero-cake="velvet"]',
    );
    const source = heroCake?.querySelector<HTMLElement>(".cake-disc");
    const heroInner = document.querySelector<HTMLElement>(".hero-inner");

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.from(".collection-head > *", {
          y: 46,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 74%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from(".card--2, .card--3", {
          y: 74,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cards",
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from(".cards-foot > *", {
          y: 24,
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

    let flight: ScrollTrigger | undefined;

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

    if (
      !reducedMotion &&
      !compact &&
      clone &&
      cardArt &&
      target &&
      heroCake &&
      source
    ) {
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

        // The hero cake keeps its pinned viewport position once the pin ends
        // only in the document; derive that resting rect so the handoff stays
        // correct even if a fast scroll skips the first frames of the flight.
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

      flight = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: () => `+=${Math.round(window.innerHeight * 1.05)}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });

      apply(flight.progress);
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
      <div className="collection-head">
        <p className="eyebrow">
          <span className="eyebrow-mark" aria-hidden="true" />
          The collection · 03
        </p>
        <h2>
          Three cakes,
          <br />
          <em>three moods.</em>
        </h2>
        <p className="collection-copy">
          Each one baked to order, layered by hand and finished the morning it
          leaves the atelier. Choose a cake — or tell us the occasion and
          we&apos;ll take it from there.
        </p>
        <div className="collection-rule">
          <span>Composed in small batches</span>
          <span aria-hidden="true">(03)</span>
        </div>
      </div>

      <div className="cards">
        {cakes.map((cake, index) => (
          <article
            className={`card card--${index + 1}`}
            key={cake.id}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
          >
            <div className="card-top">
              <span className="card-num">{String(index + 1).padStart(2, "0")}</span>
              <span className="card-tag">{cake.cardTag}</span>
            </div>

            <div className="card-disc" style={{ background: cake.palette.disc }}>
              <span
                className="card-glow"
                style={{ background: cake.palette.glow }}
                aria-hidden="true"
              />
              <div className="card-art">
                <CakeArt variant={cake.id} />
              </div>
              <span className="cake-sheen" aria-hidden="true" />
              <span className="cake-rim" aria-hidden="true" />
            </div>

            <div className="card-body">
              <div className="card-title-row">
                <h3>{cake.name}</h3>
                <span className="card-price">{cake.price}</span>
              </div>
              <p className="card-blurb">{cake.blurb}</p>
              <div className="card-meta">
                <span>{cake.serves}</span>
                <span>{cake.notes.join(" · ")}</span>
              </div>
              <button
                className="btn btn--card"
                type="button"
                onClick={() => onInquire(cake)}
              >
                Inquire about this cake
                <Arrow />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="cards-foot">
        <span>Each cake serves 10–14</span>
        <span>48 hours&apos; notice for bespoke orders</span>
        <button
          className="link-btn"
          type="button"
          onClick={() => onInquire(cakes[0])}
        >
          Not sure? Start an inquiry
          <Arrow />
        </button>
      </div>

      <div className="flight" ref={cloneRef} aria-hidden="true">
        <div
          className="cake-disc flight-disc"
          style={{ background: cakes[0].palette.disc }}
        >
          <div className="cake-art">
            <CakeArt variant="velvet" />
          </div>
          <span className="cake-sheen" aria-hidden="true" />
          <span className="cake-rim" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
