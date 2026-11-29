import { ArrowUpRightIcon } from "@phosphor-icons/react";
const team = [
  { initials:"R", name:"Rohan", role:"Founder · DevOps engineer", description:"Cloud architecture, CI/CD, Kubernetes and reliability.", profile:"" },
  { initials:"AD", name:"Anuj Dhadge", role:"Co-founder · DevOps engineer", description:"Application architecture, AWS cost reviews and infrastructure delivery.", profile:"https://www.linkedin.com/in/anuj-dhadge-929963408/" },
];
export default function Team() {
  return <section id="team" className="team-section"><div className="site-container team-layout">
    <div data-reveal><p className="section-kicker">A small team. Close to the work.</p><h2 className="heading-2">Meet your engineers.</h2><p className="body-3">Work directly with Anrotex’s founders on architecture, implementation and handover.</p></div>
    <div className="team-list">{team.map(member=><article key={member.name} className="team-person" data-reveal><span className="team-initials" aria-hidden="true">{member.initials}</span><div><h3 className="heading-5">{member.name}</h3><p className="caption-2">{member.role}</p><p className="body-6">{member.description}</p>{member.profile&&<a href={member.profile} className="text-link button-sm">Connect on LinkedIn <ArrowUpRightIcon size={16} aria-hidden="true" /></a>}</div></article>)}</div>
  </div></section>;
}
