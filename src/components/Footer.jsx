import { business } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">N</span>
            <span>{business.name}</span>
          </a>
          <p>{business.description}</p>
        </div>

        <div>
          <h3>Visit</h3>
          <p>{business.address}</p>
          <a href={business.mapsUrl} target="_blank" rel="noreferrer">
            Open in Maps
          </a>
        </div>

        <div>
          <h3>Contact</h3>
          <a href={`tel:${business.phone}`}>{business.phone}</a>
          <br />
          <a href={`mailto:${business.email}`}>{business.email}</a>
        </div>

        <div>
          <h3>Follow</h3>
          <a href={business.instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
        <span>Built for launch day.</span>
      </div>
    </footer>
  );
}
