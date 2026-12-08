import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team Collaboration Software for Connected Teams | Pixels",
  description:
    "Bring people, projects, and ideas together with Pixels. Organize team responsibilities, share progress, and make collaboration easier across every project.",
  keywords: [
    "team collaboration",
    "team collaboration software",
    "project collaboration",
    "team communication",
    "team project management",
  ],
  openGraph: {
    title: "Team Collaboration Software for Connected Teams | Pixels",
    description:
      "Keep everyone connected, organize responsibilities, and make project progress visible with Pixels.",
    type: "website",
  },
};

const challenges = [
  {
    title: "Scattered Communication",
    description:
      "Important updates, project discussions, and shared information can be difficult to follow when conversations happen across disconnected platforms.",
  },
  {
    title: "Unclear Responsibilities",
    description:
      "When team members don't understand their roles and assignments, tasks can be delayed and important details can be overlooked.",
  },
  {
    title: "Limited Project Visibility",
    description:
      "Without a shared overview of ongoing work, understanding what different team members are doing becomes increasingly challenging.",
  },
  {
    title: "Difficulty Staying Aligned",
    description:
      "Different priorities and working styles can make it difficult for everyone to stay focused on the same objectives.",
  },
];

const features = [
  {
    title: "Shared Workspaces",
    description:
      "Bring your team into a common working environment where projects, activities, and important information are easy to organize and access.",
  },
  {
    title: "Task Assignment and Ownership",
    description:
      "Make responsibilities clearer by organizing tasks and assigning ownership. Help everyone understand what needs to be done and what needs attention.",
  },
  {
    title: "Project Progress Tracking",
    description:
      "Maintain a better overview of projects. Follow completed activities, monitor work in progress, and identify upcoming priorities.",
  },
  {
    title: "Team Activity Updates",
    description:
      "Stay informed about important project developments and team activities. Make it easier to understand what's happening across your workspace.",
  },
  {
    title: "Organized Project Discussions",
    description:
      "Keep project-related information and updates easier to follow in a structured environment for sharing ideas and coordinating work.",
  },
  {
    title: "Flexible Team Management",
    description:
      "Organize your workspace around your team's structure and preferences. Adapt your approach as projects and responsibilities evolve.",
  },
];

const benefits = [
  {
    title: "Clearer Communication",
    description:
      "Make important project information easier to follow and reduce confusion around updates, priorities, and responsibilities.",
  },
  {
    title: "Stronger Accountability",
    description:
      "Give team members a better understanding of their assignments and ownership, helping everyone stay responsible for their work.",
  },
  {
    title: "Improved Project Coordination",
    description:
      "Bring different activities together so teams can manage projects with a clearer understanding of their progress.",
  },
  {
    title: "Greater Work Visibility",
    description:
      "Help team members understand how individual tasks contribute to shared objectives and overall project development.",
  },
  {
    title: "More Productive Meetings",
    description:
      "Spend less time searching for information and more time discussing meaningful decisions with organized project updates.",
  },
  {
    title: "Stronger Team Relationships",
    description:
      "Create an organized environment where people can share ideas, contribute to projects, and work toward shared achievements.",
  },
];

const useCases = [
  {
    title: "Remote Teams",
    description:
      "Keep distributed team members connected through organized workspaces, shared project information, and accessible progress updates.",
  },
  {
    title: "Marketing Teams",
    description:
      "Coordinate campaigns, organize creative assignments, manage content activities, and maintain visibility across marketing projects.",
  },
  {
    title: "Development Teams",
    description:
      "Structure project responsibilities, coordinate development activities, monitor task progress, and keep everyone aligned throughout the project.",
  },
  {
    title: "Business Operations",
    description:
      "Organize operational responsibilities, coordinate everyday activities, and create a clearer overview of ongoing business work.",
  },
  {
    title: "Agencies and Creative Teams",
    description:
      "Manage client projects, organize deliverables, coordinate contributors, and keep creative work moving in an organized direction.",
  },
  {
    title: "Growing Businesses",
    description:
      "Build a collaborative working environment that adapts as your team expands, projects increase, and responsibilities grow.",
  },
];

