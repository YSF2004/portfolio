import Image from "next/image";
import Link from "next/link";
import type { CaseSection, Project } from "@/data/projects";
import { ArrowIcon } from "@/components/Icons";

function SectionCards({ items }: { items: CaseSection[] }) {
  return <div className="case-cards">
    {items.map((item) => <article className={`case-card${item.placeholder ? " evidence-placeholder" : ""}`} key={item.title}>
      <h3>{item.title}</h3><p>{item.text}</p>
    </article>)}
  </div>;
}

function SystemMap({ project }: { project: Project }) {
  if (project.slug === "mimi") return <figure className="system-map mimi-map" aria-labelledby="mimi-map-caption">
    <div className="system-map-track">
      <div><span>01</span><strong>Today’s pick</strong><p>Decide</p></div><i aria-hidden="true">→</i>
      <div><span>02</span><strong>Grocery list</strong><p>Plan</p></div><i aria-hidden="true">→</i>
      <div><span>03</span><strong>Lock Screen shop</strong><p>Buy</p></div><i aria-hidden="true">→</i>
      <div><span>04</span><strong>Cook mode</strong><p>Cook</p></div>
    </div>
    <figcaption id="mimi-map-caption">One loop from decision to dinner. Each step continues where the person already is: the app, the store aisle, the Lock Screen, the stove.</figcaption>
  </figure>;

  if (project.slug === "kelus") return <figure className="system-map kelus-map" aria-labelledby="kelus-map-caption">
    <div className="system-map-track">
      <div><span>01</span><strong>Notes</strong><p>Capture</p></div><i aria-hidden="true">→</i>
      <div><span>02</span><strong>Recall prompts</strong><p>Translate</p></div><i aria-hidden="true">→</i>
      <div><span>03</span><strong>Focused session</strong><p>Practise</p></div><i aria-hidden="true">→</i>
      <div><span>04</span><strong>Next suggestion</strong><p>Adapt</p></div>
    </div>
    <figcaption id="kelus-map-caption">The product closes the loop by turning each session into a useful next action, rather than leaving notes as static material.</figcaption>
  </figure>;

  return <figure className="system-map moqef-map" aria-labelledby="moqef-map-caption">
    <div className="service-actors">
      <article><span>01</span><strong>Customer</strong><p>Names the problem, shares context, and decides whether the service feels trustworthy enough to book.</p></article>
      <article><span>02</span><strong>Dispatch</strong><p>Frames the request, matches trade and timing, and makes handoffs visible.</p></article>
      <article><span>03</span><strong>Tradesperson</strong><p>Receives usable job context, confirms the visit, and completes the service.</p></article>
    </div>
    <div className="service-spine" aria-hidden="true"><span>Request clarity</span><i>→</i><span>Confirmation</span><i>→</i><span>Service outcome</span></div>
    <figcaption id="moqef-map-caption">Trust is designed through the full handoff: clear request context, visible confirmation, and an understandable service outcome.</figcaption>
  </figure>;
}

