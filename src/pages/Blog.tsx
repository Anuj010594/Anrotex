import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { breadcrumbSchema } from "@/lib/seo";

const posts = [
  {
    topic: "Google Cloud costs",
    problem: "Decide whether a faster first response is worth the cost.",
    title: "What does one warm Cloud Run instance cost?",
    description: "Calculate the cost of zero or one minimum instance over 30 days, then check whether a cold start is causing the delay.",
    link: "/blog/cloud-run-minimum-instances-cost",
    sections: [
      { id: "calculator", label: "Use the Cloud Run pricing calculator" },
      { id: "timing", label: "Measure the first response" },
    ],
  },
  {
    topic: "Azure costs",
    problem: "Find out if a stopped virtual machine is still using paid capacity.",
    title: "Why am I still paying for a stopped Azure VM?",
    description: "Compare schedules for your Azure VMs. Enter your rates, check which charges continue and download your estimate.",
    link: "/blog/azure-vm-stopped-vs-deallocated",
    sections: [
      { id: "azure-calculator", label: "Calculate Azure VM costs" },
      { id: "power-state", label: "Check the power state" },
      { id: "cost-example", label: "Compare 30 days of charges" },
    ],
  },
  {
    topic: "EC2 costs",
    problem: "Find why charges continue after an instance stops.",
    title: "Stopped EC2 Instances Still Costing Money?",
    description: "Calculate EBS, snapshot and public IPv4 charges, then match each charge to the resource on your bill.",
    link: "/blog/stopped-ec2-instance-charges",
    sections: [
      { id: "find-the-charge", label: "Find the remaining charge" },
      { id: "ec2-calculator", label: "Calculate stopped EC2 costs" },
    ],
  },
  {
    topic: "Terraform and AWS",
    problem: "Keep a manual AWS fix from being undone by Terraform.",
    title: "Terraform Drift: Why AWS Console Changes Get Reversed",
    description: "Detect AWS configuration drift, read the before-and-after plans and run a local Terraform example that keeps an intentional change.",
    link: "/blog/terraform-aws-console-changes",
    sections: [
      { id: "read-the-plan", label: "Detect Terraform drift" },
      { id: "try-the-example", label: "Run the drift example" },
    ],
  },
  {
    topic: "GitHub Actions and AWS",
    problem: "Find why AWS refuses a job that used to work.",
    title: "GitHub Actions AWS OIDC: Why Role Access Fails",
    description: "Fix role access errors with an IAM trust policy example, environment checks and a workflow that verifies AWS access without deploying.",
    link: "/blog/github-actions-aws-oidc-trust-policy",
    sections: [
      { id: "find-failed-step", label: "Find your AWS error" },
      { id: "check-identity", label: "Check access without deploying" },
    ],
  },
  {
    topic: "Fargate networking",
    problem: "Check the connections before changing the network bill.",
    title: "Does Your ECS Fargate App Need a NAT Gateway?",
    description: "Calculate NAT gateway and VPC endpoint costs for your Fargate app, compare network designs, and check when private endpoints lower the bill.",
    link: "/blog/ecs-fargate-nat-gateway-vpc-endpoints",
    sections: [
      { id: "cost-calculator", label: "Calculate networking costs" },
      { id: "terraform-example", label: "Check the endpoint configuration" },
    ],
  },
  {
    topic: "ECS Fargate",
    problem: "Find why the task stops before starting another one.",
    title: "ECS Fargate Task Keeps Stopping? Find the Cause and Fix It",
    description: "See what “Essential container in task exited” means. Check exit codes 0, 1 and 137, then test a fix.",
    link: "/blog/ecs-fargate-task-keeps-stopping",
    sections: [
      { id: "other-causes", label: "Look up the exit code" },
      { id: "try-the-failure", label: "Run the startup example" },
    ],
  },
  {
    topic: "AWS reviews",
    problem: "Know what a fixed-price review will deliver.",
    title: "Fixed-Price AWS Cost Audits: What to Check Before You Buy",
    description: "Compare scope, fees, access and findings. See when Anrotex’s US$500 infrastructure review fits and when to scope a broader audit.",
    link: "/blog/fixed-price-aws-cost-audit",
    sections: [
      { id: "review-fit", label: "Check whether the US$500 review fits" },
      { id: "compare-scope", label: "Compare audit scope and fees" },
      { id: "questions-before-booking", label: "Questions to ask before booking" },
    ],
  },
  {
    topic: "Kubernetes capacity",
    problem: "Find the limits that could stop your cluster growing.",
    title: "Cluster Autoscaling Limits and Quotas",
    description: "Review compute quotas, subnet addresses, node limits and pod capacity. Work through a capacity calculation before your next traffic peak.",
    link: "/blog/cluster-autoscaling-limits-quotas",
    sections: [
      { id: "limits-to-review", label: "Use the limits checklist" },
      { id: "capacity-example", label: "Check a capacity calculation" },
    ],
  },
  {
    topic: "Kubernetes autoscaling",
    problem: "Prepare capacity before traffic rises.",
    title: "Scheduled and Predictive Kubernetes Autoscaling",
    description: "Compare three scaling methods on the same traffic. See what happens when the peak comes early, then try a KEDA schedule.",
    link: "/blog/scheduled-predictive-kubernetes-autoscaling",
    sections: [
      { id: "scaling-comparison", label: "Simulate a traffic peak" },
      { id: "keda-example", label: "Read the KEDA example" },
    ],
  },
  {
    topic: "AWS deployments",
    problem: "Know how to switch back when a Lambda release fails.",
    title: "AWS Lambda Deployment Rollback with GitHub Actions",
    description: "Check a new version before using it and plan how to recover if it fails. Includes Python code, a diagram and tests to run on your computer.",
    link: "/blog/aws-lambda-rollback-github-actions",
    sections: [
      { id: "release-path", label: "See how the release works" },
      { id: "promotion", label: "Read the Python release code" },
      { id: "test-rollback", label: "Download and run the rollback tests" },
    ],
  },
  {
    topic: "AWS costs",
    problem: "Find why your AWS bill increased.",
    title: "How to Reduce AWS Costs: A Practical Checklist",
    description:
      "Trace the charges that changed, choose which costs to review first, and use the free worksheet to plan changes and measure savings.",
    link: "/blog/reduce-aws-costs",
    sections: [
      { id: "why-bill-increased", label: "Find the cause of a higher AWS bill" },
      { id: "worksheet", label: "Get the cost-review worksheet" },
      { id: "rightsizing-example", label: "Work through an EC2 savings example" },
    ],
  },
  {
    topic: "CI/CD",
    problem: "Find what slows down your releases.",
    title: "CI/CD Best Practices: From Pull Request to Production",
    description:
      "Download a release checklist and GitHub Actions workflow, troubleshoot pipeline failures, and prepare a recovery plan.",
    link: "/blog/cicd-best-practices",
    sections: [
      { id: "release-kit", label: "Get the release checklist" },
      { id: "github-actions", label: "Download a GitHub Actions workflow" },
    ],
  },
  {
    topic: "Kubernetes",
    problem: "Keep workloads healthy as demand changes.",
    title: "Kubernetes Scaling Best Practices for Production Workloads",
    description:
      "Work through an HPA calculation and YAML example, diagnose scaling failures, and validate changes with a repeatable checklist.",
    link: "/blog/kubernetes-scaling-best-practices",
    sections: [
      { id: "hpa", label: "Understand how HPA scales replicas" },
      { id: "checklist", label: "Check your production scaling setup" },
    ],
  },
];

