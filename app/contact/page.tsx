import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ContactForm from "../contact-form";

export const metadata: Metadata = {
  title: "Contact Pixels — Let’s start a conversation",
  description:
    "Get in touch with the Pixels team about the platform, plans, or your next project.",
};

const topics = [
  {
    number: "01",
    title: "A question about Pixels?",
    description: "Tell us what you’re trying to build or where you need a hand.",
  },
  {
    number: "02",
    title: "Finding the right plan?",
    description: "Share what your team needs and we’ll help you explore your options.",
  },
  {
    number: "03",
    title: "Something else?",
    description: "Partnership ideas, feedback, or anything else—there’s room for it here.",
  },
];

export default function ContactPage() {
  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <Link className="brand" href="/" aria-label="Pixels home">
            <Image src="/logo.svg" alt="pixels" width={104} height={34} priority />
          </Link>
          <nav className="desktop-nav workflow-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/#features">Features</Link>
            <Link href="/#testimonials">Testimonials</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <Link className="active-nav-link" href="/contact" aria-current="page">
              Contact
            </Link>
            <Link href="/team-collaboration">Team Collaboration</Link>
          </nav>
          <Link className="button button-small nav-cta" href="/#pricing">
            Start free trial
          </Link>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="Mobile navigation">
              <Link href="/">Home</Link>
              <Link href="/#features">Features</Link>
              <Link href="/#testimonials">Testimonials</Link>
              <Link href="/#pricing">Pricing</Link>
              <Link href="/about">About</Link>
              <Link href="/contact" aria-current="page">
                Contact
              </Link>
              <Link href="/team-collaboration">Team Collaboration</Link>
            </nav>
          </details>
        </div>
      </header>

      <main className="contact-page">
        <section className="contact-hero section-gutter">
          <div className="contact-hero-glow" aria-hidden="true" />
          <span className="section-label">CONTACT US</span>
          <h1>
            Let’s start a <span className="move-gradient">conversation.</span>
          </h1>
          <p>
            Have a question, an idea, or a project in mind? Tell us a little
            about it and we’ll help you find the right next step.
          </p>
        </section>

        <section className="contact-content section-gutter" aria-label="Get in touch">
          <aside className="contact-intro-card">
            <span className="contact-card-kicker">A GOOD PLACE TO START</span>
            <h2>How can we help?</h2>
            <p>
              Every great collaboration starts with a conversation. Pick a
              topic or simply tell us what’s on your mind.
            </p>
            <div className="contact-topics">
              {topics.map((topic) => (
                <article className="contact-topic" key={topic.number}>
                  <span>{topic.number}</span>
                  <div>
                    <h3>{topic.title}</h3>
                    <p>{topic.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="contact-note">
              <span aria-hidden="true">✳</span>
              <p>
                This page is part of a demo template. The form preview does not
                send messages to an inbox.
              </p>
            </div>
          </aside>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <span className="contact-card-kicker">SEND A MESSAGE</span>
              <h2>Tell us what you need.</h2>
              <p>Fill in the details below and we’ll take it from there.</p>
            </div>
            <ContactForm />
          </div>
        </section>

        <section className="contact-next-step section-gutter">
          <div>
            <span className="contact-card-kicker">GET TO KNOW PIXELS</span>
            <h2>Want to explore before you reach out?</h2>
            <p>Take a look around and see what you can create with Pixels.</p>
          </div>
          <div className="contact-next-actions">
            <Link className="button" href="/#features">
              Explore features <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-outline" href="/about">
              About Pixels
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer section-gutter">
        <div className="footer-main">
          <Link href="/" aria-label="Pixels home">
            <Image src="/footer-logo.svg" alt="pixels" width={38} height={34} />
          </Link>
          <div className="footer-links">
            <div>
              <h2>Product</h2>
              <Link href="/">Home</Link>
              <Link href="/team-collaboration">Team Collaboration</Link>
              <Link href="/#features">Features</Link>
              <Link href="/#pricing">Pricing</Link>
            </div>
            <div>
              <h2>Company</h2>
              <Link href="/about">About us</Link>
              <Link href="/#testimonials">Testimonials</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <h2>Legal</h2>
              <Link href="/contact">Privacy</Link>
              <Link href="/contact">Terms</Link>
            </div>
          </div>
        </div>
        <div className="footer-aside">
          <p>Making every customer feel valued—no matter the size of your audience.</p>
          <div className="social-links" aria-label="Social links">
            <a href="https://dribbble.com/prebuiltui" aria-label="Dribbble">
              Dr
            </a>
            <a
              href="https://www.linkedin.com/company/prebuiltui"
              aria-label="LinkedIn"
            >
              in
            </a>
            <a href="https://x.com/prebuiltui" aria-label="X">
              𝕏
            </a>
            <a href="https://www.youtube.com/@prebuiltui" aria-label="YouTube">
              ▶
            </a>
          </div>
          <p className="copyright">
            © 2026 <a href="https://prebuiltui.com/">PrebuiltUI</a>
          </p>
        </div>
      </footer>
    </>
  );
}
