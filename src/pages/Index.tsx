import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import CaseStudies from "@/components/CaseStudies";
import Team from "@/components/Team" ;
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import StartingProjects from "@/components/StartingProjects";
import CloudOperationsCard from "@/components/CloudOperationsCard";

const Index = () => (
  <>
    <SEO
      title="DevOps Consulting & Cloud Cost Optimization | Anrotex"
      description="DevOps consulting for small product teams and development agencies. Improve CI/CD, AWS costs and cloud reliability with hands-on engineering and clear handover."
      path="/"
      imageAlt="Anrotex — DevOps consulting, cloud cost optimization, and platform engineering"
    />
    <Navbar />
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Services />
      <CloudOperationsCard source="homepage" />
      <CaseStudies />
      <StartingProjects />
      <Process />
      <Team />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
