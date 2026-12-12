import Arrow from "./Arrow";

const GOOGLE_MAPS_URL = "https://share.google/tp68KYR1WJFXTHQUb";

const offerings = [
  {
    title: "Birthday & Anniversary Cakes",
    detail: "Custom celebration tiers & classic flavours baked fresh to order.",
  },
  {
    title: "Pastries",
    detail: "Soft sponge slices layered with fresh cream and rich glazes.",
  },
  {
    title: "Doughnuts",
    detail: "Golden, pillowy doughnuts finished with chocolate and sugar glazes.",
  },
  {
    title: "Cookies",
    detail: "Crisp-edged, buttery cookies baked in small batches daily.",
  },
];

export default function LocationSection() {
  return (
    <section className="location-section" id="location" aria-label="Location and offerings">
      <div className="location-wrap">
        <div className="location-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Visit the bakery · Muthupilakkadu East P.O
            </p>
            <h2>
              Find us &amp; what
              <br />
              <em>we bake daily.</em>
            </h2>
          </div>
          <p className="location-copy">
            From celebration cakes to everyday sweet cravings, visit Kevin&apos;s
            Bakes &amp; Cakes at Muthupilakkadu East P.O or tap the map card
            below for directions.
          </p>
        </div>

        <div className="location-grid">
          <div className="location-offerings" data-reveal>
            <div className="offerings-grid">
              {offerings.map((item, index) => (
                <article className="offering-card" key={item.title}>
                  <span className="offering-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>

            <div className="location-meta-bar">
              <div className="location-meta-item">
                <span className="location-meta-label">Call / WhatsApp</span>
                <div className="location-phones">
                  <a href="tel:+919061696736">90616 96736</a>
                  <span aria-hidden="true">·</span>
                  <a href="tel:+919946972228">99469 72228</a>
                </div>
              </div>
              <div className="location-meta-item">
                <span className="location-meta-label">FSSAI Reg. No</span>
                <span className="location-meta-value">21322142000332</span>
              </div>
            </div>
          </div>

          <a
            className="location-map-card"
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Kevin's Bakes & Cakes, Muthupilakkadu East P.O in Google Maps"
            data-reveal
          >
            <div className="location-map-grid" aria-hidden="true" />
            <div className="location-map-glow" aria-hidden="true" />

            <div className="location-map-top">
              <span className="location-map-badge">Google Maps</span>
              <span className="location-map-pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="12"
                    cy="9.5"
                    r="2.4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>
            </div>

            <div className="location-map-body">
              <span className="location-map-eyebrow">Tap to navigate</span>
              <h3>Kevin&apos;s Bakes &amp; Cakes</h3>
              <p>Muthupilakkadu East P.O</p>
            </div>

            <div className="location-map-foot">
              <span>Open in Google Maps</span>
              <Arrow />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
