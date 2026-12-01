const visuals = [
  {
    image: '/images/legal-office-hero.png',
    eyebrow: 'WORKSPACE',
    title: 'Built for the work behind every case.',
    copy: 'Keep research, drafting, and the details that matter in one considered place.',
    stat: '24/7',
    label: 'case intelligence',
  },
  {
    image: '/images/courthouse.png',
    eyebrow: 'JUDGMENTS',
    title: 'A clearer path through precedent.',
    copy: 'Search decisions with context, citations, and confidence.',
    stat: '9L+',
    label: 'judgments available',
  },
]

export default function LegalVisuals() {
  return (
    <section className="legal-visuals" aria-label="Legal research in practice">
      <div className="legal-visuals__intro" data-reveal>
        <p>Made for modern practice</p>
        <h2>Legal work deserves a more thoughtful <em>environment.</em></h2>
      </div>
      <div className="legal-visuals__grid">
        {visuals.map((visual, index) => (
          <article data-reveal className={`visual-card visual-card--${index + 1}`} key={visual.eyebrow}>
            <img src={visual.image} alt="" />
            <div className="visual-card__shade" />
            <div className="visual-card__content">
              <span>{visual.eyebrow}</span>
              <h3>{visual.title}</h3>
              <p>{visual.copy}</p>
            </div>
            <div className="visual-card__metric"><strong>{visual.stat}</strong><small>{visual.label}</small></div>
          </article>
        ))}
      </div>
    </section>
  )
}
