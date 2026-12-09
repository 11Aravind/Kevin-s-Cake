import Arrow from "./Arrow";

interface Props {
  onInquire: () => void;
}

const marqueeItems = [
  "Small batch",
  "Real butter",
  "Made to order",
  "Hand finished",
  "No shortcuts",
];

export default function Atelier({ onInquire }: Props) {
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

          <div className="atelier-seal" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path
                  id="seal-path"
                  d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"
                />
              </defs>
              <text className="seal-text">
                <textPath href="#seal-path" startOffset="0%">
                  MADE BY HAND · MADE TO ORDER · MAISON VELVET · ATELIER ·
                </textPath>
              </text>
            </svg>
            <span className="seal-core">MV</span>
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

            <button className="link-btn" type="button" onClick={onInquire}>
              Commission something
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
