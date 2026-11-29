type PageHeroProps = { eyebrow: string; title: string; description: string; };

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return <header className="page-hero">
    <div className="page-hero-lines" aria-hidden="true"><span /><span /><span /></div>
    <div className="site-container relative">
      <p className="section-kicker">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-hero-description">{description}</p>
    </div>
  </header>;
}
