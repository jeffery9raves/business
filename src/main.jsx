import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const services = [
  ['Product engineering', 'Design and build web applications, internal tools, and platforms around the people who use them.', 'Product discovery · React applications · API development'],
  ['Cloud & architecture', 'Build a foundation that can handle more users, more data, and changes in how you operate.', 'System design · Cloud migration · Infrastructure as code'],
  ['Applied AI & training data', 'Build tools that search internal knowledge, then use expert annotations and real tasks to train and evaluate the models behind them.', 'Retrieval systems · Training data · Model evaluation'],
];

const phases = [
  ['Discover', 'We map the problem, interview stakeholders, and agree on what the first release needs to accomplish.'],
  ['Design', 'We prototype the riskiest parts and define the technical boundaries before committing to a build.'],
  ['Deliver', 'We ship in increments, review working software with your team, and test the paths users depend on.'],
  ['Improve', 'We hand over the code and runbooks, then use production feedback to prioritize improvements.'],
];

const projects = [
  {
    name: 'Reply Bench', category: 'AI training · Preference data', art: 'reply',
    text: 'Turn side-by-side answer reviews into training examples for a support assistant.',
    detail: 'A reviewer reads a refund policy and two proposed replies to the same customer. One promises a refund after the return window has closed. The reviewer selects the accurate reply, highlights the unsupported promise, and records the policy clause behind the decision. The resulting example pairs a preference with its rationale.',
    preview: { title: 'Refund request / Answer pair', rows: [['Answer A', 'Promises a refund'], ['Answer B', 'Explains the deadline'], ['Reviewer choice', 'B · Policy § 3']] },
    reference: ['Handshake AI program', 'https://support.joinhandshake.com/hc/en-us/articles/31620022060055-Introduction-to-the-Handshake-AI-program'],
  },
  {
    name: 'Stockroom Trials', category: 'AI evaluation · Agent benchmarks', art: 'stockroom',
    text: 'Test whether a purchasing agent can keep a shop stocked through a supplier delay.',
    detail: 'Each run starts with the same inventory, cash balance, and sales forecast. On day three, a shipment slips. The agent can reorder, switch suppliers, or wait. An evaluator replays its decisions and scores the final ledger for missed orders and spend. Keeping the scenario fixed lets the team compare model versions.',
    preview: { title: 'Scenario 07 / Supplier delay', rows: [['On hand', '18 units'], ['Daily demand', '8 units'], ['Next delivery', 'In 4 days']] },
    reference: ['AfterQuery’s StoreBench', 'https://www.afterquery.com/blog/storebench'],
  },
  {
    name: 'Brief Ledger', category: 'AI evaluation · Expert rubrics', art: 'brief',
    text: 'Score an AI-written project handover against the records a team actually uses.',
    detail: 'A domain expert assembles a kickoff note, a revised schedule, and a decision log. The task asks a model to write the incoming lead a handover. Reviewers grade each requirement separately, including whether the brief uses the revised date, assigns the right owner, and flags the unresolved dependency. A disputed score goes back to the source passage.',
    preview: { title: 'Handover / Scoring sheet', rows: [['Revised date', 'Pass'], ['Decision owner', 'Pass'], ['Open dependency', 'Missing']] },
    reference: ['Mercor’s rubric design work', 'https://work.mercor.com/explore?listingId=list_AAABoh_5IzK-FjrYsTBDUpmc'],
  },
  { name: 'Meridian Freight', category: 'Logistics platform', text: 'A control room for time-sensitive shipments.', detail: 'This concept brings shipment status, exception handling, and handoffs into one operational view. Dispatchers can see which loads need attention and who owns the next action.', art: 'freight' },
  { name: 'Relay Systems', category: 'Developer tooling', text: 'A clearer view of what’s running in production.', detail: 'This concept connects deployments, service health, and incident timelines. A team can trace a change from release to alert and share the same view during an incident.', art: 'relay' },
  {
    name: 'Folio Review', category: 'AI document review', art: 'folio',
    text: 'A renewal desk that links each contract deadline to its source clause.',
    detail: 'A procurement analyst uploads a vendor agreement. The review queue pairs suggested renewal dates with excerpts from the signed document. When an amendment changes the notice period, the analyst resolves the conflict before adding a reminder to the team calendar.',
    preview: { title: 'Renewal review', rows: [['Agreement', 'Facilities · Rev 2'], ['Notice period', '60 days'], ['Source', '§ 8.2 · Page 14']] },
  },
  {
    name: 'Shift Ledger', category: 'Manufacturing operations', art: 'shift',
    text: 'A shift handover log for production lines running around the clock.',
    detail: 'A line lead records a stoppage, links the maintenance ticket, and assigns the follow-up to the incoming shift. The next operator sees the timeline beside the restart checklist and signs off after the first inspection.',
    preview: { title: 'Line 04 / Handover', rows: [['05:42', 'Feed sensor stopped'], ['05:56', 'Sensor replaced'], ['06:10', 'Inspection due']] },
  },
  {
    name: 'Bench Index', category: 'Technical knowledge search', art: 'bench',
    text: 'A search tool that finds the right repair procedure for a specific equipment revision.',
    detail: 'A service engineer enters a fault code and scans the machine label. The search narrows to manuals for that hardware revision and returns a passage with its wiring diagram. The engineer can open the original page before taking the panel apart.',
    preview: { title: 'Fault E17 / Encoder', rows: [['Equipment', 'Drive unit · Rev C'], ['Manual', 'Service guide 4.1'], ['Match', 'Encoder wiring · p. 32']] },
  },
  {
    name: 'Tally Dock', category: 'Inventory reconciliation', art: 'tally',
    text: 'A receiving desk for resolving differences between purchase orders and deliveries.',
    detail: 'A receiving clerk scans a pallet against an open purchase order. Short deliveries stay in an exception queue with the packing slip attached. Purchasing can accept a partial receipt and keep the remaining quantity open for the next truck.',
    preview: { title: 'Receipt / PO 2084', rows: [['Ordered', '48 cartons'], ['Received', '45 cartons'], ['Balance', '3 outstanding']] },
  },
];

