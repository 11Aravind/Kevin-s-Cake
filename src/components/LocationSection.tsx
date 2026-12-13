import Arrow from "./Arrow";

const GOOGLE_MAPS_URL = "https://share.google/tp68KYR1WJFXTHQUb";
const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Kevin%27s+Bakes+%26+Cakes%2C+Muthupilakkadu+East+P.O&output=embed";

const PHONES = [
  { label: "90616 96736", tel: "+919061696736" },
  { label: "99469 72228", tel: "+919946972228" },
];

export default function LocationSection() {
  return (
    <section
      className="location-section"
      id="location"
      aria-label="Location and contact"
    >
      <div className="location-wrap">
        <div className="location-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Visit the bakery · Muthupilakkadu East P.O
            </p>
            <h2>
              Find us &amp;
              <br />
              <em>say hello.</em>
            </h2>
          </div>
          <p className="location-copy">
            Drop by Kevin&apos;s Bakes &amp; Cakes for celebration cakes,
            pastries, doughnuts and cookies baked fresh daily. Call ahead, or
            open the map for turn-by-turn directions.
          </p>
        </div>

        <div className="visit" data-reveal>
          <div className="visit-card">
            <div className="visit-intro">
              <span className="visit-kicker">The bakery</span>
              <p className="visit-name">
                Kevin&apos;s Bakes &amp; Cakes
                <span>Muthupilakkadu East P.O · Kerala 690520</span>
              </p>
            </div>

            <div className="visit-call">
              <span className="visit-kicker">Call or WhatsApp</span>
              <div className="visit-phones">
                {PHONES.map((phone) => (
                  <a
                    className="visit-phone"
                    href={`tel:${phone.tel}`}
                    key={phone.tel}
                    aria-label={`Call or WhatsApp ${phone.label}`}
                  >
                    <span className="visit-phone-num">{phone.label}</span>
                    <span className="visit-phone-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        focusable="false"
                      >
                        <path
                          d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h2.6a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L6.8 9.3a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.8.7a2 2 0 0 1 1.7 2Z"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                ))}
              </div>
              <p className="visit-hint">
                Tap a number to call — WhatsApp on both lines.
              </p>
            </div>

            <a
              className="btn btn--solid visit-cta"
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
              <Arrow />
            </a>

            <div className="visit-licence">
              <img
                src="/fssai.png"
                alt="FSSAI"
                width="76"
                height="39"
                loading="lazy"
                decoding="async"
              />
              <span className="visit-licence-copy">
                <span className="visit-kicker">FSSAI licensed</span>
                <strong>21322142000332</strong>
              </span>
            </div>
          </div>

          <div className="visit-map">
            <iframe
              title="Map showing Kevin's Bakes & Cakes, Muthupilakkadu East P.O"
              src={MAP_EMBED_URL}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="visit-foot">
            <span className="visit-foot-addr">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="10"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              Muthupilakkadu East P.O
            </span>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
