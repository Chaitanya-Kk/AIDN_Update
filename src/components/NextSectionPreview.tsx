const principles = [
  ['Foundation', 'Born in Pune, AIDN brings machine learning researchers, backend engineers and agent builders to the same table.'],
  ['Cognition', 'Members explore how reasoning models, multimodal embeddings and agents fit into the systems they build.'],
  ['Ecosystem', 'Workshops, hackathons and technical deep dives give developers a place to take prototypes into production.'],
];

export function NextSectionPreview() {
  return (
    <section id="the-network" data-section="the-network" className="aidn-chapter chapter-paper" aria-labelledby="network-heading">
      <div className="chapter-shell">
        <p className="chapter-label">The network</p>
        <h2 id="network-heading" className="chapter-title">Research meets<br /><em>engineering.</em></h2>
        <div className="chapter-principles">
          {principles.map(([title, text]) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
