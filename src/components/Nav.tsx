import { useEffect, useState } from "react";
import Arrow from "./Arrow";

interface Props {
  onOrder: () => void;
}

export default function Nav({ onOrder }: Props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#top">
        {/* <span className="brand-monogram" aria-hidden="true">
          KB
        </span>
        <span className="brand-word">
           Kevin's bakes and cakes
        </span> */}
      <div className="logo-container">
  <img src="/logo.png" alt="Kevin's Bakes and Cakes" />
</div>
      </a>

      <nav className="nav-links" aria-label="Primary">
        <a href="#collection">Collection</a>
        <a href="#atelier">Atelier</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="nav-actions">
        <span className="nav-note">Baked to order</span>
        <button className="btn btn--solid nav-cta" type="button" onClick={onOrder}>
          Order a cake
          <Arrow />
        </button>
      </div>
    </header>
  );
}
