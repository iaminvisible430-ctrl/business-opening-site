import { useState } from "react";
import { business } from "../data/site.js";

export default function Header() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark">N</span>
          <span>{business.name}</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="#schedule" onClick={closeMenu}>
            Schedule
          </a>
          <a href="#faq" onClick={closeMenu}>
            FAQ
          </a>
          <a className="nav-cta" href="#rsvp" onClick={closeMenu}>
            Reserve Spot
          </a>
        </nav>
      </div>
    </header>
  );
}
