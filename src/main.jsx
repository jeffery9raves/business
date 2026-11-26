import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const services = [
  ['Product engineering', 'Design and build web applications, internal tools, and platforms around the people who use them.', 'Product discovery · React applications · API development'],
  ['Cloud & architecture', 'Build a foundation that can handle more users, more data, and changes in how you operate.', 'System design · Cloud migration · Infrastructure as code'],
  ['Delivery & reliability', 'Make releases predictable and give your team the tools to diagnose issues in production.', 'CI/CD · Observability · Performance engineering'],
];

const phases = [
  ['Discover', 'We map the problem, interview stakeholders, and agree on what the first release needs to accomplish.'],
  ['Design', 'We prototype the riskiest parts and define the technical boundaries before committing to a build.'],
  ['Deliver', 'We ship in increments, review working software with your team, and test the paths users depend on.'],
  ['Improve', 'We hand over the code and runbooks, then use production feedback to prioritize improvements.'],
];

const projects = [
  { name: 'Meridian Freight', category: 'Logistics platform', text: 'A control room for time-sensitive shipments.', detail: 'This concept brings shipment status, exception handling, and handoffs into one operational view. Dispatchers can see which loads need attention and who owns the next action.', art: 'freight' },
  { name: 'Relay Systems', category: 'Developer tooling', text: 'A clearer view of what’s running in production.', detail: 'This concept connects deployments, service health, and incident timelines. A team can trace a change from release to alert and share the same view during an incident.', art: 'relay' },
];

const email = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const nav = [['Capabilities', 'capabilities'], ['Approach', 'approach'], ['Work', 'work']];

function Brand() {
  return <a className="brand" href="#top"><img src="/mark.svg" width="32" height="32" alt="" /> <span>STRATUM<small>STUDIO</small></span></a>;
}

function Contact() {
  const [prepared, setPrepared] = useState(false);
  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    window.location.href = `mailto:${email}?subject=Project%20inquiry&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }
  return <section id="contact" className="contact section">
    <span className="label">CONTACT</span>
    <h2>Let’s talk about<br />your next build.</h2>
    <p>Share what you’re building, where you’re stuck, and what a good outcome looks like.</p>
    {email ? <form onSubmit={onSubmit}>
      <div className="fields">
        <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Work email<input name="email" autoComplete="email" type="email" required maxLength={254} /></label>
      </div>
      <label>Project details<textarea name="message" required rows="4" maxLength={2500} /></label>
      <button className="button" type="submit">Open email draft</button>
      {prepared && <p role="status">Send the draft from your email app. You can also reach us at <a href={`mailto:${email}`}>{email}</a>.</p>}
    </form> : <p className="contact-status">Project inquiries will open when the studio inbox is connected.</p>}
  </section>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header" id="top">
      <div className="header-inner">
        <Brand />
        <button className="menu" type="button" aria-expanded={menu} aria-controls="site-nav" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
        <nav id="site-nav" className={menu ? 'nav open' : 'nav'} aria-label="Main">
          {nav.map(([label, id]) => <a key={id} onClick={() => setMenu(false)} href={`#${id}`}>{label}</a>)}
          <a className="nav-cta" onClick={() => setMenu(false)} href="#contact">Start a project</a>
        </nav>
      </div>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content wrap">
          <span className="label">SOFTWARE ENGINEERING STUDIO</span>
          <h1 id="hero-title">Build for what’s<br /><em>next.</em></h1>
          <p>We design and engineer software that holds up in production, from the first release to the next stage of growth.</p>
          <div className="actions"><a className="button" href="#contact">Start a project</a><a className="button secondary" href="#work">Explore our work</a></div>
        </div>
      </section>
      <section className="section wrap" id="capabilities">
        <div className="section-head"><div><span className="label">CAPABILITIES</span><h2>From idea to<br />infrastructure.</h2></div><p>Bring us in for a new product, a platform that needs to scale, or a delivery process that needs to get simpler.</p></div>
        <div className="services">{services.map(([title, body, details], i) => <article key={title}>
          <span className={`service-icon icon-${i}`} aria-hidden="true" />
          <h3>{title}</h3><p>{body}</p><p className="tags">{details}</p>
        </article>)}</div>
      </section>
      <section className="approach" id="approach"><div className="section wrap split">
        <div><span className="label">APPROACH</span><h2>How we take a<br />project live.</h2><p>Working software and clear decisions at every stage, from the first conversation to launch.</p></div>
        <div className="phases">{phases.map(([title, body], index) => <details key={title} name="phases" open={index === 0}><summary>{title}</summary><p>{body}</p></details>)}</div>
      </div></section>
      <section className="section wrap" id="work">
        <div className="section-head"><div><span className="label">SELECTED CONCEPTS</span><h2>Engineering in practice.</h2></div><p>Two illustrative projects show how we approach complex workflows and production systems.</p></div>
        <div className="projects">{projects.map(project => <article key={project.name}>
          <button className="project-button" type="button" onClick={() => setSelected(project)} aria-haspopup="dialog">
            <div className={`art ${project.art}`} aria-hidden="true">{project.art === 'relay' && <div className="signal"><i /><i /><i /><i /><i /><i /><i /><i /></div>}</div>
            <div className="project-copy"><span className="label">{project.category}</span><h3>{project.name}</h3><p>{project.text}</p><span className="project-link">View concept</span></div>
          </button>
        </article>)}</div>
      </section>
      <Contact />
    </main>
    <footer className="footer wrap"><Brand /><p>© {new Date().getFullYear()} Stratum Studio</p><a href="#top">Back to top</a></footer>
    <dialog ref={dialog} aria-labelledby="case-title" onClose={() => setSelected(null)}>
      {selected && <><form method="dialog"><button className="close" type="submit" autoFocus>Close</button></form><span className="label">{selected.category} · Concept</span><h2 id="case-title">{selected.name}</h2><p>{selected.detail}</p></>}
    </dialog>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
