import CloudConsulting from "@/components/CloudConsulting";

export default function GoogleCloudConsulting() {
  return <CloudConsulting
    cloud="gcp"
    name="Google Cloud"
    path="/google-cloud-consulting"
    description="Get help with Google Cloud deployments, Terraform, Kubernetes, cost reviews and migrations. Discuss your application with an engineer."
    introduction="Should your app run on Cloud Run or Kubernetes? We help product teams and agencies choose, deploy and operate an application on Google Cloud Platform (GCP)."
    services={[
      ["Cloud Run or GKE?", "For a stateless web API with long quiet periods, we’d start by testing Cloud Run. If your workload needs Kubernetes scheduling or custom controllers, we’d compare Google Kubernetes Engine (GKE). We check startup time, peak demand and operating cost.", "/kubernetes-scaling", "Review GKE scaling"],
      ["DevOps and CI/CD pipelines", "We connect Cloud Build or your existing pipeline to a test environment. Each release uses an identifiable image. Your team gets approval checks and a tested way to return traffic to the last working version.", "/ci-cd-automation", "Explore pipeline setup"],
      ["GCP cost optimization", "We trace billing by project and service. For Cloud Run we separate idle time from active requests. For GKE we compare what pods request with what they use. You get a cost breakdown and changes to test in order.", "/blog/cloud-run-minimum-instances-cost#calculator", "Calculate the cost of a warm Cloud Run instance", "cost-review"],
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
