import Image from "next/image";
import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { ProjectRow } from "@/components/ProjectRow";
import { ContactControls } from "@/components/ContactControls";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { archiveProjects, featuredProjects } from "@/data/projects";

const principles = [
  { title: "One decision, made well", proof: "Mimi opens on one dinner, not a feed. The other 79 meals are a tap away for people who want to browse.", source: "Mimi", href: "/work/mimi" },
  { title: "Show the math", proof: "Every price in Mimi carries its source and date, and sample prices are never presented as real ones.", source: "Mimi", href: "/work/mimi" },
  { title: "Design past the screen", proof: "Digi Moqef maps the customer, dispatch and tradesperson as one service, not just the booking page.", source: "Digi Moqef", href: "/work/digi-moqef" },
  { title: "Prototype in the real material", proof: "Kelus and Digi Moqef are live websites and Mimi is a native SwiftUI app, built as working products rather than slides.", source: "Kelus", href: "/work/kelus" },
];

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <NavBar />
    <main id="main" className="shell">
      <header className="hero" id="top">
        <div className="hero-copy">
        <p className="intro-label">Youssef AIT ADDI <span>Morocco · UI/UX, Product &amp; Service Design</span></p>
        <h1>I design products,<br /><span>then I ship them.</span></h1>
        <p className="intro">From the first question to the code that ships. Most recently: Mimi, a native iPhone app that picks one dinner a day under $5 a serving, and Kelus, a study tool that turns your own notes into recall practice.</p>
        <div className="hero-links"><a href="#work">Selected work <ArrowIcon down /></a><a href="mailto:aitaddiyoussef1@gmail.com">Get in touch <ArrowIcon /></a></div>
        </div>
        <a className="hero-work" href="#work" aria-label="See selected work: Mimi, Kelus and Digi Moqef">
          <Image src="/projects/hero-showcase.webp" alt="" width={1260} height={1160} preload sizes="440px" />
        </a>
      </header>
      <section className="what-i-bring" aria-labelledby="bring-title">
        <div><p className="section-kicker">Principles</p><h2 id="bring-title">How I work</h2><p className="principles-note">Each one is something you can see in the work below.</p></div>
        <ol className="principles">
          {principles.map((item, index) => <li key={item.title}>
            <span className="principle-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <strong>{item.title}</strong>
            <span>{item.proof}</span>
            <Link className="principle-source" href={item.href}>{item.source} <ArrowIcon /></Link>
          </li>)}
        </ol>
      </section>
      <section className="work" id="work" aria-labelledby="work-title">
        <div className="section-head"><h2 id="work-title">Work</h2><span className="muted">UI/UX · Product · Service design</span></div>
        {featuredProjects.map((project, index) => <ProjectRow key={project.slug} project={project} index={index} />)}
      </section>
      <section className="archive" aria-labelledby="archive-title">
        <div className="section-head"><div><p className="section-kicker">Earlier exploration</p><h2 id="archive-title">Archive</h2></div><span className="muted">Visual direction &amp; brand storytelling</span></div>
        {archiveProjects.map((project, index) => <ProjectRow key={project.slug} project={project} index={index + featuredProjects.length} />)}
      </section>
      <section className="about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <div><p>I’m Youssef, born and raised in Morocco, and a designer who builds. I enjoy taking a useful idea from its human context to a clear interface, then following it through to a working prototype.</p><p>My work spans learning tools, service booking, and visual storytelling. I care about legible typography, accessible interactions, and designing the moments between people and systems—not only the screens in front of them.</p><p>I’m most interested in product and service teams where research, design, and implementation stay close together.</p><ul className="skills" aria-label="Focus areas"><li>Product &amp; service thinking</li><li>Interface design</li><li>Functional prototyping</li></ul></div>
      </section>
      <section className="contact" id="contact" aria-labelledby="contact-title"><h2 id="contact-title">Let’s build something.</h2><p>For opportunities, collaborations, or a simple hello.</p><ContactControls /><div className="social-links"><a href="https://github.com/YSF2004" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a><a href="https://www.linkedin.com/in/youssef-ait-addi-2b794b1a2/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a></div></section>
    </main>
    <footer className="shell"><span>Youssef AIT ADDI <span className="muted">· Portfolio 2026</span></span><div className="footer-actions"><div className="footer-socials"><a href="https://github.com/YSF2004" target="_blank" rel="noreferrer" aria-label="GitHub — opens in a new tab"><GitHubIcon /></a><a href="https://www.linkedin.com/in/youssef-ait-addi-2b794b1a2/" target="_blank" rel="noreferrer" aria-label="LinkedIn — opens in a new tab"><LinkedInIcon /></a></div><a href="#top">Back to top <ArrowIcon /></a></div></footer>
  </>;
}
