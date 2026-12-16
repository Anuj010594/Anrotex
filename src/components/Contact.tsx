import { ArrowUpRightIcon, CheckCircleIcon as CheckCircle2, LockKeyIcon as LockKeyhole, EnvelopeIcon as Mail } from "@phosphor-icons/react";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import EnquiryProof from "@/components/EnquiryProof";
import TurnstileWidget from "@/components/TurnstileWidget";
import { trackEvent } from "@/lib/analytics";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";
import { CLOUDS, cloudNames, cloudValue, awsOnly, enquirySelection, PROJECT_TYPES, type Cloud } from "@/lib/project-types";
import { STARTING_PROJECTS } from "@/lib/starting-projects";

const awsCopy = {
  title: "Discuss your AWS costs.",
  description: "Tell us where your AWS bill is growing and what you want to improve. We will help you decide whether a cost review is the right next step.",
  prompt: "Which AWS costs concern you most, and what would you like to change? Include your main services and timeline if you know them.",
};
const serviceCopy = new Map([
  ...STARTING_PROJECTS.map((project) => [project.name, {
    title: project.enquiryTitle,
    description: "Tell us about your workload and timeline. We will confirm whether the project fits your needs before agreeing the scope.",
    prompt: project.enquiryPrompt,
  }] as const),
  ["AWS Cost Optimization Audit", awsCopy],
  ["Reduce cloud costs", awsCopy],
  ["AWS application migration", {
    title: "Discuss your move to AWS.",
    description: "Tell us what your application runs on today and what needs to move. We will agree the work, checks and responsibilities before quoting the project.",
    prompt: "What does your application run on today? Tell us about its database and file storage, your deadline and any limits on downtime. A short outline is enough. Please leave credentials and customer data out.",
  }],
  ["Improve deployment speed", {
    title: "Discuss your deployment pipeline.",
    description: "Tell us what makes releases slow or unreliable. We will help you identify a practical first step for your team.",
    prompt: "How do you deploy today, where do releases get delayed or fail, and what would a better release process look like?",
  }],
  ["Scale Kubernetes reliably", {
    title: "Discuss your Kubernetes reliability.",
    description: "Tell us how your workloads respond to demand and where reliability needs to improve. We will help you decide what to review first.",
    prompt: "What happens when demand changes? Share your main scaling or reliability concern, what you have tried, and the outcome you need.",
  }],
  ["DevOps consulting", {
    title: "Discuss your DevOps needs.",
    description: "Tell us where infrastructure or delivery is slowing your team down. We will help you define a focused next step.",
    prompt: "What does your team run today, what keeps getting in the way, and what would you like to improve first?",
  }],
  ["Agency cloud delivery", {
    title: "Discuss your client project.",
    description: "Tell us which part of the cloud or release work your agency needs help delivering. We will agree the responsibilities and scope with your team.",
    prompt: "What is your agency delivering, which infrastructure work needs help, and what is your timeline? An outline of the application and current setup is enough. Please leave credentials and customer data out.",
  }],
]);

const quickProjects = [
  { label: "AWS review", value: "AWS Infrastructure Review" },
  { label: "AWS pipeline", value: "CI/CD Pipeline Setup" },
  { label: "AWS Terraform", value: "Terraform AWS Foundation" },
  { label: "AWS migration", value: "AWS application migration" },
];

