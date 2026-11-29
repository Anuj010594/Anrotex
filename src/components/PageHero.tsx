type PageHeroProps = { eyebrow: string; title: string; description: string; };
export default function PageHero({eyebrow,title,description}:PageHeroProps) {
  return <header className="page-hero"><div className="site-container"><p className="section-kicker">{eyebrow}</p><h1 className="heading-1">{title}</h1><p className="page-hero-description body-3">{description}</p></div></header>;
}
