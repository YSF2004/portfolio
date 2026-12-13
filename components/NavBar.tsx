"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function NavBar() {
  const [active, setActive] = useState<string | null>(null);

  // Highlight the section that is currently in the middle of the screen.
  useEffect(() => {
    const sections = links.map((link) => document.getElementById(link.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((section) => observer.observe(section));
    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
      // The last section is short, so mark it once the page reaches the bottom.
      else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return <nav className="nav shell" aria-label="Main navigation">
    <a className="brand" href="#top" aria-label="Youssef AIT ADDI, home">ya<span className="brand-dot" aria-hidden="true" /></a>
    <div className="nav-pill">
      {links.map((link) => <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined}>{link.label}</a>)}
    </div>
  </nav>;
}