const Contact = ({ standalone = false }: { standalone?: boolean }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [projectType, setProjectType] = useState<string | null>(null);
  const submitting = useRef(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const startedAt = useRef(Date.now());
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const { cloud: initialCloud, project: defaultProjectType } = enquirySelection(searchParams);
  const [cloud, setCloud] = useState<Cloud | "">("");
  const customCloud = cloud && cloud !== "aws";
  const provider = cloud === "azure" || cloud === "gcp" ? cloudNames[cloud] : "";
  const availableProjects = PROJECT_TYPES.filter(type => !customCloud || !awsOnly(type));
  const projectTypeRef = useRef<HTMLSelectElement>(null);
  const copy = projectType === "Reduce cloud costs" && cloud !== "aws" ? {
    title: provider ? "Discuss your " + provider + " costs." : "Discuss your cloud costs.",
    description: "Tell us what changed on your bill. We’ll agree what to review and confirm the price before we start.",
    prompt: "Which services account for the increase, and when did you first notice it? Please leave out account details and credentials.",
  } : serviceCopy.get(projectType);
  const selectedProject = STARTING_PROJECTS.find((project) => project.name === projectType);
  const Heading = standalone ? "h1" : "h2";
  const Subheading = standalone ? "h2" : "h3";

  // The static contact HTML has no query string; apply service copy after hydration.
  useEffect(() => {
    setProjectType(defaultProjectType);
    setCloud(initialCloud);
  }, [defaultProjectType, initialCloud]);

  function chooseCloud(value: string) {
    const next = cloudValue(value) ?? "";
    setCloud(next);
    if (next !== "aws" && projectType && awsOnly(projectType)) setProjectType("");
  }

  function chooseProject(value: string) {
    setProjectType(value);
    if (awsOnly(value)) setCloud("aws");
  }

  useEffect(() => {
    if (submitted) successRef.current?.focus();
    else if (error) feedbackRef.current?.focus();
  }, [submitted, error]);

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleFormStart = () => {
    if (started) return;
    setStarted(true);
    trackEvent("Lead Form Started", {
      page: location.pathname,
      cloud,
      focus: projectTypeRef.current?.value || "Not specified",
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || (TURNSTILE_SITE_KEY && !turnstileToken)) return;
    submitting.current = true;
    setLoading(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const projectType = String(formData.get("projectType") || "");

    const data = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      company: String(formData.get("company") || ""),
      projectType,
      cloud: cloud || undefined,
      message: String(formData.get("message") || ""),
      source: `${location.pathname}${location.search}`,
      website: String(formData.get("website") || ""),
      startedAt: startedAt.current,
      turnstileToken,
    };

    let failureMessage = "";
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        if (response.status === 429) {
          failureMessage = "Please wait a few minutes before trying again.";
        } else if (response.status === 400 && result?.code === "verification_failed") {
          failureMessage = "Please complete the security check below, then try again. Your details are still here.";
        } else if (response.status === 400) {
          failureMessage = "Please check your name, email and message, then try again. Your details are still here.";
        } else {
          failureMessage = "We couldn’t confirm your message was received. Please try again in a moment, or email us directly.";
        }
      } else {
        setSubmitted(true);
        trackEvent("Lead Form Submitted", {
          page: location.pathname,
          cloud,
          focus: projectType || "Not specified",
        });
        form.reset();
      }
    } catch {
      failureMessage = "We couldn’t confirm your message was received. Check your connection and try again, or email us directly.";
    } finally {
      // Verification tokens are single-use, including when delivery fails afterwards.
      setTurnstileToken("");
      setTurnstileKey((key) => key + 1);
      setLoading(false);
      submitting.current = false;
    }
    if (failureMessage) {
      setError(failureMessage);
      trackEvent("Lead Form Error", {
        page: location.pathname,
        cloud,
        focus: projectType || "Not specified",
      });
    }
  };

  const fieldClass = "enquiry-input";

  return (
    <section id="contact" className={`contact-section enquiry-section ${standalone ? "enquiry-standalone" : "enquiry-embedded"}`}>
      <div className="site-container enquiry-layout">
        <div className="enquiry-introduction">
          <p className="section-kicker">Start a conversation</p>
          <Heading>{copy?.title ?? (provider ? "Discuss your " + provider + " project." : "Talk with a DevOps and cloud engineer.")}</Heading>
          <p className="enquiry-lead">{copy?.description ?? "Tell us what you are building, what is getting in the way and where you need an extra pair of hands."}</p>
          {selectedProject && (
            <div className="enquiry-scope">
              <p className="enquiry-small-label">Your starting point</p>
              <div className="enquiry-scope-heading"><Subheading>{selectedProject.name}</Subheading><strong>{selectedProject.price}</strong></div>
              <p>{selectedProject.scope}</p>
              <p>{selectedProject.days} business days after agreed access and inputs. Taxes, cloud and CI usage, and licenses are additional.</p>
              <a href={`/services#${selectedProject.focus}`} target="_blank" rel="noopener noreferrer">Read the scope and exclusions <ArrowUpRightIcon size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          )}
          {projectType === "AWS application migration" && <p className="enquiry-migration-note">Migration has its own agreed scope, fee and timeline. Database work, the switch to AWS and ongoing support are not included in the fixed-price starting projects.</p>}
          <EnquiryProof projectType={projectType ?? ""} standalone={standalone} cloud={cloud} />
        </div>

        <div className="enquiry-sheet">
          {submitted ? (
            <div className="enquiry-success">
              <CheckCircle2 size={56} weight="light" aria-hidden="true" />
              <Subheading ref={successRef} tabIndex={-1}>Thanks. We received your message.</Subheading>
              <p>We will review the details and get back to you within one business day.</p>
              <Link to="/portfolio/cloud-operations" className="underlined-link">Explore our engineering work <ArrowUpRightIcon size={18} aria-hidden="true" /></Link>
            </div>
          ) : (
            <form name="lead-form" onFocus={handleFormStart} onSubmit={handleSubmit} aria-busy={loading}>
              <div className="enquiry-form-heading"><Subheading>Your project brief</Subheading><p>Name, email and message are required.</p></div>
              <fieldset className="enquiry-group">
                <legend><span>01</span>What can we help with?</legend>
                <label htmlFor="enquiry-cloud">Cloud provider <span className="enquiry-optional">Optional</span></label>
                <select id="enquiry-cloud" name="cloud" className="enquiry-input enquiry-cloud" value={cloud} onChange={event => chooseCloud(event.target.value)}>
                  <option value="">Choose a cloud</option>
                  {CLOUDS.map(key => <option key={key} value={key}>{cloudNames[key]}</option>)}
                </select>
                <div className="enquiry-project-shortcuts" role="group" aria-label="Choose a starting project">
                  {(customCloud ? [
                    { label: "Cost review", value: "Reduce cloud costs" },
                    { label: "Release pipeline", value: "Improve deployment speed" },
                    { label: "Terraform setup", value: "Terraform infrastructure" },
                    { label: "Migration", value: "Cloud migration" },
                  ] : quickProjects).map((project) => <button key={project.value} type="button" aria-pressed={projectType === project.value} onClick={() => chooseProject(project.value)}>{project.label}<ArrowUpRightIcon size={15} aria-hidden="true" /></button>)}
                </div>
                <label htmlFor="enquiry-project">Project or priority <span className="enquiry-optional">Optional</span></label>
                <select id="enquiry-project" ref={projectTypeRef} name="projectType" value={projectType ?? defaultProjectType} onChange={(event) => chooseProject(event.target.value)} className={fieldClass}>
                  <option value="" disabled>Choose a project or priority</option>
                  {availableProjects.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
                <div className="enquiry-message-field">
                  <label htmlFor="enquiry-message">Tell us about the work</label>
                  <p id="enquiry-guidance" className="enquiry-guidance">{copy?.prompt ?? "Share the challenge, the outcome you need and your timeline, if you have one."}</p>
                  <textarea id="enquiry-message" name="message" aria-describedby="enquiry-guidance" placeholder="A short description is enough to start." rows={5} minLength={10} maxLength={3000} required className={fieldClass} />
                </div>
              </fieldset>

              <fieldset className="enquiry-group">
                <legend><span>02</span>How can we reach you?</legend>
                <div className="enquiry-fields">
                  <label>Your name<input name="name" type="text" autoComplete="name" placeholder="First and last name" minLength={2} maxLength={80} required className={fieldClass} /></label>
                  <label>Work email<input name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required className={fieldClass} /></label>
                  <label className="enquiry-company">Company <span className="enquiry-optional">Optional</span><input name="company" type="text" autoComplete="organization" placeholder="Company or team name" maxLength={120} className={fieldClass} /></label>
                </div>
              </fieldset>

              <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">Website<input name="website" type="text" autoComplete="off" tabIndex={-1} maxLength={200} /></label>
              {error && <div ref={feedbackRef} tabIndex={-1} className="enquiry-error" role="alert"><p>{error}</p><a href="mailto:sales@anrotex.com" data-contact-source="enquiry-recovery">Email sales@anrotex.com <ArrowUpRightIcon size={15} aria-hidden="true" /></a></div>}
              <TurnstileWidget key={turnstileKey} onTokenChange={handleTurnstileToken} />
              <div className="enquiry-send">
                <p>We use your details to reply to this enquiry. Read our <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy<span className="sr-only"> (opens in a new tab)</span></Link>.</p>
                <button type="submit" disabled={loading || Boolean(TURNSTILE_SITE_KEY && !turnstileToken)}>{loading ? "Sending your enquiry…" : "Send your enquiry"}<span>{loading ? <span className="enquiry-sending" aria-hidden="true" /> : <ArrowUpRightIcon size={24} aria-hidden="true" />}</span></button>
                <p className="enquiry-reassurance"><LockKeyhole size={14} aria-hidden="true" />No obligation. Reply within one business day.</p>
              </div>
            </form>
          )}
        </div>
        <div className="enquiry-followup">
          <div className="enquiry-next">
            <Subheading>A clear next step.</Subheading>
            <ol>
              <li><span>01</span><div><strong>An engineer reads your message.</strong><p>We reply within one business day.</p></div></li>
              <li><span>02</span><div><strong>We talk through the work.</strong><p>A free 30-minute call to understand your priorities.</p></div></li>
              <li><span>03</span><div><strong>You decide how to proceed.</strong><p>Discuss the scope before committing. No obligation.</p></div></li>
            </ol>
          </div>
          <a className="enquiry-email" href="mailto:sales@anrotex.com" data-contact-source="enquiry-email"><Mail size={20} aria-hidden="true" /><span>Prefer email?<strong>sales@anrotex.com</strong></span><ArrowUpRightIcon size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
