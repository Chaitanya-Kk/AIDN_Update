import './chapters.css';

export function TheIdeaSection() {
  return (
    <section id="the-idea" data-section="the-idea" className="aidn-chapter chapter-idea" aria-labelledby="idea-heading">
      <div className="chapter-shell">
        <div className="chapter-intro">
          <div className="chapter-prose">
            <p className="chapter-label">The idea behind AIDN</p>
            <h2 id="idea-heading" className="chapter-title">A new generation<br />of <em>AI builders.</em></h2>
            <p className="chapter-lede">AI has moved from research labs into the hands of developers. In Pune, we’re bringing those developers together.</p>
            <a className="chapter-link" href="#what-we-do">Explore what we do</a>
          </div>
          <figure className="chapter-plate">
            <img src="/art/continuum.webp" width="1160" height="980" alt="A continuous loop of fine silver and blue filaments" loading="lazy" decoding="async" />
            <figcaption><span>From code to cognition</span><span>AIDN / Pune</span></figcaption>
          </figure>
        </div>
        <details className="chapter-story">
          <summary>Read the chapter story<span className="chapter-toggle" aria-hidden="true" /></summary>
          <div className="chapter-story-body">
            <p>Artificial Intelligence has been evolving for decades.</p>
            <p>What began as an idea explored by a small group of researchers gradually became a field of experimentation, then a discipline of engineering, and eventually something developers around the world could build with.</p>
            <p>For years, every new breakthrough seemed to bring AI a little closer — closer to the tools we used, the systems we built, and eventually, to everyday technology. Knowledge travelled, research travelled, and with time, so did the ability to work with it.</p>
            <p>Today, that distance is smaller than it has ever been.</p>
            <p>And as AI moves from something we watched evolve to something we can actively shape, the relationship changes. We are no longer only witnessing what comes next — we are learning, experimenting, and building alongside it.</p>
            <p>A new generation is entering the field. And somewhere within that movement, Artificial Intelligence Developer Network takes shape.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
