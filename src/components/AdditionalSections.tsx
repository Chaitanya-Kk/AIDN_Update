import { AudioLines, BookOpen, Boxes, Cpu, FlaskConical, GitFork, Telescope, UsersRound } from 'lucide-react';

const events = [
  { title: 'Pune AI Summit', cadence: 'Quarterly', description: 'A symposium for machine learning architects, system designers and founders across Maharashtra.', icon: AudioLines },
  { title: 'Agentic Buildathons', cadence: 'Monthly', description: 'Build with other developers in focused sprints on multi-agent systems, fine-tuning and tool integration.', icon: Boxes },
  { title: 'Research Circles', cadence: 'Bi-weekly', description: 'Read recent papers together and dig into open-weight models, reasoning and inference.', icon: BookOpen },
];

export function EventsSection() {
  return (
    <section id="events" data-section="events" className="aidn-chapter chapter-events" aria-labelledby="events-heading">
      <span id="signature-events" className="chapter-alias" />
      <div className="chapter-shell">
        <p className="chapter-label">Signature events</p>
        <div className="chapter-heading-row">
          <h2 id="events-heading" className="chapter-title">Gatherings <em>in Pune.</em></h2>
          <p className="chapter-aside">A regular place to share research, test an idea and meet the people building alongside you.</p>
        </div>
        <div className="chapter-agenda">
          {events.map(({ title, cadence, description, icon: Icon }) => (
            <article key={title}>
              <span className="chapter-icon"><Icon aria-hidden="true" size={22} strokeWidth={1.35} /></span>
              <div className="chapter-event-name"><p className="chapter-meta">{cadence}</p><h3>{title}</h3></div>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const partners = [
  { name: 'Compute labs', contribution: 'GPU clusters and cloud credits', icon: Cpu },
  { name: 'Academia & institutes', contribution: 'Research labs and campus ties', icon: Telescope },
  { name: 'Frontier startups', contribution: 'Experience deploying AI in production', icon: FlaskConical },
  { name: 'Open-source organizations', contribution: 'Frameworks and their maintainers', icon: GitFork },
];

export function PartnersSection() {
  return (
    <section id="partners" data-section="partners" className="aidn-chapter chapter-partners" aria-labelledby="partners-heading">
      <span id="partners-collaborators" className="chapter-alias" />
      <div className="chapter-shell chapter-split">
        <div>
          <p className="chapter-label">Partners &amp; collaborators</p>
          <h2 id="partners-heading" className="chapter-title">Behind<br /><em>the builds.</em></h2>
        </div>
        <ul className="chapter-partner-list">
          {partners.map(({ name, contribution, icon: Icon }) => (
            <li key={name}><Icon size={24} strokeWidth={1.4} aria-hidden="true" /><div><h3>{name}</h3><p>{contribution}</p></div></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CampusConnectSection() {
  return (
    <section id="campus-connect" data-section="campus-connect" className="aidn-chapter chapter-campus" aria-labelledby="campus-heading">
      <div className="chapter-shell chapter-campus-layout">
        <div className="chapter-campus-photo">
          <img src="/events/02-workshops.jpg" width="800" height="900" alt="Developers working together at a computer" decoding="async" loading="lazy" />
        </div>
        <div>
          <p className="chapter-label">Campus Connect</p>
          <h2 id="campus-heading" className="chapter-title">From campus<br /><em>to practice.</em></h2>
          <div className="chapter-campus-item">
            <UsersRound aria-hidden="true" size={23} strokeWidth={1.4} /><div><h3>Student chapters &amp; mentorship</h3><p>Learn alongside staff engineers, open-source maintainers and AI founders through your campus chapter.</p></div>
          </div>
          <div className="chapter-campus-item">
            <FlaskConical aria-hidden="true" size={23} strokeWidth={1.4} /><div><h3>Hands-on sandbox projects</h3><p>Deploy LLM pipelines, design evaluations and build retrieval-augmented generation systems with other students.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GetInvolvedSection() {
  return (
    <section id="get-involved" data-section="get-involved" className="aidn-chapter chapter-join" aria-labelledby="join-heading">
      <div className="chapter-shell">
        <p className="chapter-label">Get involved</p>
        <h2 id="join-heading" className="chapter-title">Build with<br /><em>AIDN Pune.</em></h2>
        <p className="chapter-lede">Whether you train models, design agents or write production code, there’s a place for you in the Pune chapter.</p>
        <div className="chapter-actions">
          <a className="chapter-button" href="https://aidn.network" target="_blank" rel="noopener noreferrer">Apply for membership</a>
          <a className="chapter-link" href="#events">Explore our events</a>
        </div>
        <footer className="chapter-footer"><span>Artificial Intelligence Developer Network</span><a href="#hero-section">Back to top</a></footer>
      </div>
    </section>
  );
}
