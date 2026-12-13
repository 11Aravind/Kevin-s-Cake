import Arrow from "./Arrow";

interface Props {
  onInquire: () => void;
}

const GOOGLE_MAPS_URL = "https://share.google/tp68KYR1WJFXTHQUb";

export default function Footer({ onInquire }: Props) {
  return (
    <footer className="footer" id="contact">
      <div className="footer-cta" data-reveal>
        <p className="eyebrow">
          <span className="eyebrow-mark" aria-hidden="true" />
          Have an occasion in mind?
        </p>
        <h2>
          Let&apos;s make something
          <br />
          <em>worth cutting into.</em>
        </h2>
        <button className="btn btn--solid btn--lg" type="button" onClick={onInquire}>
          Start an inquiry
          <Arrow />
        </button>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-logo">
            <img src="/logo.png" alt="Kevin's Bakes & Cakes" />
          </span>
          <p>
            Kevin&apos;s Bakes &amp; Cakes — birthday &amp; anniversary cakes,
            pastries, doughnuts and cookies baked fresh at Muthupilakkadu East
            P.O.
          </p>
        </div>

        <div>
          <h3>Location</h3>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Kevin&apos;s Bakes &amp; Cakes
            <br />
            Muthupilakkadu East P.O
          </a>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps ↗
          </a>
        </div>

        <div>
          <h3>Contact</h3>
          <a href="tel:+919061696736">+91 90616 96736</a>
          <a href="tel:+919946972228">+91 99469 72228</a>
          <span>FSSAI Reg. No: 21322142000332</span>
        </div>

        <div>
          <h3>Specialties</h3>
          <span>Birthday &amp; Anniversary Cakes</span>
          <span>Pastries · Doughnuts · Cookies</span>
          <a href="#collection">Browse cakes</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Kevin&apos;s Bakes &amp; Cakes</span>
        <span>Muthupilakkadu East P.O</span>
        <a href="#top">Back to top ↑</a>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        KEVIN&apos;S BAKES
      </div>
    </footer>
  );
}
