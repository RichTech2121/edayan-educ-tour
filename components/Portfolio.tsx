"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Award, BookOpen, Camera, ChevronRight, Compass, Menu, X, MapPin, Quote, GraduationCap, CalendarDays } from "lucide-react";
import { certificates, gallery, journals } from "@/data/content";

const navItems = [
  ["Home", "#home"], ["Experiences", "#experiences"], ["Certificates", "#certificates"],
  ["Journal", "#journal"], ["About", "#about"]
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCert, setSelectedCert] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredGallery = useMemo(
    () => activeFilter === "All" ? gallery : gallery.filter(item => item.category === activeFilter),
    [activeFilter]
  );

  const closeMenu = () => setMobileOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">E.</span>
          <span>EDAYAN <small>EDUC-TOUR CEBU</small></span>
        </a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#journal" onClick={closeMenu}>Explore the trip <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A PERSONAL EDUCATIONAL TOUR PORTFOLIO</div>
          <h1>Learning<br />beyond the <em>classroom.</em></h1>
          <p className="hero-lede">A collection of places, people, and lessons gathered throughout my educational journey in Cebu.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#experiences">Explore my journey <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#about">A little about me <ChevronRight size={16} /></a>
          </div>
          <div className="hero-footnote"><span>01 / 05</span><span className="footnote-rule" /><span>CEBU, PHILIPPINES</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <Image
              src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1800&q=90"
              alt="Tropical coastal landscape representing the Cebu educational tour"
              fill priority sizes="(max-width: 800px) 100vw, 55vw"
              className="hero-image"
            />
            <div className="image-label"><span>FIELD NOTES</span><span>CEBU / PH</span></div>
          </div>
          <div className="floating-note"><Compass size={19} /><span>Curiosity is<br />the best guide.</span></div>
          <div className="vertical-caption">AN EXPERIENCE TO REMEMBER — 2026</div>
        </div>
        <a href="#experiences" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip">
        <div className="strip-icon"><GraduationCap size={24} /></div>
        <p><strong>More than a trip.</strong> An opportunity to connect academic knowledge with real-world experiences, discover new perspectives, and create memories worth keeping.</p>
        <span className="strip-number">01 — 05</span>
      </section>

      <section className="section experiences-section" id="experiences">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> THE PHOTO DIARY</div><h2>Moments that<br /><em>made the journey.</em></h2></div>
          <p className="section-aside">A visual record of the places explored, activities experienced, and little moments in between.</p>
        </div>
        <div className="filter-row" aria-label="Filter gallery">
          {["All", "Places", "Activities", "Moments"].map(filter => (
            <button key={filter} onClick={() => setActiveFilter(filter)} className={activeFilter === filter ? "filter active" : "filter"}>{filter}</button>
          ))}
          <span className="result-count">{filteredGallery.length.toString().padStart(2, "0")} PHOTOGRAPHS</span>
        </div>
        <div className="gallery-grid">
          {filteredGallery.map((item, index) => (
            <article className={`gallery-card gallery-card-${index % 3}`} key={item.id}>
              <div className="gallery-image">
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 100vw, 50vw" />
                <span className="gallery-index">0{item.id}</span>
              </div>
              <div className="gallery-meta"><span>{item.category} / {item.location}</span><span>↗</span></div>
              <h3>{item.title}</h3><p>{item.description}</p>
            </article>
          ))}
        </div>
        <p className="edit-note">PLACEHOLDER PHOTOS — Replace these with your own Cebu tour photographs.</p>
      </section>

      <section className="certificate-band" id="certificates">
        <div className="certificate-inner">
          <div className="certificate-copy">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> MILESTONES & RECOGNITION</div>
            <h2>Proof of<br /><em>the journey.</em></h2>
            <p>Every certificate represents a moment of participation, learning, and growth. Keep your tour achievements in one place.</p>
            <div className="certificate-count"><Award size={21} /><span>03</span><small>DOCUMENTS TO DISPLAY</small></div>
          </div>
          <div className="certificate-list">
            {certificates.map((cert, index) => (
              <button className="certificate-item" key={cert.id} onClick={() => setSelectedCert(cert.id)}>
                <span className="cert-number">0{index + 1}</span>
                <span className="cert-icon"><Award size={22} /></span>
                <span className="cert-info"><strong>{cert.title}</strong><small>{cert.issuer} · {cert.date}</small></span>
                <ArrowUpRight size={19} />
              </button>
            ))}
            <p className="cert-hint">Select a certificate to view its details.</p>
          </div>
        </div>
      </section>

      <section className="section journal-section" id="journal">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> THOUGHTS FROM THE ROAD</div><h2>Notes from<br /><em>the experience.</em></h2></div>
          <p className="section-aside">A few reflections, observations, and lessons I want to carry with me long after the trip.</p>
        </div>
        <div className="journal-grid">
          {journals.map((entry, index) => (
            <article className="journal-card" key={entry.day}>
              <div className="journal-top"><span>{entry.day}</span><CalendarDays size={17} /></div>
              <div className="journal-date">{entry.date}</div>
              <h3>{entry.title}</h3>
              <p>{entry.excerpt}</p>
              <div className="journal-bottom"><span>{entry.tag}</span><span className="journal-arrow">↗</span></div>
            </article>
          ))}
        </div>
        <div className="journal-quote"><Quote size={27} /><p>“The more I explore, the more I realize how much there is to learn.”</p><span>— A NOTE TO MY FUTURE SELF</span></div>
      </section>

      <section className="about-section" id="about">
        <div className="about-image">
          <Image src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85" alt="Travel landscape" fill sizes="(max-width: 700px) 100vw, 40vw" />
          <span>CEBU, PHILIPPINES · 2026</span>
        </div>
        <div className="about-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE PERSON BEHIND THE PAGES</div>
          <h2>Hi, I’m<br /><em>Richard Edayan.</em></h2>
          <p className="about-lede">A student, a curious learner, and a traveler documenting the lessons found outside the classroom.</p>
          <p>This portfolio captures my Cebu educational tour through photographs, certificates, and personal journal entries. It is a reminder that learning does not stop at the classroom door — sometimes, the most meaningful lessons happen when we step out and experience the world.</p>
          <div className="about-details"><div><small>PORTFOLIO</small><strong>Edayan Educ-Tour Cebu</strong></div><div><small>LOCATION</small><strong><MapPin size={14} /> Cebu, Philippines</strong></div></div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">E.</span><span>EDAYAN <small>EDUC-TOUR CEBU</small></span></a>
        <p>Made with curiosity, memories, and a little sea breeze.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <div className="footer-bottom"><span>© 2026 EDAYAN EDUC-TOUR CEBU</span><span>LEARNING BEYOND THE CLASSROOM.</span></div>
      </footer>

      {selectedCert !== null && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal" role="dialog" aria-modal="true" aria-labelledby="cert-title" onClick={e => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close" onClick={() => setSelectedCert(null)}><X size={20} /></button>
            <div className="modal-seal"><Award size={34} /></div>
            <div className="eyebrow">CERTIFICATE DETAILS</div>
            <h2 id="cert-title">{certificates.find(c => c.id === selectedCert)?.title}</h2>
            <p>{certificates.find(c => c.id === selectedCert)?.description}</p>
            <div className="modal-placeholder">ADD YOUR CERTIFICATE IMAGE OR PDF<br /><small>See the README for instructions.</small></div>
            <button className="button button-dark" onClick={() => setSelectedCert(null)}>Close preview <X size={15} /></button>
          </div>
        </div>
      )}
    </main>
  );
}
