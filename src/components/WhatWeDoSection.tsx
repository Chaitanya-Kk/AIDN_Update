import { useState, useEffect, useRef } from 'react';

export interface ActivityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
  placardCode: string;
  location: string;
}

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'dev-days',
    number: '01',
    title: 'Dev Days',
    description: 'Developers meet for talks, live demos and conversations about what they’re building.',
    image: '/events/01-dev-days.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85',
    placardCode: 'ACT.01 // MEETUPS & DEMOS',
    location: 'PUNE, IN',
  },
  {
    id: 'workshops',
    number: '02',
    title: 'Workshops',
    description: 'Work through AI, machine learning, LLMs and agents together in hands-on sessions.',
    image: '/events/02-workshops.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85',
    placardCode: 'ACT.02 // CODE LABS & AGENTS',
    location: 'PUNE, IN',
  },
  {
    id: 'hackathons',
    number: '03',
    title: 'Hackathons',
    description: 'Form a team, prototype an idea and tackle a real-world problem in a shared sprint.',
    image: '/events/03-hackathons.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85',
    placardCode: 'ACT.03 // SPRINT BUILDS',
    location: 'PUNE, IN',
  },
  {
    id: 'knowledge-sharing',
    number: '04',
    title: 'Knowledge sharing',
    description: 'Exchange technical experience through keynotes, community discussions and deep dives.',
    image: '/events/04-knowledge-sharing.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=85',
    placardCode: 'ACT.04 // KEYNOTES & DIALOGUE',
    location: 'PUNE, IN',
  },
];

const imageDescriptions = [
  'An audience gathered for a technical talk',
  'Two developers reviewing code at a workstation',
  'Teams working together across a shared workspace',
  'A microphone in front of a gathering',
];
const scrollLayout = '(min-width: 960px) and (min-height: 680px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export function WhatWeDoSection() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Use the chapter's own scroll distance. The page keeps its native wheel,
  // touch and keyboard behavior, including when entering or leaving the chapter.
  useEffect(() => {
    const el = section.current!;
    const frame = stage.current!;
    const media = window.matchMedia(scrollLayout);
    let watching = false;
    let visible = false;

    function update() {
      const range = el.offsetHeight - frame.offsetHeight;
      if (range <= 0) return;
      const travel = Math.max(0, Math.min(-el.getBoundingClientRect().top, range));
      frame.style.transform = `translateY(${travel}px)`;
      setActive(Math.round(travel / range * (ACTIVITIES.length - 1)));
    }

    function sync() {
      const next = visible && media.matches;
      if (next !== watching) {
        watching = next;
        if (next) window.addEventListener('scroll', update, { passive: true });
        else window.removeEventListener('scroll', update);
      }
      if (!media.matches) frame.style.removeProperty('transform');
      if (watching) update();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { rootMargin: '160px 0px' });
    observer.observe(el);
    media.addEventListener('change', sync);
    window.addEventListener('resize', sync);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
      window.removeEventListener('scroll', update);
    };
  }, []);

  function selectActivity(index: number) {
    if (section.current && stage.current && window.matchMedia(scrollLayout).matches) {
      const rect = section.current.getBoundingClientRect();
      const offset = index / (ACTIVITIES.length - 1) * (section.current.offsetHeight - stage.current.offsetHeight);
      window.scrollTo({ top: rect.top + window.scrollY + offset, behavior: 'instant' });
    }
    setActive(index);
  }

  return (
    <section ref={section} id="what-we-do" data-section="what-we-do" className="aidn-chapter chapter-film" aria-labelledby="activity-heading">
      <div ref={stage} className="chapter-film-stage">
        <div className="chapter-shell">
          <p className="chapter-label">What we do</p>
          <h2 id="activity-heading" className="chapter-title">Inside <em>the chapter.</em></h2>
          <div className="chapter-gallery">
            <div className="chapter-prints" aria-live="off">
              {ACTIVITIES.map((activity, index) => (
                <figure className="chapter-print" key={activity.id} data-depth={(index - active + ACTIVITIES.length) % ACTIVITIES.length} aria-hidden={index !== active}>
                  <img src={activity.image} alt={imageDescriptions[index]} width="1080" height="700" loading="lazy" decoding="async"
                    onError={event => { if (event.currentTarget.src !== activity.fallbackImage) event.currentTarget.src = activity.fallbackImage; }} />
                  <figcaption><span>{activity.title}</span><span>{activity.number} / 04</span></figcaption>
                </figure>
              ))}
            </div>
            <div className="chapter-programs" aria-label="Chapter activities">
              {ACTIVITIES.map((activity, index) => (
                <div className="chapter-program" key={activity.id} data-active={index === active}>
                  <h3><button type="button" aria-expanded={index === active} aria-disabled={index === active} aria-controls={activity.id + '-copy'} onClick={() => selectActivity(index)}>
                    {activity.title}<span className="chapter-toggle" aria-hidden="true" />
                  </button></h3>
                  <p id={activity.id + '-copy'} hidden={index !== active}>{activity.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
