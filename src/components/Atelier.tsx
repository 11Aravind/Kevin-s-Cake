import Arrow from "./Arrow";
import { enquireOnWhatsApp } from "../whatsapp";

const marqueeItems = [
  "Strawberry",
  "Red Velvet",
  "Chocolate",
  "Butterscotch",
  "Black Forest",
  "White Forest",
  "Mango",
  "Vanilla Velvet",
  "Blueberry",
  "Caramel Coffee",
  "Choco Nut",
  "Chocolate Truffle",
  "Milky Nutty",
  "Nutty Bubble",
  "Pistachio",
  "Rainbow",
  "Spanish Delight",
  "Vancho",
  "Vanilla Delight"
]

export default function Atelier() {
  return (
    <section className="atelier" id="atelier">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group}>
              {marqueeItems.map((item) => (
                <span key={item}>
                  {item}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="atelier-wrap">
        <div className="atelier-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              The atelier
            </p>
            <h2>
              Butter, patience,
              <br />
              <em>and a little obsession.</em>
            </h2>
          </div>

          <div className="atelier-logo">
            <img src="/logo.png" alt="Kevin's Bakes & Cakes" />
          </div>
        </div>

        <div className="atelier-grid">
          <p className="atelier-lede" data-reveal>
            We are a two-person atelier with one rule: if it isn&apos;t worth
            cutting into, it isn&apos;t worth making. Every cake is baked the
            morning it&apos;s collected, layered by hand, and finished
            <em> like it&apos;s the only one.</em>
          </p>

          <div className="atelier-body" data-reveal>
            <p>
              No industrial mixes, no freezer shortcuts. Just cultured butter,
              single-origin cocoa, fruit from the morning market and a
              stubbornness about the details nobody will notice — until they
              taste it.
            </p>

            <div className="stats">
              <div className="stat">
                <strong>48h</strong>
                <span>Notice for bespoke orders</span>
              </div>
              <div className="stat">
                <strong>12</strong>
                <span>Maximum cakes per week</span>
              </div>
              <div className="stat">
                <strong>100%</strong>
                <span>Butter, never shortcuts</span>
              </div>
            </div>

            <button
              className="link-btn"
              type="button"
              onClick={() => enquireOnWhatsApp()}
            >
              Commission something
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
