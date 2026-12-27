import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import SEO from "./SEO";
import Navbar from "./Navbar";
import Footer from "./Footer";
import TrackedLink from "./TrackedLink";
import { breadcrumbSchema, serviceSchema, SITE_URL } from "@/lib/seo";
import "./cloud-consulting.css";

type CloudPage = {
  cloud: "azure" | "gcp";
  name: string;
  path: string;
  description: string;
  introduction: string;
  services: [string, string, string?, string?][];
  review: {
    question: string;
    answer: string;
    scope: string;
    comparison: [string, number][];
    assumptions: string;
    decision: string;
    calculator: string;
    link: string;
  };
  example: string;
  source: string;
  sourceLabel: string;
  question: string;
  prompt: string;
};

function ReleaseExample({ cloud }: Pick<CloudPage, "cloud">) {
  const [failed, setFailed] = useState(true);
  const azure = cloud === "azure";
  const result = azure
    ? failed ? "Staging returned 503. The pipeline stops before the swap." : "Staging returned 200. The team can approve the swap."
    : failed ? "3 errors in 100 requests. Return all traffic to the previous revision." : "0 errors in 100 requests. Keep the split while you check response times.";
  return <figure className="cloud-console">
    <figcaption>{azure ? "Azure App Service" : "Cloud Run"} <span>Release example</span></figcaption>
    <div className="cloud-routes">
      <div className="cloud-source">{azure ? "Pipeline" : "Requests"}</div>
      <svg aria-hidden="true" viewBox="0 0 160 200" preserveAspectRatio="none">
        <path d="M0 100 H45 Q70 100 70 75 V75 Q70 50 95 50 H160 M45 100 Q70 100 70 125 Q70 150 95 150 H160" />
        <path className="cloud-signal" d="M0 100 H45 Q70 100 70 75 Q70 50 95 50 H160" />
        {(!failed || azure) && <path className="cloud-signal" d="M0 100 H45 Q70 100 70 125 Q70 150 95 150 H160" />}
      </svg>
      <div className="cloud-targets">
        <div>{azure ? "Production" : "Previous revision"}<strong>{azure ? "Live" : failed ? "100%" : "95%"}</strong></div>
        <div>{azure ? "Staging" : "New revision"}<strong>{azure ? failed ? "503" : "200" : failed ? "0%" : "5%"}</strong></div>
      </div>
    </div>
    <div className="cloud-test" role="group" aria-label="Example release checks">
      {[true, false].map(value => <button type="button" key={String(value)} aria-pressed={failed === value} onClick={() => setFailed(value)}>{value ? "Failed check" : "Passed check"}</button>)}
    </div>
    <p role="status">{result}</p>
  </figure>;
}

export default function CloudConsulting(props: CloudPage) {
  const { cloud, path, name, description, services, review } = props;
  const label = cloud === "azure" ? "Azure" : name;
  const title = cloud === "azure" ? "Azure Consulting & Cost Optimization" : "Google Cloud Consulting & Cloud Run Cost Reviews";
  const destination = "/contact?cloud=" + cloud;
  const ask = (position: string) => <TrackedLink to={destination} eventSource={cloud + "-" + position} className="studio-button">Discuss your {label} project<span><ArrowUpRightIcon size={19} aria-hidden="true" /></span></TrackedLink>;
  return <>
    <SEO title={title + " | Anrotex"} path={path} description={description} image={SITE_URL + "/images/og/" + cloud + "-consulting.png"} imageAlt={title + " for product teams and agencies"} structuredData={[
      breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name, path }]),
      serviceSchema({ name: title, description, serviceType: title, path }),
    ]} />
    <Navbar />
    <main id="main-content" tabIndex={-1} className="cloud-consulting site-container">
      <nav aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/services">Services</Link> / {name}</nav>
      <div className="cloud-intro">
        <div>
          <h1>{label} consulting for product teams and agencies</h1>
          <p>{props.introduction}</p>
          <div className="cloud-actions">{ask("opening")}<a href="#cost-review">{cloud === "azure" ? "Investigate an Azure bill" : "Compare Cloud Run costs"}</a></div>
        </div>
        <ReleaseExample cloud={cloud} />
      </div>
      <section id="cost-review" aria-labelledby="cost-question" className="cloud-scope scroll-mt-28">
        <div>
          <h2 id="cost-question">{review.question}</h2>
          <p>{review.answer}</p>
          <p>{review.scope}</p>
          <TrackedLink to={destination + "&focus=cost-review"} eventSource={cloud + "-cost-review"}>Discuss your {label} cost review</TrackedLink>
        </div>
        <div>
          <h3>One {cloud === "azure" ? "Azure VM" : "Cloud Run service"} over 30 days</h3>
          <dl className="cloud-estimate">
            {review.comparison.map(([option, cost]) => <div key={option}><dt>{option}</dt><dd>{"US$" + cost.toFixed(2)}</dd></div>)}
          </dl>
          <p className="cloud-assumptions">{review.assumptions}</p>
          <p>{review.decision}</p>
          <TrackedLink to={review.calculator} eventSource={cloud + "-scope"} eventName="Article Click">{review.link}</TrackedLink>
        </div>
      </section>
      <section className="cloud-scope">
        <h2>What happens if a release fails?</h2>
        <div><p>{props.example}</p><p>Changing the live version won’t undo database writes. We check those separately before a release.</p><a href={props.source}>{props.sourceLabel}</a></div>
      </section>
      <section className="cloud-scope">
        <h2>What else can we do for your {label} project?</h2>
        <div>{services.map(([heading, text, href, link]) => (
          <article key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
            {href && <TrackedLink to={href} eventSource={cloud + "-scope"} eventName={href.startsWith("/blog") ? "Article Click" : "Service Click"}>{link}</TrackedLink>}
          </article>
        ))}</div>
      </section>
      <section className="cloud-scope">
        <h2>What goes into a quote?</h2>
        <div>
          <p>We start with one application, the environments it uses and the change you need. On a first call we agree what to check, what access we’ll need and who can approve a production change.</p>
          <p>We quote for the agreed work, tests and handover. A cost review covers findings and recommendations. We price changes separately. You pay your cloud provider directly for usage.</p>
          <p>For implementation work, our engineers test the change with you and hand over the code, test results and recovery steps. Your team keeps control of the account.</p>
        </div>
      </section>
      <section className="cloud-scope"><h2>{props.question}</h2><div><p>{props.prompt} A short outline is enough. Please leave out passwords, keys and customer data.</p>{ask("close")}</div></section>
    </main>
    <Footer />
  </>;
}
