import CloudConsulting from "@/components/CloudConsulting";
import { azureVmCost } from "@/lib/azure-vm-cost";

const vmTotal = (hours: number) => azureVmCost(hours, 0.05, 5, 0.005).total;

export default function AzureConsulting() {
  return <CloudConsulting
    cloud="azure"
    name="Microsoft Azure"
    path="/azure-consulting"
    description="Anrotex investigates unexpected Azure charges, compares VM schedules and plans migrations. See what stays on your bill when you stop a VM."
    introduction="Anrotex helps teams find out why an Azure bill went up, move an application to Azure or make releases safer with Azure Pipelines and GitHub Actions."
    review={{
      question: "Where did the extra Azure charges come from?",
      answer: "Anrotex traces unexpected Azure charges to the subscription, service and resource behind them. We compare two billing periods and show you what changed, what you could save and how to check your next bill.",
      scope: "A common surprise is a stopped virtual machine. Shutting it down from inside the operating system can leave you paying for compute. Deallocating it stops that charge, but disks and public IP addresses can still cost money.",
      comparison: [
        ["Stopped but allocated for 720 hours", vmTotal(720)],
        ["Allocated for 8 hours on 20 days", vmTotal(160)],
        ["Deallocated all month", vmTotal(0)],
      ],
      assumptions: "Example rates are US$0.05 per hour for compute, US$5 for the disk and US$0.005 per hour for a public IP. The disk and IP stay in place all month.",
      decision: "A weekday schedule could work for a development server. First, check for overnight jobs, allow time for startup and check whether a reservation already covers those hours.",
      calculator: "/blog/azure-vm-stopped-vs-deallocated#azure-calculator",
      link: "Compare schedules with the Azure VM calculator",
    }}
    services={[
      ["Azure DevOps consulting", "We trace a recent release through Azure Pipelines or GitHub Actions. Your team gets a repeatable build, a check that can stop a bad deployment and instructions for restoring the previous version.", "/ci-cd-automation", "Compare pipeline options"],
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
