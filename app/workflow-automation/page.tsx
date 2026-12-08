import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workflow Automation for Productive Teams | Pixels",
  description:
    "Bring everyday work together with Pixels. Organize tasks, streamline workflows, and help your team spend less time on busywork and more time making progress.",
  keywords: [
    "workflow automation",
    "workflow management",
    "team productivity",
    "task management",
    "business process management",
  ],
  openGraph: {
    title: "Workflow Automation for Productive Teams | Pixels",
    description:
      "Simplify everyday work, organize team tasks, and build better workflows with Pixels.",
    type: "website",
  },
};

const challenges = [
  {
    number: "01",
    title: "Repetitive Daily Tasks",
    description:
      "Teams spend valuable time completing the same routine activities instead of focusing on important projects and business goals.",
  },
  {
    number: "02",
    title: "Disconnected Workflows",
    description:
      "Switching between different platforms and tools makes it difficult to maintain a clear overview of projects, tasks, and priorities.",
  },
  {
    number: "03",
    title: "Limited Visibility",
    description:
      "Without organized workflows, understanding progress, identifying delays, and keeping everyone aligned becomes increasingly difficult.",
  },
  {
    number: "04",
    title: "Growing Complexity",
    description:
      "As businesses expand, managing more responsibilities with the same manual processes creates additional pressure on teams.",
  },
];

const features = [
  {
    number: "01",
    title: "Intelligent Workflow Management",
    description:
      "Organize daily operations with structured workflows that make it easier to manage tasks, monitor activities, and keep projects moving.",
  },
  {
    number: "02",
    title: "Automated Task Processes",
    description:
      "Reduce repetitive manual activities with efficient processes that give your team more time for important responsibilities.",
  },
  {
    number: "03",
    title: "Real-Time Progress Tracking",
    description:
      "See what's completed, what's in progress, and what needs attention with clear, organized progress updates.",
  },
  {
    number: "04",
    title: "Team Collaboration",
    description:
      "Bring people and responsibilities together. Improve communication, coordinate activities, and help everyone stay aligned.",
  },
  {
    number: "05",
    title: "Performance Insights",
    description:
      "Understand how your workflows are performing with accessible insights and organized activity information.",
  },
  {
    number: "06",
    title: "Flexible Customization",
    description:
      "Adapt workflows and organize processes to fit your team's needs and preferred way of working.",
  },
];

const benefits = [
  {
    title: "More Time for Important Work",
    description:
      "Reduce effort spent on repetitive activities and focus on projects that create real value.",
  },
  {
    title: "Better Team Coordination",
    description:
      "Give everyone a clearer understanding of responsibilities, priorities, and ongoing activities.",
  },
  {
    title: "Organized Daily Operations",
    description:
      "Bring scattered tasks into a structured environment where work is easier to understand and manage.",
  },
  {
    title: "Greater Workflow Visibility",
    description:
      "Track progress and identify areas that need attention before they become bigger challenges.",
  },
  {
    title: "Room to Scale",
    description:
      "Build flexible processes that can evolve alongside your team's responsibilities and business needs.",
  },
  {
    title: "Consistent Working Experience",
    description:
      "Create a predictable approach to everyday tasks with organized processes and clearly defined workflows.",
  },
];

const useCases = [
  {
    title: "Startups and Small Businesses",
    description:
      "Keep daily activities organized while building processes that support growth. Spend less time managing operations and more time developing your ideas.",
  },
  {
    title: "Marketing Teams",
    description:
      "Coordinate campaigns, manage creative activities, track deliverables, and keep projects moving with a clearer workflow.",
  },
  {
    title: "Project Managers",
    description:
      "Organize responsibilities, monitor project progress, manage priorities, and maintain visibility across ongoing activities.",
  },
  {
    title: "Growing Organizations",
    description:
      "Create structured processes that help different teams stay connected and manage increasing workloads more effectively.",
  },
  {
    title: "Independent Professionals",
    description:
      "Bring personal projects, daily responsibilities, and important tasks together in one organized working environment.",
  },
];

