import Image from "next/image";
import Link from "next/link";
import ContactForm from "./contact-form";

const features: {
  icon: "bolt" | "thumb" | "sliders";
  title: string;
  description: string;
}[] = [
  {
    icon: "bolt",
    title: "Lightning-fast setup",
    description:
      "Launch production-ready pages in minutes with prebuilt components.",
  },
  {
    icon: "thumb",
    title: "Pixel perfect",
    description: "Modern Figma-driven UI that translates to exact code.",
  },
  {
    icon: "sliders",
    title: "Highly customizable",
    description: "Tailwind utility-first classes make customization trivial.",
  },
];

const testimonials = [
  {
    name: "Sophia Carter",
    handle: "@sophiacodes",
    initials: "SC",
    quote:
      "This SaaS app has completely streamlined our onboarding process. What used to take hours now takes minutes!",
  },
  {
    name: "Ethan Walker",
    handle: "@ethanwrites",
    initials: "EW",
    quote:
      "We’ve tried several tools, but nothing comes close in terms of speed and simplicity. Absolute game-changer.",
  },
  {
    name: "Maya Patel",
    handle: "@mayapatel",
    initials: "MP",
    quote:
      "The automation features alone have saved our team countless hours every week. Worth every penny.",
  },
  {
    name: "Liam Brooks",
    handle: "@liambrooks",
    initials: "LB",
    quote:
      "Setup was ridiculously easy. Within 10 minutes, we were running live and onboarding our first customers.",
  },
];

const plans = [
  {
    name: "Basic",
    price: "$29",
    features: [
      "Access to all basic courses",
      "Community support",
      "10 practice projects",
      "Course completion certificate",
      "Basic code review",
    ],
  },
  {
    name: "Pro",
    price: "$79",
    featured: true,
    features: [
      "Access to all Pro courses",
      "Priority community support",
      "30 practice projects",
      "Course completion certificate",
      "Advance code review",
      "1-on-1 mentoring sessions",
      "Job assistance",
    ],
  },
  {
    name: "Enterprise",
    price: "$199",
    features: [
      "Access to all courses",
      "Dedicated support",
      "Unlimited projects",
      "Course completion certificate",
      "Premium code review",
    ],
  },
];