const advantages = [
  {
    title: "Easy to Understand",
    description:
      "A straightforward interface helps team members navigate their workspace and organize everyday activities.",
  },
  {
    title: "Flexible for Different Teams",
    description:
      "Adapt your working environment to suit different projects, team structures, and responsibilities.",
  },
  {
    title: "Designed for Productivity",
    description:
      "Keep attention on meaningful work with practical features that support better organization and coordination.",
  },
  {
    title: "Organized from One Workspace",
    description:
      "Bring essential project activities and shared information into a more structured working environment.",
  },
  {
    title: "Ready for Changing Needs",
    description:
      "Maintain a flexible approach to collaboration as your team and projects evolve.",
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

function TeamDashboard() {
  return (
    <div
      className="workflow-dashboard"
      aria-label="Pixels team collaboration dashboard preview"
    >
      <div className="dashboard-sidebar" aria-hidden="true">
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
          <span className="dashboard-breadcrumb">Workspace / Team board</span>
          <div className="dashboard-avatars" aria-label="Four team members">
            <span>AJ</span>
            <span>MK</span>
            <span>SL</span>
            <b>+3</b>
          </div>
        </div>
        <div className="dashboard-title-row">
          <div>
            <p className="dashboard-kicker">SHARED PROJECT WORKSPACE</p>
            <h2>Campaign launch</h2>
          </div>
          <span className="dashboard-period">Team board⌄</span>
        </div>
        <div className="dashboard-stats">
          <article>
            <span>Team members</span>
            <strong>8 <small>Connected</small></strong>
            <div className="dashboard-sparkline sparkline-pink" />
          </article>
          <article>
            <span>Tasks completed</span>
            <strong>24 <small>+6 this week</small></strong>
            <div className="dashboard-sparkline sparkline-blue" />
          </article>
          <article>
            <span>Project progress</span>
            <strong>78% <small>On track</small></strong>
            <div className="dashboard-sparkline sparkline-green" />
          </article>
        </div>
        <div className="dashboard-lower">
          <div className="dashboard-tasks">
            <div className="dashboard-panel-heading">
              <strong>Shared tasks</strong>
              <span>View board</span>
            </div>
            <div className="dashboard-task-row">
              <i className="task-check task-check-done">✓</i>
              <span>Finalize creative brief</span>
              <b>Alex</b>
            </div>
            <div className="dashboard-task-row">
              <i className="task-check task-check-active" />
              <span>Review campaign assets</span>
              <b>Morgan</b>
            </div>
            <div className="dashboard-task-row">
              <i className="task-check" />
              <span>Prepare launch update</span>
              <b>Sam</b>
            </div>
          </div>
          <div className="dashboard-tasks">
            <div className="dashboard-panel-heading">
              <strong>Team activity</strong>
              <span>Today</span>
            </div>
            <div className="dashboard-task-row">
              <i className="dashboard-activity-dot" />
              <span>Alex shared a project update</span>
              <b>9:42</b>
            </div>
            <div className="dashboard-task-row">
              <i className="dashboard-activity-dot activity-dot-blue" />
              <span>Morgan completed a task</span>
              <b>9:18</b>
            </div>
            <div className="dashboard-task-row">
              <i className="dashboard-activity-dot activity-dot-green" />
              <span>Sam joined the campaign</span>
              <b>8:56</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TeamCollaborationPage() {
  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <Link className="brand" href="/" aria-label="Pixels home">
            <Image src="/logo.svg" alt="Pixels" width={104} height={34} priority />
          </Link>
          <nav className="desktop-nav workflow-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/workflow-automation">Workflow Automation</Link>
            <Link href="/team-collaboration" aria-current="page">
              Team Collaboration
            </Link>
            <Link href="#features">Features</Link>
            <Link href="#how-it-works">How it works</Link>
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
              <Link href="/workflow-automation">Workflow Automation</Link>
              <Link href="/team-collaboration" aria-current="page">
                Team Collaboration
              </Link>
              <Link href="#features">Features</Link>
              <Link href="#how-it-works">How it works</Link>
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
            <span className="workflow-eyebrow">
              BETTER TOGETHER. STRONGER RESULTS.
            </span>
            <h1>
              Great Teams Don&apos;t Just Work Together.{" "}
              <span className="move-gradient">
                They Move Forward Together.
              </span>
            </h1>
            <p>
              Bring people, projects, and ideas into one connected workspace.
              Pixels helps teams stay organized, coordinate responsibilities,
              share progress, and create a smoother working experience.
            </p>
            <p>
              Whether you&apos;re managing a growing team, coordinating multiple
              projects, or working across different responsibilities, having
              everyone on the same page makes all the difference.
            </p>
            <div className="workflow-hero-actions">
              <Link className="button" href="/contact">
                Start Your Free Trial <span aria-hidden="true">→</span>
              </Link>
              <Link className="button button-outline" href="#features">
                Explore Collaboration
              </Link>
            </div>
            <ul className="workflow-trust-list">
              <li><span>✓</span> Keep everyone connected</li>
              <li><span>✓</span> Organize team responsibilities</li>
              <li><span>✓</span> Make project progress visible</li>
            </ul>
          </div>
          <TeamDashboard />
        </section>

        <section className="workflow-section section-gutter" id="challenge">
          <SectionHeading
            eyebrow="UNDERSTANDING TEAM CHALLENGES"
            title="Great Work Needs More Than Great People. It Needs Better Coordination."
            description="Every successful project depends on people working toward a common goal. But when information is scattered, responsibilities are unclear, and communication becomes inconsistent, even capable teams can struggle to maintain momentum. Collaboration should make work easier, not create additional obstacles."
          />
          <div className="workflow-card-grid challenge-grid">
            {challenges.map((challenge, index) => (
              <article className="workflow-card challenge-card" key={challenge.title}>
                <span className="workflow-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{challenge.title}</h3>
                <p>{challenge.description}</p>
              </article>
            ))}
          </div>
          <div className="workflow-approach">
            <span className="workflow-eyebrow">A BETTER WAY FORWARD</span>
            <p>
              Pixels brings important activities, responsibilities, and project
              information into an organized environment. Give your team the
              clarity it needs to communicate better and move forward with
              confidence.
            </p>
          </div>
        </section>

        <section className="workflow-section workflow-features section-gutter" id="features">
          <SectionHeading
            eyebrow="COLLABORATION MADE SIMPLE"
            title="Give Every Team Member a Clearer Way to Work Together."
            description="Good collaboration starts with an environment where people can understand their responsibilities, access important information, and stay connected with ongoing projects. Pixels helps create that environment with practical tools designed around everyday teamwork."
          />
          <div className="workflow-card-grid feature-grid">
            {features.map((feature, index) => (
              <article className="workflow-card feature-workflow-card" key={feature.title}>
                <span className="workflow-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
          <div className="workflow-inline-cta">
            <Link className="text-link" href="/about">
              Explore the Platform <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="workflow-section workflow-steps-section section-gutter" id="how-it-works">
          <SectionHeading
            eyebrow="CONNECT. ORGANIZE. ACHIEVE."
            title="Turn Individual Efforts into Shared Progress."
            description="A productive team needs clear direction and a simple way to coordinate everyday activities. Pixels helps bring these elements together through an organized working process."
          />
          <div className="workflow-steps">
            <article>
              <span>01</span>
              <h3>Bring Your Team Together</h3>
              <p>
                Create your workspace and bring the right people into your
                projects. Establish a shared environment where everyone can
                understand team objectives and priorities.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Organize Work and Responsibilities</h3>
              <p>
                Structure projects, distribute tasks, and establish clear
                ownership. Help every team member understand their role and how
                their work contributes to the bigger picture.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Track Progress and Stay Connected</h3>
              <p>
                Follow project developments and maintain visibility across your
                team&apos;s work. Use shared progress information to keep
                everyone moving in the same direction.
              </p>
            </article>
          </div>
          <p className="workflow-supporting-copy">
            When everyone understands the plan, collaboration becomes more
            natural, responsibilities become clearer, and projects become
            easier to manage.
          </p>
        </section>

        <section className="workflow-section section-gutter" id="benefits">
          <SectionHeading
            eyebrow="THE POWER OF CONNECTED TEAMS"
            title="Better Collaboration Creates Better Ways to Work."
            description="The difference between a disconnected team and a coordinated team often comes down to how effectively people share information, manage responsibilities, and work toward common goals. Pixels helps make those everyday interactions more organized and productive."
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
            eyebrow="MADE FOR MODERN WORKPLACES"
            title="Different Teams. Different Goals. One Connected Experience."
            description="Every team has its own working style, responsibilities, and priorities. Pixels helps people organize their work and maintain a shared understanding of progress across different collaboration needs."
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
            eyebrow="A SMARTER WAY TO WORK TOGETHER"
            title="Keep Your Team Connected Without Making Work Complicated."
            description="Collaboration should give people the tools and clarity they need to do their best work. Pixels makes teamwork easier through a clean, flexible, and productivity-focused experience."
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
          <span className="workflow-eyebrow">
            YOUR TEAM&apos;S NEXT CHAPTER STARTS HERE
          </span>
          <h2>Bring Your People Together. Make Great Things Happen.</h2>
          <p>
            The best results come when talented people have the clarity,
            organization, and environment they need to work together.
          </p>
          <p>
            Organize responsibilities, connect project activities, and give your
            team a better way to move toward shared goals. Start building a more
            connected working experience with Pixels.
          </p>
          <div className="workflow-hero-actions">
            <Link className="button" href="/contact">
              Start Your Free Trial <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-outline" href="/contact">
              Get in Touch
            </Link>
          </div>
          <span className="workflow-cta-tagline">
            Better teamwork begins with a better way to work together. Choose
            Pixels.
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
              <Link href="/workflow-automation">Workflow Automation</Link>
              <Link href="/team-collaboration" aria-current="page">
                Team Collaboration
              </Link>
              <Link href="/#features">Features</Link>
            </div>
            <div>
              <h2>Company</h2>
              <Link href="/about">About Pixels</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <h2>Get started</h2>
              <Link href="/contact">Start your free trial</Link>
              <Link href="/#pricing">Pricing</Link>
            </div>
          </div>
        </div>
        <div className="footer-aside">
          <p>Better teamwork begins with a better way to work together.</p>
          <p className="copyright">© 2026 Pixels</p>
        </div>
      </footer>
    </>
  );
}