const advantages = [
  {
    title: "Simple by Nature",
    description:
      "Enjoy a clean, intuitive experience without unnecessary complexity or confusing processes.",
  },
  {
    title: "Flexible for Every Team",
    description:
      "Create an organized working environment that adapts to your needs and preferred processes.",
  },
  {
    title: "Focused on Real Productivity",
    description:
      "Use practical capabilities that support everyday work instead of adding distractions.",
  },
  {
    title: "Designed for Continuous Improvement",
    description:
      "Build better habits, refine your processes, and discover new opportunities to improve.",
  },
  {
    title: "A Consistent Experience",
    description:
      "Keep everyday activities organized with a unified approach to managing work and responsibilities.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="workflow-heading">
      <span className="section-label">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function WorkflowDashboard() {
  return (
    <div className="workflow-dashboard" aria-label="Pixels workflow dashboard preview">
      <div className="dashboard-sidebar">
        <div className="dashboard-mark">
          <span />
          <span />
          <span />
          <span />
        </div>
        <span className="dashboard-side-active" />
        <span />
        <span />
        <span />
      </div>
      <div className="dashboard-main">
        <div className="dashboard-topbar">
          <span className="dashboard-breadcrumb">Workspace / Overview</span>
          <div className="dashboard-avatars" aria-label="Four team members">
            <span>AJ</span>
            <span>MK</span>
            <span>SL</span>
            <b>+2</b>
          </div>
        </div>
        <div className="dashboard-title-row">
          <div>
            <p className="dashboard-kicker">TEAM ACTIVITY OVERVIEW</p>
            <h2>Your workflow at a glance</h2>
          </div>
          <span className="dashboard-period">This week⌄</span>
        </div>
        <div className="dashboard-stats">
          <article>
            <span>Tasks completed</span>
            <strong>28 <small>+12%</small></strong>
            <div className="dashboard-sparkline sparkline-pink" />
          </article>
          <article>
            <span>In progress</span>
            <strong>12 <small>On track</small></strong>
            <div className="dashboard-sparkline sparkline-blue" />
          </article>
          <article>
            <span>Team productivity</span>
            <strong>94% <small>+8%</small></strong>
            <div className="dashboard-sparkline sparkline-green" />
          </article>
        </div>
        <div className="dashboard-lower">
          <div className="dashboard-chart">
            <div className="dashboard-panel-heading">
              <strong>Weekly activity</strong>
              <span>Tasks completed</span>
            </div>
            <div className="dashboard-chart-grid">
              <div className="dashboard-bars" aria-hidden="true">
                <i style={{ height: "43%" }} />
                <i style={{ height: "62%" }} />
                <i style={{ height: "50%" }} />
                <i style={{ height: "77%" }} />
                <i style={{ height: "60%" }} />
                <i style={{ height: "91%" }} />
                <i style={{ height: "69%" }} />
              </div>
              <div className="dashboard-days" aria-hidden="true">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </div>
          <div className="dashboard-tasks">
            <div className="dashboard-panel-heading">
              <strong>Today&apos;s tasks</strong>
              <span>View all</span>
            </div>
            <div className="dashboard-task-row">
              <i className="task-check task-check-done">✓</i>
              <span>Review campaign brief</span>
              <b>Done</b>
            </div>
            <div className="dashboard-task-row">
              <i className="task-check task-check-active" />
              <span>Prepare launch checklist</span>
              <b>In progress</b>
            </div>
            <div className="dashboard-task-row">
              <i className="task-check" />
              <span>Share weekly update</span>
              <b>To do</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <Link className="brand" href="/" aria-label="Pixels home">
            <Image src="/logo.svg" alt="Pixels" width={104} height={34} priority />
          </Link>
          <nav className="desktop-nav workflow-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/workflow-automation" aria-current="page">Workflow Automation</Link>
            <Link href="/team-collaboration">Team Collaboration</Link>
            <Link href="#features">Features</Link>
            <Link href="#how-it-works">How it works</Link>
            <Link href="#benefits">Benefits</Link>
            <Link href="/about">About</Link>
          </nav>
          <Link className="button button-small nav-cta" href="/contact">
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
              <Link href="/workflow-automation" aria-current="page">Workflow Automation</Link>
              <Link href="/team-collaboration">Team Collaboration</Link>
              <Link href="#features">Features</Link>
              <Link href="#how-it-works">How it works</Link>
              <Link href="#benefits">Benefits</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </details>
        </div>
      </header>

      <main className="workflow-page">
        <section className="workflow-hero section-gutter" id="home">
          <div className="workflow-hero-glow" aria-hidden="true" />
          <div className="workflow-hero-copy">
            <span className="workflow-eyebrow">SMARTER WORK. BETTER RESULTS.</span>
            <h1>
              Automate the Busywork.{" "}
              <span className="move-gradient">Focus on What Moves You Forward.</span>
            </h1>
            <p>
              Your team&apos;s time is valuable. Stop spending it on repetitive
              tasks, disconnected processes, and manual work that slows down
              progress.
            </p>
            <p>
              Pixels helps you bring everyday workflows together, simplify
              complex operations, and create a more productive way of working.
              Build better processes and give your team more time for meaningful
              work.
            </p>
            <div className="workflow-hero-actions">
              <Link className="button" href="/contact">
                Start Your Free Trial <span aria-hidden="true">→</span>
              </Link>
              <Link className="button button-outline" href="#features">
                Explore Features
              </Link>
            </div>
            <ul className="workflow-trust-list">
              <li><span>✓</span> Simple to get started</li>
              <li><span>✓</span> Flexible for growing teams</li>
              <li><span>✓</span> Designed for everyday productivity</li>
            </ul>
          </div>
          <WorkflowDashboard />
        </section>

        <section className="workflow-section section-gutter" id="challenge">
          <SectionHeading
            eyebrow="THE PROBLEM WE SOLVE"
            title="Too Much Work. Too Many Tools. Not Enough Time."
            description="Modern teams manage multiple responsibilities every day. Between repetitive tasks, scattered information, constant follow-ups, and disconnected tools, staying productive can become a challenge. What should take minutes often turns into hours of unnecessary work."
          />
          <div className="workflow-card-grid challenge-grid">
            {challenges.map((challenge) => (
              <article className="workflow-card challenge-card" key={challenge.number}>
                <span className="workflow-card-number">{challenge.number}</span>
                <h3>{challenge.title}</h3>
                <p>{challenge.description}</p>
              </article>
            ))}
          </div>
          <div className="workflow-approach">
            <span className="workflow-eyebrow">OUR APPROACH</span>
            <p>
              Pixels brings simplicity back into everyday work. Organize
              activities, streamline processes, and connect your workflows so
              work is easier to manage without unnecessary complications.
            </p>
          </div>
        </section>

        <section className="workflow-section workflow-features section-gutter" id="features">
          <SectionHeading
            eyebrow="POWERFUL TOOLS, SIMPLE EXPERIENCES"
            title="Everything Your Workflow Needs, All in One Place."
            description="A productive workflow starts with the right tools. Pixels brings together practical capabilities that help teams organize their work, manage responsibilities, and maintain better control over everyday activities."
          />
          <div className="workflow-card-grid feature-grid">
            {features.map((feature) => (
              <article className="workflow-card feature-workflow-card" key={feature.number}>
                <span className="workflow-card-number">{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
          <div className="workflow-inline-cta">
            <Link className="text-link" href="/about">
              Discover All Features <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="workflow-section workflow-steps-section section-gutter" id="how-it-works">
          <SectionHeading
            eyebrow="SIMPLE PROCESS. BETTER PRODUCTIVITY."
            title="From Everyday Tasks to Organized Workflows in Three Steps."
            description="You don&apos;t need complicated processes to build a more productive working environment. Pixels makes it easier to get started and gradually improve the way your team works."
          />
          <div className="workflow-steps">
            <article>
              <span>01</span>
              <h3>Set Up Your Workspace</h3>
              <p>
                Create your workspace and organize the activities, projects, and
                responsibilities that matter most. Start with a simple structure
                that makes everything easier to manage.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Build Your Workflow</h3>
              <p>
                Bring your tasks and processes together. Customize activities,
                establish clear priorities, and create a workflow that supports
                the way your team operates.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Track, Improve, and Grow</h3>
              <p>
                Monitor progress, understand your team&apos;s activities, and identify
                opportunities to work more efficiently. Keep improving as your
                business grows.
              </p>
            </article>
          </div>
          <p className="workflow-supporting-copy">
            A better workflow doesn&apos;t happen overnight. It starts with small
            improvements that make everyday work simpler, clearer, and more
            manageable.
          </p>
        </section>

        <section className="workflow-section section-gutter" id="benefits">
          <SectionHeading
            eyebrow="BUILT AROUND YOUR PRODUCTIVITY"
            title="Spend Less Time Managing Work. More Time Making Progress."
            description="The right workflow changes more than how tasks are completed. It improves how teams communicate, organize priorities, and approach their goals."
          />
          <div className="workflow-card-grid benefit-grid">
            {benefits.map((benefit, index) => (
              <article className="workflow-benefit" key={benefit.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section section-gutter" id="use-cases">
          <SectionHeading
            eyebrow="ONE PLATFORM. MANY POSSIBILITIES."
            title="Whatever Your Workflow Looks Like, Make It Work Better."
            description="Every organization has different priorities, responsibilities, and challenges. Pixels supports a more organized approach to everyday work across different teams and working environments."
          />
          <div className="workflow-card-grid audience-grid">
            {useCases.map((useCase, index) => (
              <article className="workflow-card audience-card" key={useCase.title}>
                <span className="workflow-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{useCase.title}</h3>
                <p>{useCase.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section workflow-advantage-section section-gutter" id="why-pixels">
          <SectionHeading
            eyebrow="THE PIXELS ADVANTAGE"
            title="Technology That Fits Your Workflow, Not the Other Way Around."
            description="Productivity tools should make work easier, not introduce another layer of complexity. Pixels creates a straightforward and flexible experience that helps people manage responsibilities with greater confidence."
          />
          <div className="workflow-advantage-grid">
            {advantages.map((advantage, index) => (
              <article key={advantage.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{advantage.title}</h3>
                <p>{advantage.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-final-cta section-gutter" id="get-started">
          <div className="workflow-cta-glow" aria-hidden="true" />
          <span className="workflow-eyebrow">YOUR NEXT STEP STARTS HERE</span>
          <h2>Ready to Make Your Workday Work Better?</h2>
          <p>
            You don&apos;t have to accept complicated workflows as part of everyday
            business. Bring your tasks together, simplify your processes, and
            create more room for the work that matters.
          </p>
          <p>
            Explore Pixels and discover how a smarter workflow can change the
            way you work.
          </p>
          <div className="workflow-hero-actions">
            <Link className="button" href="/contact">
              Start Your Free Trial <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-outline" href="/contact">
              Contact Our Team
            </Link>
          </div>
          <span className="workflow-cta-tagline">
            Less busywork. Better workflows. More possibilities with Pixels.
          </span>
        </section>
      </main>

      <footer className="site-footer section-gutter">
        <div className="footer-main">
          <Link href="/" aria-label="Pixels home">
            <Image src="/footer-logo.svg" alt="Pixels" width={38} height={34} />
          </Link>
          <div className="footer-links">
            <div>
              <h2>Product</h2>
              <Link href="/workflow-automation" aria-current="page">Workflow Automation</Link>
              <Link href="/team-collaboration">Team Collaboration</Link>
              <Link href="/#features">Features</Link>
              <Link href="/#how-it-works">How it works</Link>
              <Link href="/#benefits">Benefits</Link>
            </div>
            <div>
              <h2>Company</h2>
              <Link href="/about">About Pixels</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <h2>Get started</h2>
              <Link href="/contact">Start your free trial</Link>
              <Link href="/#use-cases">Use cases</Link>
            </div>
          </div>
        </div>
        <div className="footer-aside">
          <p>Less busywork. Better workflows. More possibilities with Pixels.</p>
          <p className="copyright">© 2026 Pixels</p>
        </div>
      </footer>
    </>
  );
}