const email = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const nav = [['Vision', 'vision'], ['Services', 'services'], ['Approach', 'approach'], ['Work', 'work'], ['Testimonial', 'testimonial']];

function Brand() {
  return <a className="brand" href="#top"><img src="/kernbeam.svg" width="36" height="36" alt="" /><span>Kernbeam</span></a>;
}

function Contact() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  async function onSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const result = await response.json();
      if (response.ok && result.received) {
        form.reset();
        setStatus(result.local ? 'Saved to your local development inbox.' : 'Thank you. Your inquiry has been sent.');
      } else {
        setStatus(result.error || 'Your inquiry could not be sent. Please try again.');
      }
    } catch {
      setStatus('We could not confirm delivery. Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  }
  return <section id="contact" className="contact section">
    <span className="label">CONTACT</span>
    <h2>Let’s talk about<br />your next build.</h2>
    <p>Share what you’re building, where you’re stuck, and what a good outcome looks like.</p>
    <form onSubmit={onSubmit}>
      <div className="fields">
        <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Work email<input name="email" autoComplete="email" type="email" required maxLength={254} /></label>
      </div>
      <label>Project details<textarea name="message" required rows="4" maxLength={2500} /></label>
      <button className="button" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send inquiry'}</button>
      <p role="status">{status}</p>
      {email && <p>Or email <a href={`mailto:${email}`}>{email}</a>.</p>}
    </form>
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
          <a className="nav-cta" onClick={() => setMenu(false)} href="#contact">Contact</a>
        </nav>
      </div>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content wrap">
          <span className="label">SOFTWARE &amp; AI ENGINEERING</span>
          <h1 id="hero-title">Software for<br /><em>real work.</em></h1>
          <p>We build custom software and AI tools for teams managing complex operations, from shipment tracking to searching technical records.</p>
          <div className="actions"><a className="button" href="#contact">Start a project</a><a className="button secondary" href="#work">Explore our work</a></div>
        </div>
      </section>
      <section className="vision section" id="vision" aria-labelledby="vision-title">
        <div className="wrap vision-layout">
          <div className="vision-statement"><span className="label">Our vision</span>
            <h2 id="vision-title">Software worthy of the decisions people make with it.</h2>
            <p>When a shipment slips or two contract clauses disagree, someone has to make a call. We design software that puts the evidence in that person’s hands and carries their reasoning forward to the next shift.</p>
          </div>
          <dl className="vision-principles">
            <div><dt>Decisions with a source</dt><dd>Put the original clause, record, or event beside the AI recommendation so the person reviewing it can check the evidence.</dd></div>
            <div><dt>Room for judgment</dt><dd>Give the operator a way to flag uncertainty, correct an answer, and record why an exception made sense.</dd></div>
            <div><dt>Continuity across teams</dt><dd>Keep the decision, its owner, and the next step together so a colleague can pick up the work.</dd></div>
          </dl>
        </div>
      </section>
      <section className="section wrap" id="services" aria-labelledby="services-title">
        <div className="section-head" id="capabilities"><div><span className="label">Services</span><h2 id="services-title">From idea to<br />infrastructure.</h2></div><p>Bring us in for a new product, a platform that needs to scale, or a delivery process that needs to get simpler.</p></div>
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
        <div className="section-head"><div><span className="label">SELECTED CONCEPTS</span><h2>Engineering in practice.</h2></div><p>Explore how expert feedback becomes AI training data, how teams test model decisions, and how software supports day-to-day operations.</p></div>
        <div className="projects">{projects.map(project => <article key={project.name}>
          <button className="project-button" type="button" onClick={() => setSelected(project)} aria-haspopup="dialog">
            <div className={`art ${project.art}`} aria-hidden="true">
              {project.art === 'relay' && <div className="signal"><i /><i /><i /><i /><i /><i /><i /><i /></div>}
              {project.preview && <div className="project-preview">
                <strong>{project.preview.title}</strong>
                {project.preview.rows.map(([key, value]) => <div className="preview-row" key={key}><span>{key}</span><b>{value}</b></div>)}
              </div>}
            </div>
            <div className="project-copy"><span className="label">{project.category}</span><h3>{project.name}</h3><p>{project.text}</p><span className="project-link">View concept</span></div>
          </button>
        </article>)}</div>
      </section>
      <section className="testimonial section" id="testimonial" aria-labelledby="testimonial-title">
        <div className="wrap reference-layout">
          <div><span className="label">Testimonial</span><h2 id="testimonial-title">Project references</h2>
            <p>Evaluating Kernbeam for a project? Tell us which part of the engagement you’d like a reference to speak to.</p>
            <a className="button" href="#contact">Ask about a reference</a>
          </div>
          <aside className="reference-note" aria-labelledby="reference-question">
            <h3 id="reference-question">A question for the project owner</h3>
            <p>What changed for your team on the first day you had to run the system yourselves?</p>
            <a href="#contact">Share your project experience <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </section>
      <Contact />
    </main>
    <footer className="footer wrap"><Brand /><p>© {new Date().getFullYear()} Kernbeam</p><a href="#top">Back to top</a></footer>
    <dialog ref={dialog} aria-labelledby="case-title" onClose={() => setSelected(null)}>
      {selected && <><form method="dialog"><button className="close" type="submit" autoFocus>Close</button></form><span className="label">{selected.category} · Concept</span><h2 id="case-title">{selected.name}</h2><p>{selected.detail}</p>
        {selected.reference && <p className="project-reference">Industry reference · <a href={selected.reference[1]}>{selected.reference[0]}</a></p>}
      </>}
    </dialog>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
