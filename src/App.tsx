import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SiteExperience from "./components/SiteExperience";
import ScrollToTop from "./components/ScrollToTop";
import AnalyticsPreferences from "./components/AnalyticsPreferences";
import ErrorBoundary from "./components/ErrorBoundary";
import PageLoadError from "./components/PageLoadError";
import { analyticsUrl, isAnalyticsExcluded } from "./lib/analytics";
import { installContactTracking } from "./lib/contact-tracking";

const Index = lazy(() => import("./pages/Index"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const AzureConsulting = lazy(() => import("./pages/AzureConsulting"));
const GoogleCloudConsulting = lazy(() => import("./pages/GoogleCloudConsulting"));
const CloudRunMinimumInstances = lazy(() => import("./pages/blog/CloudRunMinimumInstances"));
const AzureVMCharges = lazy(() => import("./pages/blog/AzureVMCharges"));
const About = lazy(() => import("./pages/About"));
const AWSReviewPreview = lazy(() => import("./pages/AWSReviewPreview"));
const CaseStudiesPage = lazy(() => import("./pages/CaseStudiesPage"));
const FintechAwsCostReduction = lazy(() => import("./pages/case-studies/FintechAwsCostReduction"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const SolutionsPage = lazy(() => import("./pages/SolutionsPage"));
const AWSCostOptimization = lazy(() => import("./pages/AWSCostOptimization"));
const KubernetesScaling = lazy(() => import("./pages/KubernetesScaling"));
const CICDAutomation = lazy(() => import("./pages/CICDAutomation"));
const DevOpsConsulting = lazy(() => import("./pages/DevOpsConsulting"));
const TerraformAWS = lazy(() => import("./pages/TerraformAWS"));
const AwsCostReductionBlog = lazy(() => import("./pages/blog/AwsCostReductionBlog"));
const CICDBestPractices = lazy(() => import("./pages/blog/CICDBestPractices"));
const KubernetesScalingBestPractices = lazy(() => import("./pages/blog/KubernetesScalingBestPractices"));
const Blog = lazy(() => import("./pages/Blog"));
const ECSFargateTaskStopping = lazy(() => import("./pages/blog/ECSFargateTaskStopping"));
const FargateNATGateway = lazy(() => import("./pages/blog/FargateNATGateway"));
const GitHubActionsAWSOIDC = lazy(() => import("./pages/blog/GitHubActionsAWSOIDC"));
const TerraformAWSDrift = lazy(() => import("./pages/blog/TerraformAWSDrift"));
const StoppedEC2Costs = lazy(() => import("./pages/blog/StoppedEC2Costs"));
const FixedPriceAWSCostAudit = lazy(() => import("./pages/blog/FixedPriceAWSCostAudit"));
const ClusterAutoscalingLimits = lazy(() => import("./pages/blog/ClusterAutoscalingLimits"));
const ScheduledPredictiveAutoscaling = lazy(() => import("./pages/blog/ScheduledPredictiveAutoscaling"));
const CloudOperations = lazy(() => import("./pages/CloudOperations"));
const LambdaDeploymentRollback = lazy(() => import("./pages/blog/LambdaDeploymentRollback"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const WebsiteTerms = lazy(() => import("./pages/WebsiteTerms"));
const DownloadPolicy = lazy(() => import("./pages/DownloadPolicy"));

const Analytics = lazy(() =>
  import("@vercel/analytics/react").then(({ Analytics: component }) => ({
    default: component,
  })),
);
const SpeedInsights = lazy(() =>
  import("@vercel/speed-insights/react").then(
    ({ SpeedInsights: component }) => ({ default: component }),
  ),
);

const DeferredTelemetry = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isAnalyticsExcluded()) return;
    let timeoutId: number | undefined;
    const schedule = () => {
      timeoutId = window.setTimeout(() => setReady(true), 600);
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      window.removeEventListener("load", schedule);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <Analytics beforeSend={(event) => isAnalyticsExcluded() ? null : { ...event, url: analyticsUrl(event.url) }} />
      <SpeedInsights beforeSend={(event) => isAnalyticsExcluded() ? null : { ...event, url: analyticsUrl(event.url) }} />
    </Suspense>
  );
};

function App() {
  const { pathname, search, hash } = useLocation();
  useEffect(installContactTracking, []);

  return (
    <SiteExperience>
      <ErrorBoundary key={pathname} fallback={<PageLoadError retryUrl={`${pathname}${search}${hash}`} />}>
        <Suspense fallback={<p role="status" className="p-8 text-brand-navy">Loading page…</p>}>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/azure-consulting" element={<AzureConsulting />} />
            <Route path="/google-cloud-consulting" element={<GoogleCloudConsulting />} />
            <Route path="/blog/cloud-run-minimum-instances-cost" element={<CloudRunMinimumInstances />} />
            <Route path="/blog/azure-vm-stopped-vs-deallocated" element={<AzureVMCharges />} />
            <Route path="/about" element={<About />} />
            <Route path="/aws-review-preview" element={<AWSReviewPreview />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-use" element={<WebsiteTerms />} />
            <Route path="/downloads-policy" element={<DownloadPolicy />} />
            <Route path="/portfolio/cloud-operations" element={<CloudOperations />} />
            <Route path="/blog/aws-lambda-rollback-github-actions" element={<LambdaDeploymentRollback />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route
              path="/case-studies/fintech-aws-cost-reduction"
              element={<FintechAwsCostReduction />}
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/aws-cost-optimization" element={<AWSCostOptimization />} />
            <Route path="/kubernetes-scaling" element={<KubernetesScaling />} />
            <Route path="/ci-cd-automation" element={<CICDAutomation />} />
            <Route path="/devops-consulting" element={<DevOpsConsulting />} />
            <Route path="/terraform-aws" element={<TerraformAWS />} />
            <Route path="/blog/reduce-aws-costs" element={<AwsCostReductionBlog />} />
            <Route path="/blog/cicd-best-practices" element={<CICDBestPractices />} />
            <Route
              path="/blog/kubernetes-scaling-best-practices"
              element={<KubernetesScalingBestPractices />}
            />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/ecs-fargate-task-keeps-stopping" element={<ECSFargateTaskStopping />} />
            <Route path="/blog/ecs-fargate-nat-gateway-vpc-endpoints" element={<FargateNATGateway />} />
            <Route path="/blog/github-actions-aws-oidc-trust-policy" element={<GitHubActionsAWSOIDC />} />
            <Route path="/blog/terraform-aws-console-changes" element={<TerraformAWSDrift />} />
            <Route path="/blog/stopped-ec2-instance-charges" element={<StoppedEC2Costs />} />
            <Route path="/blog/fixed-price-aws-cost-audit" element={<FixedPriceAWSCostAudit />} />
            <Route path="/blog/cluster-autoscaling-limits-quotas" element={<ClusterAutoscalingLimits />} />
            <Route path="/blog/scheduled-predictive-kubernetes-autoscaling" element={<ScheduledPredictiveAutoscaling />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>

      {/* Optional analytics must not unmount a visitor's enquiry form on failure. */}
      <ErrorBoundary fallback={null}>
        <DeferredTelemetry />
      </ErrorBoundary>
      <AnalyticsPreferences />
    </SiteExperience>
  );
}

export default App;
