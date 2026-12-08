import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Pixels — Simpler digital creation for everyone",
  description:
    "Learn how Pixels helps modern teams simplify digital creation and everyday workflows through thoughtful design and accessible technology.",
};

const principles = [
  {
    number: "01",
    title: "Simplicity First",
    description: "Keep every experience clear and easy to understand.",
  },
  {
    number: "02",
    title: "Innovation Always",
    description: "Continuously explore better ways to solve problems.",
  },
  {
    number: "03",
    title: "People Matter",
    description: "Build around the needs of the people using our platform.",
  },
  {
    number: "04",
    title: "Quality in Every Detail",
    description: "Deliver experiences that feel reliable and purposeful.",
  },
];

const differences = [
  {
    number: "01",
    title: "User-Focused Experience",
    description:
      "Every interaction is designed to feel natural, intuitive, and straightforward.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Flexible by Design",
    description:
      "Adapt the platform to your workflow and make it work the way your team needs.",
    icon: "◇",
  },
  {
    number: "03",
    title: "Built for Productivity",
    description:
      "Spend less time dealing with complicated processes and more time moving projects forward.",
    icon: "↗",
  },
  {
    number: "04",
    title: "Reliable Solutions",
    description:
      "Work with tools designed to support consistent experiences as your needs evolve.",
    icon: "◈",
  },
  {
    number: "05",
    title: "Continuous Improvement",
    description:
      "We believe great products never stop growing. We're always looking for opportunities to make things better.",
    icon: "✳",
  },
];

export default function AboutPage() {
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
            <Link className="active-nav-link" href="/about" aria-current="page">
              About
            </Link>
            <Link href="/contact">Contact</Link>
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
              <Link href="/contact">Contact</Link>
              <Link href="/team-collaboration">Team Collaboration</Link>
            </nav>
          </details>
        </div>
      </header>

      <main className="about-page">
        <section className="about-hero section-gutter">
          <div className="about-hero-glow" aria-hidden="true" />
          <div className="about-hero-content">
            <span className="section-label">ABOUT PIXELS</span>
            <h1>
              Simplifying the Way Teams{" "}
              <span className="move-gradient">Build, Create, and Grow.</span>
            </h1>
            <p>
              Pixels is built around one simple idea: great digital experiences
              should be easier to create. We bring together thoughtful design,
              powerful tools, and practical solutions that help individuals
              and teams turn ideas into meaningful digital products.
            </p>
            <ul className="about-proof-points">
              <li>Built for modern digital teams</li>
              <li>Designed for simplicity and flexibility</li>
              <li>Focused on productivity and progress</li>
            </ul>
            <Link className="button" href="/#features">
              Explore Our Platform <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="about-hero-art" aria-hidden="true">
            <div className="about-orbit about-orbit-one" />
            <div className="about-orbit about-orbit-two" />
            <div className="about-art-core">
              <span className="about-art-mark">P</span>
              <span className="about-art-caption">Ideas into impact</span>
            </div>
            <span className="about-art-note about-art-note-top">
              Thoughtful by design
            </span>
            <span className="about-art-note about-art-note-bottom">
              Made to move you forward <span>↗</span>
            </span>
          </div>
        </section>

        <section className="about-story section-gutter">
          <div className="about-story-heading">
            <span className="section-label">OUR STORY</span>
            <h2>Making Digital Creation Simpler for Everyone.</h2>
          </div>
          <div className="about-story-copy">
            <p>
              We believe building something great shouldn&apos;t require
              navigating unnecessary complexity. Too often, teams spend more
              time managing tools and processes than focusing on the work that
              truly matters.
            </p>
            <p>
              That&apos;s why Pixels was created — to make digital workflows
              more accessible, organized, and efficient.
            </p>
            <p>
              Our journey is driven by a passion for better design, smarter
              technology, and solutions that solve real problems. Every feature
              and experience is shaped around helping people work with greater
              clarity and confidence.
            </p>
            <div className="about-story-highlight">
              <span aria-hidden="true">✳</span>
              Less complexity. More possibilities.
            </div>
          </div>
        </section>

        <section className="about-drivers section-gutter">
          <div className="about-section-intro">
            <span className="section-label">WHAT DRIVES US</span>
            <h2>Technology Should Empower, Not Complicate.</h2>
            <p>
              Great technology gives people more room to do their best work.
              That belief shapes both the solutions we make and the future we
              want to help create.
            </p>
          </div>
          <div className="mission-vision-grid">
            <article className="mission-card">
              <span className="about-card-kicker">01 / OUR MISSION</span>
              <h3>Make everyday work feel easier.</h3>
              <p>
                To make digital creation and everyday workflows simpler through
                accessible technology, intuitive experiences, and thoughtfully
                designed solutions that help teams achieve more.
              </p>
              <span className="mission-card-mark" aria-hidden="true">
                ✳
              </span>
            </article>
            <article className="mission-card vision-card">
              <span className="about-card-kicker">02 / OUR VISION</span>
              <h3>A world where good ideas move faster.</h3>
              <p>
                To create a digital environment where businesses, creators, and
                growing teams can work smarter, move faster, and bring their
                best ideas to life without unnecessary barriers.
              </p>
              <span className="mission-card-mark" aria-hidden="true">
                ↗
              </span>
            </article>
          </div>
          <div className="principles-block">
            <div className="principles-heading">
              <span className="about-card-kicker">THE PRINCIPLES WE BUILD ON</span>
              <p>Our values show up in the details, every day.</p>
            </div>
            <div className="principles-grid">
              {principles.map((principle) => (
                <article className="principle-item" key={principle.number}>
                  <span>{principle.number}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-difference section-gutter">
          <div className="about-section-intro">
            <span className="section-label">THE PIXELS DIFFERENCE</span>
            <h2>Thoughtfully Built for the Way You Work.</h2>
            <p>
              We combine practical functionality with a clean, user-focused
              approach to help make everyday digital tasks easier.
            </p>
          </div>
          <div className="difference-grid">
            {differences.map((difference) => (
              <article className="difference-card" key={difference.number}>
                <div className="difference-card-top">
                  <span className="difference-icon" aria-hidden="true">
                    {difference.icon}
                  </span>
                  <span className="difference-number">{difference.number}</span>
                </div>
                <h3>{difference.title}</h3>
                <p>{difference.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-cta section-gutter">
          <span className="about-card-kicker">LET&apos;S BUILD SOMETHING BETTER</span>
          <h2>Your Next Great Idea Starts with Pixels.</h2>
          <p>
            Whether you&apos;re exploring new possibilities or looking for a
            smarter way to manage your workflow, Pixels is here to help you
            take the next step.
          </p>
          <p className="about-cta-support">
            Discover a simpler approach to digital productivity and see
            what&apos;s possible when everything works together.
          </p>
          <div className="about-cta-actions">
            <Link className="button about-cta-primary" href="/#pricing">
              Start Your Free Trial
            </Link>
            <Link className="button button-outline" href="/contact">
              Contact Our Team
            </Link>
          </div>
          <span className="about-cta-footnote">
            No unnecessary complexity. Just a better way to move forward.
          </span>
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
              <Link href="/#contact">Privacy</Link>
              <Link href="/#contact">Terms</Link>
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