function DesignArtifact({ project }: { project: Project }) {
  if (project.slug === "mimi") return <figure className="design-artifact mimi-artifact" aria-labelledby="mimi-artifact-caption">
    <div className="artifact-label"><span>Decision shift</span><p>From a recipe feed to one honest pick</p></div>
    <div className="study-shift">
      <article className="note-state"><span>Before</span><strong>A feed of recipes</strong><p>Hundreds of options, no price, and the decision still left to the person.</p><i>Recipes for you<br />— 214 results<br />— sort by: popular<br />— cost: unknown</i></article>
      <div className="artifact-arrow" aria-hidden="true">→</div>
      <article className="recall-state"><span>After</span><strong>Sesame tofu bowl</strong><p>$2.49 a serving · 24g protein · 30 min</p><button type="button" tabIndex={-1}>Make my list</button><small>Est. prices, Nov 2026 · BLS + Open Prices</small></article>
    </div>
    <figcaption id="mimi-artifact-caption">Today’s pick makes the decision and shows the math: the cost a serving, the protein, and where the price came from.</figcaption>
  </figure>;

  if (project.slug === "kelus") return <figure className="design-artifact kelus-artifact" aria-labelledby="kelus-artifact-caption">
    <div className="artifact-label"><span>Interaction shift</span><p>From passive review to a next action</p></div>
    <div className="study-shift">
      <article className="note-state"><span>Before</span><strong>Course notes</strong><p>Long, static material with no obvious moment to begin.</p><i>Cell structure<br />— membrane<br />— nucleus<br />— mitochondria</i></article>
      <div className="artifact-arrow" aria-hidden="true">→</div>
      <article className="recall-state"><span>After</span><strong>One recall prompt</strong><p>“What controls what enters and leaves a cell?”</p><button type="button" tabIndex={-1}>Reveal answer</button><small>Next: 8-minute recall session</small></article>
    </div>
    <figcaption id="kelus-artifact-caption">A conceptual interaction model: reduce the cognitive load of deciding how to study by making the next recall action explicit.</figcaption>
  </figure>;

  return <figure className="design-artifact moqef-artifact" aria-labelledby="moqef-artifact-caption">
    <div className="artifact-label"><span>Proposed service blueprint</span><p>Make the handoff legible on both sides</p></div>
    <div className="blueprint-grid">
      <div className="blueprint-row blueprint-head"><span>Layer</span><span>1 · Describe</span><span>2 · Match</span><span>3 · Confirm</span><span>4 · Complete</span></div>
      <div className="blueprint-row"><strong>Customer</strong><p>“My kitchen pipe is leaking”</p><p>Sees relevant trade options</p><p>Receives timing and provider details</p><p>Gets a clear outcome</p></div>
      <div className="blueprint-row"><strong>Visible service</strong><p>Problem-led category</p><p>Useful request summary</p><p>Visit confirmation</p><p>Completion record</p></div>
      <div className="blueprint-row blueprint-backstage"><strong>Operations</strong><p>Capture context</p><p>Dispatch trade + availability</p><p>Share job brief</p><p>Close the handoff</p></div>
    </div>
    <figcaption id="moqef-artifact-caption">A proposed blueprint, showing how interface moments and operational handoffs must support each other for a booking to feel trustworthy.</figcaption>
  </figure>;
}

export function CaseStudy({ project }: { project: Project }) {
  const study = project.caseStudy;
  if (!study) return null;

  return <main className="case-shell">
    <nav className="case-nav" aria-label="Case study navigation"><Link href="/#work">← Back to selected work</Link><span>Youssef AIT ADDI</span></nav>
    <header className="case-hero">
      <p className="case-eyebrow">Case study · {project.category}</p>
      {project.slug === "mimi" ? <><h1 className="sr-only">Mimi</h1><Image className="case-wordmark" src="/brands/mimi.svg" alt="" width={4608} height={1366} priority /></> : project.slug === "kelus" ? <><h1 className="sr-only">Kelus</h1><div className="case-project-lockup"><Image src="/brands/kelus.svg" alt="" width={92} height={92} priority /><span aria-hidden="true">kelus</span></div></> : <h1>{project.name}</h1>}
      <p>{project.summary}</p>
      <div className="case-links">
        {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Visit live product <ArrowIcon /><span className="sr-only"> — opens in a new tab</span></a>}
        {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">View code <ArrowIcon /><span className="sr-only"> — opens in a new tab</span></a>}
      </div>
    </header>
    <figure className="case-cover"><Image src={project.image} alt={`${project.name} product interface`} width={project.width} height={project.height} priority /></figure>
    <section className="case-section" aria-labelledby="context-title"><div className="case-section-head"><p>01</p><h2 id="context-title">Context &amp; Problem</h2></div><SectionCards items={study.context} /></section>
    <section className="case-section" aria-labelledby="research-title"><div className="case-section-head"><p>02</p><h2 id="research-title">Research &amp; Insights</h2></div><SectionCards items={study.research} /></section>
    <section className="case-section" aria-labelledby="architecture-title"><div className="case-section-head"><p>03</p><h2 id="architecture-title">System &amp; Service Architecture</h2></div><div className="architecture-content"><SystemMap project={project} /><ol className="architecture-list">{study.architecture.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol></div></section>
    <section className="case-section" aria-labelledby="decisions-title"><div className="case-section-head"><p>04</p><h2 id="decisions-title">Key Design Decisions &amp; Trade-offs</h2></div><div className="decision-content"><DesignArtifact project={project} /><SectionCards items={study.decisions} /></div></section>
    <section className="case-section" aria-labelledby="outcome-title"><div className="case-section-head"><p>05</p><h2 id="outcome-title">Outcome &amp; Next Iteration</h2></div><SectionCards items={study.outcome} /></section>
    <footer className="case-footer"><Link href="/#work">Explore more work <ArrowIcon /></Link></footer>
  </main>;
}