function Icon({
  name,
  className,
}: {
  name: "bolt" | "thumb" | "sliders" | "check" | "arrow" | "play" | "mail";
  className?: string;
}) {
  const paths = {
    bolt: <path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z" />,
    thumb: (
      <path d="M7 10v12H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3Zm0 0 5-8a4 4 0 0 1 2 4l-1 4h6a3 3 0 0 1 3 4l-2 7a3 3 0 0 1-3 2H7" />
    ),
    sliders: (
      <>
        <path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3" />
        <path d="M2 14h4m4-6h4m4 8h4" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
    play: <path d="m8 5 12 7-12 7V5Z" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function TestimonialRow({
  reverse = false,
}: {
  reverse?: boolean;
}) {
  const items = [...testimonials, ...testimonials];

  return (
    <div className="marquee-window">
      <div className={`marquee-track${reverse ? " marquee-track-reverse" : ""}`}>
        {items.map((testimonial, index) => (
          <article
            className="testimonial-card"
            key={`${testimonial.handle}-${index}`}
            aria-hidden={index >= testimonials.length}
          >
            <div className="testimonial-person">
              <span className={`avatar avatar-${testimonial.initials}`}>
                {testimonial.initials}
              </span>
              <span>
                <strong>{testimonial.name}</strong>
                <small>{testimonial.handle}</small>
              </span>
            </div>
            <p>{testimonial.quote}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <a className="brand" href="#home" aria-label="Pixels home">
            <Image src="/logo.svg" alt="pixels" width={104} height={34} priority />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#pricing">Pricing</a>
            <Link href="/about">About</Link>
            <a href="#contact">Contact</a>
            <Link href="/workflow-automation">Workflow Automation</Link>
            <Link href="/team-collaboration">Team Collaboration</Link>
          </nav>
          <a className="button button-small nav-cta" href="#pricing">
            Start free trial
          </a>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="Mobile navigation">
              <a href="#home">Home</a>
              <a href="#features">Features</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#pricing">Pricing</a>
              <Link href="/about">About</Link>
              <a href="#contact">Contact</a>
              <Link href="/workflow-automation">Workflow Automation</Link>
              <Link href="/team-collaboration">Team Collaboration</Link>
            </nav>
          </details>
        </div>
      </header>

      <main>
        <section className="hero section-gutter" id="home">
          <div className="hero-glow" aria-hidden="true" />
          <a className="announcement" href="#pricing">
            <span className="new-badge">NEW</span>
            <span>Try 30 days free trial option</span>
            <span className="announcement-arrow" aria-hidden="true">
              ›
            </span>
          </a>
          <h1>
            Free template to start
            <br className="desktop-break" /> your{" "}
            <span className="move-gradient">Next.js site.</span>
          </h1>
          <p className="hero-copy">
            No complexity. No noise. Just clean, reliable automation to boost
            your team’s efficiency.
          </p>
          <div className="hero-actions">
            <a className="button" href="#pricing">
              Get started
            </a>
            <a className="button button-outline" href="#features">
              <Icon name="play" className="icon-small" />
              Watch demo
            </a>
          </div>
          <ul className="trust-list" aria-label="Trial details">
            <li>
              <Icon name="check" />
              No credit card
            </li>
            <li>
              <Icon name="check" />
              30 days free trial
            </li>
            <li>
              <Icon name="check" />
              Setup in 10 minutes
            </li>
          </ul>
          <div className="hero-visual">
            <Image
              src="/hero-section-showcase.png"
              alt="Preview of a polished product landing page"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
        </section>

        <section className="features-section section-gutter" id="features">
          <SectionHeading
            label="Features"
            title="What you get"
            description="Components, patterns and pages — everything you need to ship."
          />
          <div className="feature-cards">
            {features.map((feature, index) => (
              <article
                className={`feature-card${index === 1 ? " feature-card-highlight" : ""}`}
                key={feature.title}
              >
                <Icon name={feature.icon} className="feature-icon" />
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>

          <div className="feature-showcase">
            <div className="showcase-glow" aria-hidden="true" />
            <p className="showcase-lead">
              PrebuiltUI helps you build faster by transforming your design
              vision into fully functional, production-ready UI components.
            </p>
            <div className="showcase-grid">
              <div className="showcase-main-image">
                <Image
                  src="/features-showcase-1.png"
                  alt="A team collaborating with a product analytics overlay"
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                />
              </div>
              <div className="showcase-side">
                <div className="showcase-chart">
                  <Image
                    src="/features-showcase-2.png"
                    alt="Monthly invoice analytics chart"
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
                <h3>Better design with highest revenue and profits</h3>
                <p>
                  PrebuiltUI empowers you to build beautifully and scale
                  effortlessly.
                </p>
                <a className="text-link" href="#pricing">
                  Learn more about the product <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="testimonials-section section-gutter"
          id="testimonials"
        >
          <SectionHeading
            label="Testimonials"
            title="Don’t just take our words"
            description="Hear what our users say about us. We’re always looking for ways to improve. If you have a positive experience with us, leave a review."
          />
          <div className="testimonial-marquee">
            <TestimonialRow />
            <TestimonialRow reverse />
          </div>
        </section>

        <section className="pricing-section section-gutter" id="pricing">
          <SectionHeading
            label="Pricing"
            title="Our Pricing Plans"
            description="Flexible pricing options designed to meet your needs — whether you’re just getting started or scaling up."
          />
          <div className="pricing-cards">
            {plans.map((plan) => (
              <article
                className={`pricing-card${plan.featured ? " pricing-card-featured" : ""}`}
                key={plan.name}
              >
                {plan.featured && <span className="popular-badge">Most Popular</span>}
                <h3>{plan.name}</h3>
                <p className="price">
                  {plan.price}
                  <span>/month</span>
                </p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Icon name="check" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  className={`button pricing-button${plan.featured ? " pricing-button-featured" : ""}`}
                  href="#contact"
                >
                  Get Started
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-gutter" id="contact">
          <SectionHeading
            label="Contact"
            title="Reach out to us"
            description="Ready to grow your brand? Let’s connect and build something exceptional together."
          />
          <ContactForm />
        </section>

        <section className="cta-banner section-gutter">
          <div>
            <h2>Ready to try-out this app?</h2>
            <p>Your next favourite tool is just one click away.</p>
          </div>
          <a className="button cta-button" href="#pricing">
            Get Started
          </a>
        </section>
      </main>

      <footer className="site-footer section-gutter">
        <div className="footer-main">
          <a href="#home" aria-label="Pixels home">
            <Image
              src="/footer-logo.svg"
              alt="pixels"
              width={38}
              height={34}
            />
          </a>
          <div className="footer-links">
            <div>
              <h2>Product</h2>
              <a href="#home">Home</a>
              <a href="#features">Support</a>
              <a href="#pricing">Pricing</a>
              <a href="#contact">Affiliate</a>
              <Link href="/workflow-automation">Workflow Automation</Link>
              <Link href="/team-collaboration">Team Collaboration</Link>
            </div>
            <div>
              <h2>Resources</h2>
              <Link href="/about">Company</Link>
              <a href="#features">Blogs</a>
              <a href="#testimonials">Community</a>
              <a href="#contact">Careers</a>
              <Link href="/about">About us</Link>
            </div>
            <div>
              <h2>Legal</h2>
              <a href="#contact">Privacy</a>
              <a href="#contact">Terms</a>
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
