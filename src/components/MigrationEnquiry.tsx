import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

export default function MigrationEnquiry({ source }: { source: string }) {
  return (
    <section id="aws-migration" aria-labelledby="migration-heading" className="migration-section">
      <div className="site-container migration-layout">
        <div>
          <p className="section-kicker">For an existing application</p>
          <h2 id="migration-heading">Moving your application to AWS?</h2>
          <p>Bring us the application, database and deadline. We will work through the dependencies and agree the architecture, migration steps and checks before quoting the work.</p>
          <TrackedLink to="/contact?focus=aws-migration" eventSource={`${source}-migration`} className="underlined-link">Discuss your AWS migration <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink>
        </div>
        <div className="migration-detail">
          <h3>Agree what the move needs.</h3>
          <ul><li>Application, database and file storage</li><li>Domain, HTTPS, access and backups</li><li>Testing, the final switch and recovery steps</li><li>Monthly AWS costs and responsibilities after handover</li></ul>
          <p>The scope, fee and timing depend on your application. Database migration, switching live traffic and ongoing support are quoted separately from our fixed-price review, pipeline and Terraform projects.</p>
        </div>
      </div>
    </section>
  );
}
