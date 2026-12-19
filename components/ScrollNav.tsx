
"use client";

import { useEffect, useState } from "react";

export default function ScrollNav() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const difference = currentScrollY - lastScrollY;

        if (currentScrollY < 80) {
          setVisible(true);
        } else if (difference > 5) {
          setVisible(false);
        } else if (difference < -5) {
          setVisible(true);
        }

        lastScrollY = currentScrollY;
        ticking = false;
      });

      ticking = true;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`floating-nav ${visible ? "nav-visible" : "nav-hidden"}`}>
      <a className="floating-brand" href="#home">
        <span className="floating-brand-icon">E.</span>
        <span className="floating-brand-text">
          <strong>EDAYAN</strong>
          <small>EDUC-TOUR / CEBU</small>
        </span>
      </a>

      <nav className="floating-links">
        <a href="#home">Home</a>
        <a href="#experiences">Experiences</a>
        <a href="#journey">Journey</a>
        <a href="#achievement">Achievement</a>
      </nav>

      <a href="#contact" className="floating-contact">
        Let's Connect <span>↗</span>
      </a>
    </header>
  );
}