export default function Blog() {
  return (
    <>
      <SEO
        title="Cloud Costs, DevOps & Kubernetes Guides | Anrotex"
        description="Work through AWS, Azure and Google Cloud billing examples, troubleshoot a deployment and test Kubernetes scaling with practical guides from Anrotex engineers."
        path="/blog"
        pageType="CollectionPage"
        structuredData={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }])}
      />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="bg-brand-off-white text-brand-navy">
        <PageHero
          eyebrow="Insights from Anrotex"
          title="DevOps insights and engineering guides"
          description="Start with the cloud or delivery problem you want to solve. Use the examples, troubleshooting steps and checklists to plan your next change."
        />
        <section aria-labelledby="engineering-guides" className="px-6 pb-20 md:pb-28">
          <div className="container">
            <h2 id="engineering-guides" className="mb-8 text-2xl font-bold tracking-tight">Choose a guide for your next decision.</h2>
            <div className="guide-grid">
              {posts.map((post, index) => (
                <article
                  key={post.title}
                  className={`guide-entry ${index === 0 ? "guide-featured" : ""}`}
                >
                  <p className="section-kicker">{index === 0 ? "Latest / " : `${String(index + 1).padStart(2, "0")} / `}{post.topic}</p>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight">
                    <TrackedLink to={post.link} eventName="Article Click" eventSource="blog-list-title" className="hover:underline">
                      {post.title}
                    </TrackedLink>
                  </h3>
                  <p className="mt-5 font-semibold">{post.problem}</p>
                  <p className="mt-3 leading-relaxed text-brand-teal">
                    {post.description}
                  </p>
                  <div className="mt-auto pt-7">
                    <TrackedLink to={post.link} eventName="Article Click" eventSource="blog-list" className="inline-flex items-center gap-2 font-bold underline underline-offset-4">
                      Read the full guide <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </TrackedLink>
                    <p className="mt-6 border-t border-brand-navy/15 pt-5 text-sm font-semibold text-brand-teal">Or go straight to:</p>
                    <ul className="mt-3">
                      {post.sections.map((section) => (
                        <li key={section.id}>
                          <TrackedLink to={`${post.link}#${section.id}`} eventName="Article Click" eventSource="blog-section" className="text-sm font-semibold underline decoration-brand-teal/40 underline-offset-4 hover:decoration-brand-teal">
                            {section.label}
                          </TrackedLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="engineering-help" className="border-t border-brand-navy/10 bg-brand-mint/45 px-6 py-16 md:py-20">
          <div className="container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 id="engineering-help" className="text-3xl font-bold tracking-tight">Want help applying this to your platform?</h2>
              <p className="mt-4 leading-relaxed text-brand-teal">Compare our AWS cost reviews, CI/CD automation, Kubernetes engineering and broader DevOps support to find the right starting point.</p>
            </div>
            <TrackedLink to="/services" eventName="Service Click" eventSource="blog-services" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 font-bold text-brand-off-white transition hover:bg-brand-teal">
              Compare the services <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </TrackedLink>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
