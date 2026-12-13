import { useEffect, useState } from "react";
import EnquireButton from "./EnquireButton";
import ThemeToggle from "./ThemeToggle";
import type { Theme } from "../useTheme";

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
  onEnquire: () => void;
}

export default function Nav({ theme, onToggleTheme, onEnquire }: Props) {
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
        <a href="#story">Story</a>
        <a href="#collection">Cakes</a>
        <a href="#atelier">About</a>
      </nav>
      <div className="nav-actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <EnquireButton className="nav-cta" onClick={onEnquire} />
      </div>
    </header>
  );
}
