import { useLocation, Link } from "react-router-dom";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  const { pathname } = useLocation();
  return <>
    <SEO title="Page Not Found | Anrotex" description="The page you requested could not be found." path={pathname} noIndex />
    <Navbar />
    <main id="main-content" tabIndex={-1} className="not-found-page">
      <div className="site-container">
        <p className="section-kicker">Page not found</p>
        <h1>404</h1>
        <h2>This page isn’t here.</h2>
        <p>The address may have changed. Explore our services or head back to the homepage.</p>
        <div className="mt-8 flex flex-wrap gap-6"><Link to="/" className="studio-button">Return to home <span><ArrowUpRight size={18} aria-hidden="true" /></span></Link><Link to="/services" className="text-link !mt-0">Explore services <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </div>
    </main>
    <Footer />
  </>;
}
