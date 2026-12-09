import Arrow from "./Arrow";

interface Props {
  onInquire: () => void;
}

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
          <span className="brand-monogram" aria-hidden="true">
            MV
          </span>
          <p>
            A small-batch cake atelier, making layer cakes with a little more
            drama than strictly necessary.
          </p>
        </div>

        <div>
          <h3>Atelier</h3>
          <p>
            12 Rose Lane
            <br />
            Banjara Hills
            <br />
            Hyderabad 500034
          </p>
        </div>

        <div>
          <h3>Contact</h3>
          <a href="mailto:hello@maisonvelvet.in">hello@maisonvelvet.in</a>
          <a href="tel:+919849000000">+91 98490 00000</a>
          <span>Wed–Sun · 10am–7pm</span>
        </div>

        <div>
          <h3>Follow</h3>
          <a href="#contact">Instagram</a>
          <a href="#contact">Pinterest</a>
          <a href="#contact">Journal</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Maison Velvet</span>
        <span>Baked in Hyderabad, with butter</span>
        <a href="#top">Back to top ↑</a>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        MAISON VELVET
      </div>
    </footer>
  );
}
