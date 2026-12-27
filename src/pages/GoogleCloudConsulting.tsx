import CloudConsulting from "@/components/CloudConsulting";
import { estimateRun } from "@/lib/cloud-run-cost";

const monthly = estimateRun(20, 100000, 1, 0.5);

export default function GoogleCloudConsulting() {
  return <CloudConsulting
    cloud="gcp"
    name="Google Cloud"
    path="/google-cloud-consulting"
    description="Anrotex helps SaaS teams compare Cloud Run costs and cold starts, plan Google Cloud migrations and test releases. Try the cost calculator."
    introduction="Anrotex helps small SaaS teams and agencies run applications on Google Cloud Platform (GCP). We review Cloud Run costs, plan migrations and test releases before they reach customers."
    review={{
      question: "Can we cut Cloud Run costs without slowing down sign-ins?",
      answer: "You can let background services scale to zero while keeping a sign-in service warm. Anrotex compares the first request after a quiet period with the same request on a warm instance. You get a cost comparison and a recommended minimum for each service.",
      scope: "For a wider GCP cost review, we trace spending by project and service. If you also run Google Kubernetes Engine, we compare the CPU and memory your applications reserve with what they use.",
      comparison: [
        ["Zero minimum instances", monthly.zero],
        ["One minimum instance", monthly.one],
        ["Extra cost to keep one warm", monthly.extra],
      ],
      assumptions: "This example uses request-based billing in Iowa before free allowances, with one vCPU, 512 MiB of memory, 100,000 requests and 20 active hours.",
      decision: "If one warm instance prevents 300 slow sign-ins a month, that’s about three cents each. If it prevents only three, each costs US$3.15. The number of people affected matters as much as the monthly bill.",
      calculator: "/blog/cloud-run-minimum-instances-cost#calculator",
      link: "Calculate the cost of a warm Cloud Run instance",
    }}
    services={[
      ["Cloud Run or GKE?", "For a stateless web API with long quiet periods, we’d start by testing Cloud Run. If your workload needs Kubernetes scheduling or custom controllers, we’d compare Google Kubernetes Engine (GKE). We check startup time, peak demand and operating cost.", "/kubernetes-scaling", "Review GKE scaling"],
      ["DevOps and CI/CD pipelines", "We connect Cloud Build or your existing pipeline to a test environment. Each release uses an identifiable image. Your team gets approval checks and a tested way to return traffic to the last working version.", "/ci-cd-automation", "Explore pipeline setup"],
      ["Google Cloud migration services", "We map data, service accounts and dependencies, then rehearse a move with a copy of the application. We estimate how long both environments must run and agree when to switch traffic or stop the move."],
      ["Terraform for Google Cloud", "We define projects, networking and service permissions in Terraform. Your team reviews the planned changes and keeps the code, state access and instructions for rebuilding an environment."],
    ]}
    example="A new Cloud Run revision can take 5% of traffic while the previous version serves the rest. In this example, three errors in 100 requests to the new version exceed the agreed limit of one. We return traffic to the previous revision and check the error rate again."
    source="https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration"
    sourceLabel="How Cloud Run directs traffic"
    question="What would you like to change in Google Cloud?"
    prompt="Tell us which service is getting more expensive or harder to deploy, or which application you want to move."
  />;
}
