import { type ReactNode, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ArrowDownIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";
import { STARTING_PROJECTS } from "@/lib/starting-projects";

const [review, , foundation] = STARTING_PROJECTS;

const pages = {
  aws: {
    alt: "Three connected metal modules of different sizes represent a comparison of AWS capacity.",
    label: "AWS cost optimization", image: "aws", number: "01",
    title: "AWS cost optimization and infrastructure reviews",
    description: `Anrotex offers a fixed-price AWS Infrastructure Review for ${review.price}. We check cost, access and reliability for one workload and walk you through what to fix first.`,
    action: review.action, focus: review.focus, scope: "choose-aws-review", scopeLabel: "Compare review options",
    note: `Up to 20 resources in one account and one primary region. Allow ${review.days} business days once we have the agreed access and information.`,
    stages: [
      ["Understand the spend", "Compare billing and resource use with the workload your application actually serves."],
      ["Check the tradeoffs", "Weigh potential savings against performance, recovery capacity and existing commitments."],
      ["Choose the next change", "Receive prioritized findings and a 30/60/90-day plan. Focused audits typically take 3–7 business days after agreed access and context are ready."],
    ],
  },
  cicd: {
    alt: "A release moves through a testing gate to deployment, with a separate return path underneath.",
    label: "CI/CD automation", image: "cicd", number: "02",
    title: "CI/CD pipelines for AWS, Azure and Google Cloud",
    description: "We automate builds, tests and deployments for your application. Your team learns how to spot a failed release and recover.",
    action: "Discuss your pipeline", focus: "cicd", scope: "cicd-setup", scopeLabel: "See the US$1,500 AWS setup",
    note: "We work with GitHub Actions, GitLab CI/CD and existing Jenkins installations.",
    stages: [
      ["Build & test", "Automate the agreed checks and produce a versioned artifact your team can identify."],
      ["Promote & deploy", "Move the same artifact through the agreed environments, with clear access and approval steps."],
      ["Verify & recover", "Check service health after deployment and document how to return to the previous working version."],
    ],
  },
  terraform: {
    alt: "Two matching modules represent staging and production built from the same Terraform foundation.",
    label: "Terraform consulting", image: "terraform", number: "03",
    title: "Terraform for new and existing AWS infrastructure",
    description: `For ${foundation.price}, Anrotex sets up staging and production for one application on ECS Fargate. Already running on AWS? We quote separately to import existing resources into Terraform.`,
    action: "Discuss a new setup", focus: foundation.focus, scope: "terraform-import", scopeLabel: "Import existing resources",
    note: `The new setup takes ${foundation.days} business days once we have the agreed access and inputs.`,
    stages: [
      ["Agree the foundation", "Choose the network, access rules, capacity and running-cost budget for your application."],
      ["Test staging", "Create the Terraform configuration and test the supplied container image in staging."],
      ["Prepare production", "Provision after approval and hand over the configuration. Moving live traffic is agreed separately."],
    ],
  },
  kubernetes: {
    alt: "A cluster of connected modules has space for another node to add capacity.",
    label: "Kubernetes consulting", image: "kubernetes", number: "04",
    title: "Kubernetes consulting and autoscaling services",
    description: "If requests slow down while new pods start, we trace the delay and test changes on Amazon EKS, Azure AKS or Google Kubernetes Engine.",
    action: "Discuss a cluster review", focus: "kubernetes", scope: "review-scope", scopeLabel: "See what we review",
    note: "Workloads, access and review scope agreed upfront.",
    stages: [
      ["Demand & metrics", "Check whether the autoscaler receives a useful signal and whether resource requests reflect demand."],
      ["Pods & nodes", "Follow scheduling, node provisioning and readiness to see where new capacity gets held up."],
      ["Service health", "Connect scaling events with latency, errors and cost. Define checks before changing production."],
    ],
  },
  devops: {
    alt: "Infrastructure modules connect to three panels representing logs, metrics and alerts.",
    label: "DevOps consulting", image: "devops", number: "05",
    title: "Fix the cloud work that keeps coming back.",
    description: "Manual releases, unreliable environments or hard-to-trace incidents. Bring us the recurring problem and work directly with the engineers solving it.",
    action: "Discuss your DevOps needs", focus: "devops", scope: "deliverables", scopeLabel: "See what you receive",
    note: "Free initial consultation. Implementation scope agreed together.",
    stages: [
      ["Find the bottleneck", "Walk through a recent release or incident and record the starting point with your team."],
      ["Make the change", "Implement in controlled steps, with agreed tests and a recovery procedure."],
      ["Hand over clearly", "Leave configuration, runbooks and a walkthrough with the engineers who will operate the system."],
    ],
  },
  agency: {
    alt: "Two connected assemblies represent an application team working alongside cloud engineers.",
    label: "DevOps support for agencies", image: "agency", number: "06",
    title: "Your client project. Our cloud engineers.",
    description: "Keep your developers focused on the application. We work alongside your delivery lead on AWS, Microsoft Azure or Google Cloud.",
    action: "Discuss a client project", focus: "agency", scope: "agency-projects", scopeLabel: "Compare starting projects",
    note: "Your client relationship stays with you.",
    stages: [
      ["Choose the work", "Start with one client environment, deployment workflow or infrastructure deliverable."],
      ["Work alongside you", "Agree access, reviews and approvals with your technical lead before delivery starts."],
      ["Leave it with your team", "Hand over the configuration and operating instructions, with ownership agreed from the start."],
    ],
  },
  services: {
    label: "Cloud & DevOps engineering", image: "agency", number: "00",
    title: "Cloud and DevOps services for AWS, Azure and Google Cloud",
    description: "Choose your cloud to see how we can help with a release, migration or cost review.",
    action: "Help me choose", focus: "devops", scope: "starting-projects", scopeLabel: "Compare scope & pricing",
    note: "",
    stages: [
      ["Review your AWS workload", "See which resources drive your bill, what you could change and how to check that the change is safe."],
      ["Set up a release pipeline", "Build and test each release, deploy to AWS staging and check that you can restore the previous version."],
      ["Build an AWS foundation", "Use Terraform to set up staging and production for your app. Your team gets the code and instructions to run it."],
    ],
  },
  preview: {
    label: "Inside an AWS review", image: "aws", number: "01",
    title: "See the work before you book.",
    description: "Follow one example workload through cost, access and recovery findings. See what a useful review explains, and how it helps you decide what to do next.",
    action: "Discuss an AWS review", focus: "aws-review", scope: "cost-finding", scopeLabel: "Read the example findings",
    note: "US$500 for the agreed review. Five business days after inputs and access.",
    stages: [
      ["The starting point", "An architecture overview and resource list explain what is running and where the review focuses."],
      ["The findings", "Each recommendation includes the evidence, likely impact, risks and checks to run first."],
      ["The next steps", "A walkthrough helps your team choose what to change. Implementation is scoped separately."],
    ],
  },
};

const directory = [
  ["aws", "AWS", "/aws-cost-optimization"],
  ["azure", "Azure", "/azure-consulting"],
  ["gcp", "Google Cloud", "/google-cloud-consulting"],
  ["cicd", "CI/CD", "/ci-cd-automation"],
  ["terraform", "Terraform", "/terraform-aws"],
  ["kubernetes", "Kubernetes", "/kubernetes-scaling"],
  ["devops", "DevOps", "/devops-consulting"],
  ["agency", "For agencies", "/solutions"],
];

// Coordinates follow the actual parts in each service illustration (1000 × 667).
const diagrams = {
  aws: {
    caption: "Resource use. Cost comparison. Changes to test.",
    points: [["Workload demand", 210, 85, 240, 360], ["Cost comparison", 500, 30, 520, 480], ["Billed capacity", 790, 65, 790, 270]],
  },
  cicd: {
    caption: "Build and test → Deploy → Check or roll back",
    points: [["Build & test", 200, 130, 230, 390], ["Deploy", 790, 90, 800, 330], ["Rollback path", 520, 580, 520, 465]],
  },
  terraform: {
    caption: "One Terraform configuration. Two defined environments.",
    points: [["Terraform configuration", 500, 595, 500, 470], ["Staging", 270, 90, 290, 270], ["Production", 730, 60, 740, 240]],
  },
  kubernetes: {
    caption: "Workload demand → Pods and nodes → Healthy capacity",
    points: [["Scaling metrics", 430, 40, 430, 230], ["Pods & nodes", 180, 110, 240, 350], ["Service health", 800, 590, 710, 440]],
  },
  devops: {
    caption: "Infrastructure connected to logs, metrics and alerts.",
    points: [["Logs & metrics", 810, 125, 800, 300], ["Infrastructure", 240, 105, 260, 340], ["Alerts & response", 800, 600, 820, 435]],
  },
  agency: {
    caption: "Your application team + Anrotex cloud engineering",
    points: [["Your application team", 220, 155, 240, 340], ["Cloud engineering", 790, 100, 800, 350], ["Shared handover", 500, 580, 500, 410]],
  },
} satisfies Record<string, { caption: string; points: [string, number, number, number, number][] }>;

export default function ServiceHero({ service, children }: { service: keyof typeof pages; children?: ReactNode }) {
  const page = pages[service];
  const [stage, setStage] = useState(0);
  const stageId = `service-${service}-stage`;
  const enquirySource = service === "aws" ? "aws-review-hero" : service === "preview" ? "aws-review-preview-intro" : `${service}-hero`;
  const image = (service === "services" ? ["aws", "cicd", "terraform"][stage] : page.image) as keyof typeof diagrams;
  const imageSrc = `/images/studio/service-${image}.webp`;
  const imageSrcSet = `/images/studio/service-${image}-small.webp 750w, ${imageSrc} 1350w`;
  const avifSrc = `/images/studio/service-${image}.avif`;
  const avifSrcSet = `/images/studio/service-${image}-small.avif 750w, ${avifSrc} 1350w`;
  const imageSizes = "(max-width: 767px) 100vw, (max-width: 1050px) 62.18vw, (min-width: 1552px) 936px, 60.32vw";
  const diagram = diagrams[image];
  return (
    <>
      <Helmet><link rel="preload" as="image" type="image/avif" href={avifSrc} {...{ imagesrcset: avifSrcSet, imagesizes: imageSizes, fetchpriority: "high" }} /></Helmet>
      <header className="service-studio-hero">
        <div className="service-studio-inner">
          <nav aria-label="Breadcrumb" className="service-breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span>
            {service !== "services" && <><Link to="/services">Services</Link><span aria-hidden="true">/</span></>}
            <span aria-current="page">{service === "services" ? "Services" : page.label}</span>
          </nav>
          <div className="service-opening">
            <div className="service-opening-copy">
              <p className="service-eyebrow">{page.label}</p>
              <h1 className={service === "aws" || service === "kubernetes" || service === "terraform" ? "service-long-title" : undefined}>{page.title}</h1>
              <p className="service-introduction">{page.description}</p>
              {children}
              <div className="service-opening-actions">
                <TrackedLink to={`/contact?focus=${page.focus}`} eventSource={enquirySource} className="studio-button">{page.action}<span><ArrowUpRightIcon size={20} aria-hidden="true" /></span></TrackedLink>
                <a href={`#${page.scope}`} className="service-scope-link">{page.scopeLabel}<ArrowDownIcon size={17} aria-hidden="true" /></a>
              </div>
              {page.note && <p className="service-opening-note">{page.note}</p>}
            </div>
            <figure className="service-object">
              <div className="service-diagram">
                <picture>
                  <source type="image/avif" srcSet={avifSrcSet} sizes={imageSizes} />
                  <img src={imageSrc} srcSet={imageSrcSet} sizes={imageSizes} width="1350" height="900" alt={pages[image].alt} {...{ fetchpriority: "high" }} />
                </picture>
                <svg className="service-diagram-lines" viewBox="0 0 1000 667" aria-hidden="true">
                  {diagram.points.map(([label, x, y, px, py], index) => <g key={label} data-active={service !== "services" && stage === index}>
                    <path d={`M${x} ${y + (py > y ? 22 : -22)} V${(y + py) / 2} H${px} V${py}`} />
                    <circle cx={px} cy={py} r="4" />
                  </g>)}
                </svg>
                {diagram.points.map(([label, x, y], index) => service === "services"
                  ? <span key={label} className="service-diagram-label" style={{ left: `${x / 10}%`, top: `${y / 6.67}%` }}>{label}</span>
                  : <button key={label} type="button" className="service-diagram-label" style={{ left: `${x / 10}%`, top: `${y / 6.67}%` }} aria-label={`${label}: ${page.stages[index][0]}`} aria-pressed={stage === index} aria-controls={stageId} onClick={() => setStage(index)}>{label}</button>)}
              </div>
              <figcaption className="service-object-caption">{diagram.caption}</figcaption>
            </figure>
          </div>
          <div className="service-walkthrough">
            <div className="service-stage-options" role="group" aria-label={service === "services" ? "Starting projects" : "How the work progresses"}>
              {page.stages.map(([title], index) => <button type="button" key={title} id={`${stageId}-${index}`} aria-pressed={stage === index} aria-controls={stageId} onClick={() => setStage(index)}><span>0{index + 1}</span>{title}<ArrowUpRightIcon size={16} aria-hidden="true" /></button>)}
            </div>
            <div id={stageId} className="service-stage-description" role="region" aria-labelledby={`${stageId}-${stage}`} aria-live="polite"><span aria-hidden="true">0{stage + 1} / 03</span><p key={stage}>{page.stages[stage][1]}</p></div>
          </div>
        </div>
      </header>
      <nav className="service-directory" aria-label="Explore our services"><div className="service-studio-inner"><Link to="/services" aria-current={service === "services" ? "page" : undefined}>All services</Link>{directory.map(([key, label, path]) => <TrackedLink key={key} to={path} eventName="Service Click" eventSource={`${service}-service-directory`} aria-current={key === service ? "page" : undefined}>{label}<ArrowUpRightIcon size={13} aria-hidden="true" /></TrackedLink>)}</div></nav>
    </>
  );
}
