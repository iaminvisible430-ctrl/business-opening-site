import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Countdown from "./components/Countdown.jsx";
import Reveal from "./components/Reveal.jsx";
import RsvpForm from "./components/RsvpForm.jsx";
import { business, faqs, highlights, schedule } from "./data/site.js";

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />

      <main id="top">
        <section className="hero">
          <div className="hero-bg" />

          <div className="container hero-grid">
            <div className="hero-content">
              <span className="pill">Grand Opening Weekend</span>

              <h1>
                A new café experience is coming to{" "}
                <span>Your City.</span>
              </h1>

              <p className="hero-text">
                Join us for the opening of {business.name}. Discover handcrafted
                coffee, fresh pastries, live music, and a space designed for
                meaningful everyday moments.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#rsvp">
                  Reserve Free Spot
                </a>
                <a className="button button-secondary" href="#schedule">
                  View Schedule
                </a>
              </div>

              <div className="opening-meta">
                <div>
                  <strong>Opening</strong>
                  <span>{business.openingLabel}</span>
                </div>
                <div>
                  <strong>Location</strong>
                  <span>{business.address}</span>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-top">
                <span>Launch Offer</span>
                <strong>{business.offer}</strong>
              </div>

              <Countdown targetISO={business.openingISO} />

              <div className="hero-card-note">
                <span className="status-dot" />
                RSVP is open now
              </div>
            </div>
          </div>
        </section>

        <section className="stats-strip">
          <div className="container stats-grid">
            <div>
              <strong>100+</strong>
              <span>Opening gifts</span>
            </div>
            <div>
              <strong>12</strong>
              <span>Signature drinks</span>
            </div>
            <div>
              <strong>4</strong>
              <span>Live experiences</span>
            </div>
            <div>
              <strong>1</strong>
              <span>Beautiful new space</span>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <Reveal>
              <SectionTitle
                eyebrow="Experience"
                title="More than coffee. A place to connect."
                text="We built Nova Brew House for students, professionals, families, creators, and anyone who loves a warm neighborhood spot."
              />
            </Reveal>

            <div className="cards-grid">
              {highlights.map((item, index) => (
                <Reveal key={item.title}>
                  <article className="feature-card">
                    <span className="card-number">0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="schedule">
          <div className="container split-layout">
            <Reveal>
              <SectionTitle
                eyebrow="Opening Day"
                title="A full day of launch celebrations."
                text="Come early for the best seats, tasting counters, and opening gifts."
              />

              <div className="info-box">
                <strong>Venue</strong>
                <p>{business.address}</p>
                <a href={business.mapsUrl} target="_blank" rel="noreferrer">
                  Get directions →
                </a>
              </div>
            </Reveal>

            <div className="timeline">
              {schedule.map((item) => (
                <Reveal key={item.time}>
                  <article className="timeline-item">
                    <span>{item.time}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section menu-preview">
          <div className="container">
            <Reveal>
              <SectionTitle
                eyebrow="Menu Preview"
                title="A taste of what we are serving."
                text="Our opening menu combines classics with signature house specials."
              />
            </Reveal>

            <div className="menu-grid">
              <Reveal>
                <div className="menu-card">
                  <h3>Nova Latte</h3>
                  <p>Espresso, milk, vanilla cream, and house caramel.</p>
                  <span>₹180</span>
                </div>
              </Reveal>

              <Reveal>
                <div className="menu-card">
                  <h3>Cold Brew Tonic</h3>
                  <p>Slow-steeped cold brew with citrus tonic sparkle.</p>
                  <span>₹220</span>
                </div>
              </Reveal>

              <Reveal>
                <div className="menu-card">
                  <h3>Butter Croissant</h3>
                  <p>Flaky, golden, and baked fresh every morning.</p>
                  <span>₹140</span>
                </div>
              </Reveal>

              <Reveal>
                <div className="menu-card">
                  <h3>Paneer Melt</h3>
                  <p>Toasted sourdough, spiced paneer, herbs, and cheese.</p>
                  <span>₹240</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section rsvp-section" id="rsvp">
          <div className="container rsvp-grid">
            <Reveal>
              <div className="rsvp-copy">
                <span className="eyebrow">Free RSVP</span>
                <h2>Reserve your opening-day spot.</h2>
                <p>
                  Tell us how many guests are coming. We will use RSVPs to plan
                  seating, tasting counters, and launch gifts.
                </p>

                <ul className="check-list">
                  <li>Priority entry for registered guests</li>
                  <li>Opening-day tasting access</li>
                  <li>Launch gift while supplies last</li>
                  <li>Email reminder before the event</li>
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div className="form-card">
                <RsvpForm />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section section-muted" id="faq">
          <div className="container">
            <Reveal>
              <SectionTitle
                eyebrow="FAQ"
                title="Questions before you visit?"
                text="Here are the most common things guests ask before opening day."
              />
            </Reveal>

            <div className="faq-grid">
              {faqs.map((item) => (
                <Reveal key={item.question}>
                  <article className="faq-card">
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
