import Arrow from "./Arrow";


export default function Story() {
  return (
    <section className="story" id="story" aria-label="Our story">
      <div className="story-wrap">
        <div className="story-grid">
          <div className="story-copy" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Our story
            </p>

            <h2>
              Baked from home,
              <br />
              <em>crafted with love.</em>
            </h2>

            <p className="story-lede">
              Kevin&apos;s Bakes &amp; Cakes began in a home kitchen in Muthupilakkadu with a simple belief—that every celebration in Poruvazhy deserves a cake made fresh from scratch, never off a bakery shelf
            </p>

            <div className="story-body">
              <p>
                As an FSSAI-registered home bakery, we bake every cake, pastry, doughnut, and cookie strictly to order. From rich classics to custom birthday and anniversary designs, we use quality ingredients and zero shortcuts—delivering homemade freshness you remember long after the candles are blown out
              </p>
            </div>



            <div className="story-actions">
              <a className="btn btn--solid story-cta" href="#collection">
                Explore the cakes
                <Arrow />
              </a>
            </div>
          </div>

          <div className="story-media" aria-hidden="true">
            <span className="story-glow" />
            <span className="story-ring story-ring--outer" />
            <span className="story-ring story-ring--inner" />
            <div className="story-disc" data-story-disc>
              <img
                src="/assets/strwbary.webp"
                alt=""
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
