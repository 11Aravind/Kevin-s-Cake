import Arrow from "./Arrow";

const highlights = ["Small batch", "Real butter", "Made to order"];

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
              A small kitchen,
              <br />
              <em>a big obsession.</em>
            </h2>

            <p className="story-lede">
              Kevin&apos;s Bakes &amp; Cakes began with one home oven, a
              well-worn whisk and a stubborn belief that a celebration deserves
              better than a supermarket cake.
            </p>

            <div className="story-body">
              <p>
                Today we still bake in small batches — real butter, fresh cream,
                fruit from the morning market — and finish every cake by hand.
                No industrial mixes, no freezer shortcuts. Just the kind of cake
                you remember long after the candles are blown out.
              </p>
            </div>

            <ul className="story-list" aria-label="What we promise">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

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
