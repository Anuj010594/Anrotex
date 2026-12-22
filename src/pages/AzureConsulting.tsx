import CloudConsulting from "@/components/CloudConsulting";

export default function AzureConsulting() {
  return <CloudConsulting
    cloud="azure"
    name="Microsoft Azure"
    path="/azure-consulting"
    description="Plan an Azure migration, fix a release pipeline or review cloud costs. Get a clear scope, tested changes and handover for your team."
    introduction="If your team still releases by hand or your Azure bill keeps climbing, bring us one application. We’ll trace the problem and agree on the first change to test."
    services={[
      ["Azure DevOps consulting", "We trace a recent release through Azure Pipelines or GitHub Actions. Your team gets a repeatable build, a check that can stop a bad deployment and instructions for restoring the previous version.", "/ci-cd-automation", "Compare pipeline options"],
      ["Azure cost optimization", "We match the bill to running hours, managed disks and reserved capacity. You get a list of changes, the expected effect on your bill and a way to check each saving.", "/blog/azure-vm-stopped-vs-deallocated", "Check a stopped VM bill", "cost-review"],
      ["Azure migration services", "We map the application’s dependencies, test a copy in Azure and time the move. We agree who can switch traffic, how long the app can be offline and how to reconcile writes if you need to go back."],
      ["Terraform for Azure", "We define the network, identity permissions and application resources in code. Review the Terraform plan with us before applying it. Your team keeps the repository, state access and rebuild steps."],
      ["Azure Kubernetes Service", "When pods stay pending in AKS, we check the scheduling reason, node pool limits, subnet space and regional quota. A load test shows whether new pods become ready in time.", "/kubernetes-scaling", "Explore Kubernetes scaling"],
    ]}
    example="On an App Service plan that supports deployment slots, the pipeline first checks the new version in staging. We require a successful response before the team can approve the swap. If a later check fails, we check data compatibility before swapping back."
    source="https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    sourceLabel="How App Service slots work"
    question="Which part of your Azure setup would you change first?"
    prompt="Tell us what you run today and where releases, costs or a planned move are causing problems."
  />;
}
