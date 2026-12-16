import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Talk to a Cloud & DevOps Engineer | Anrotex"
        description="Discuss your AWS, Microsoft Azure or Google Cloud project with Anrotex. Get help with costs, CI/CD, Kubernetes or migration. Reply within one business day."
        path="/contact"
        pageType="ContactPage"
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="min-h-screen">
        <Contact standalone />
      </main>
      <Footer />
    </>
  );
}
