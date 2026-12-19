"use client";

import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "AI Research Agent",
    image: "/project-images/ai-research-agent.png",
    github: "https://github.com/Keerthana2030/ai-research-agent",
    type: "AGENTIC AI · RAG",
    description:
      "A full-stack AI research application that retrieves relevant information and generates context-aware responses through structured agent workflows.",
    stack: ["Python", "LangGraph", "RAG", "FAISS", "FastAPI", "Hugging Face"],
    details: [
      "Built semantic retrieval with FAISS.",
      "Exposed AI capabilities through a FastAPI REST backend.",
      "Integrated LLM providers with fallback handling.",
    ],
  },
  {
    number: "02",
    name: "COE Digital Enablement Prototype",
    image: "/project-images/coe-digital-enablement.png",
    github:
      "https://github.com/Keerthana2030/coe-digital-enablement-prototype",
    type: "ENTERPRISE AI · KNOWLEDGE RETRIEVAL",
    description:
      "An enterprise knowledge assistant and interactive dashboard that helps users retrieve information from internal documentation.",
    stack: ["Streamlit", "RAG", "FAISS", "OpenAI"],
    details: [
      "Implemented embedding-based semantic retrieval.",
      "Added confidence-based response handling.",
      "Connected the RAG pipeline to an interactive application interface.",
    ],
  },
  {
    number: "03",
    name: "Smart Crop Disease Detection",
    image: "/project-images/smart-crop-disease-detection.png",
    github: "https://github.com/Keerthana2030",
    type: "MACHINE LEARNING · COMPUTER VISION",
    description:
      "A CNN-based image classification system for crop disease detection, achieving 97% accuracy.",
    stack: ["Python", "TensorFlow", "CNN", "OpenCV"],
    details: [
      "Developed and evaluated a CNN image classifier.",
      "Implemented image preprocessing and augmentation.",
    ],
  },
];

const automationProjects = [
  {
    number: "01",
    name: "Supplier Follow-up Automation",
    image: "/project-images/supplier-follow-up.png",
    tool: "n8n",
    description:
      "A workflow concept for tracking purchase orders, monitoring supplier responses, and sending automated follow-up reminders.",
    steps: [
      "Purchase order tracking",
      "Supplier response monitoring",
      "Automated email reminders",
      "Status notifications",
    ],
  },
  {
    number: "02",
    name: "Invoice Processing Automation",
    image: "/project-images/invoice-processing.png",
    tool: "UiPath",
    description:
      "An invoice processing workflow concept to extract invoice data, validate information, and support matching against purchase orders.",
    steps: [
      "Invoice data extraction",
      "Field validation",
      "Purchase order matching",
      "Exception notifications",
    ],
  },
  {
    number: "03",
    name: "Inventory Monitoring",
    image: "/project-images/inventory-monitoring.png",
    tool: "n8n",
    description:
      "An automated inventory workflow concept that monitors stock levels and triggers alerts when products need replenishment.",
    steps: [
      "Stock monitoring",
      "Low-stock detection",
      "Replenishment requests",
      "Team notifications",
    ],
  },
  {
    number: "04",
    name: "Employee Onboarding Workflow",
    image: "/project-images/employee-onboarding.png",
    tool: "UiPath + n8n",
    description:
      "A workflow concept to coordinate onboarding tasks, document collection, reminders, and progress tracking.",
    steps: [
      "Document collection",
      "Task assignment",
      "Automated reminders",
      "Onboarding status tracking",
    ],
  },
];

const skills = [
  ["LANGUAGES", "Python", "Java", "JavaScript", "TypeScript", "SQL"],
  [
    "AI & GENAI",
    "LLMs",
    "Generative AI",
    "AI Agents",
    "RAG",
    "Prompt Engineering",
    "Semantic Search",
  ],
  [
    "FRAMEWORKS & TOOLS",
    "LangChain",
    "LangGraph",
    "Hugging Face",
    "OpenAI",
    "Anthropic Claude",
    "n8n",
    "UiPath",
  ],
  [
    "BACKEND & DATA",
    "FastAPI",
    "Django",
    "REST APIs",
    "PostgreSQL",
    "MySQL",
    "FAISS",
  ],
  [
    "ML & CLOUD",
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "Pandas",
    "AWS",
    "Docker",
    "Git",
  ],
  [
    "BUSINESS AUTOMATION",
    "Power Automate",
    "Copilot Studio",
    "Power BI",
    "React.js",
  ],
];

const experience = [
  {
    role: "AI Intern",
    company: "Biocon Biologics",
    period: "JUN 2026 — PRESENT",
    description:
      "Developing enterprise AI applications and intelligent automation solutions for internal business functions, with a focus on knowledge management, reporting, and process digitization.",
    bullets: [
      "Developing enterprise AI chatbots using Python, Anthropic Claude, and RAG, enabling contextual access to internal organizational knowledge.",
      "Built a document-based RAG prototype using FAISS and Sentence Transformers, retrieving the top 3 relevant document chunks and classifying retrieval relevance into 3 confidence levels.",
      "Designing AI-powered report generation workflows to standardize the creation of 75+ JSEM function reports using assessor inputs, strengths, and opportunities for improvement.",
      "Developing a design approval tracking workflow spanning 8 teams and 3 approval levels, with parallel approvals, status tracking, and automated reminders.",
      "Building enterprise automation solutions using UiPath, Microsoft Power Automate, and Copilot Studio to streamline document processing, reporting, and repetitive operational tasks.",
      "Collaborating with cross-functional stakeholders to translate business requirements into AI prototypes, test workflows, and refine solution performance.",
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "Wexa AI",
    period: "OCT 2025 — FEB 2026",
    description:
      "Worked on AI-powered sales automation, intelligent agents, and LLM-based business applications.",
    bullets: [
      "Contributed to an AI SDR coworker using Python and LLMs, automating prospect research, lead enrichment, and personalized outreach.",
      "Supported 200+ outbound campaigns, helping generate and process 5,000+ leads through AI-assisted prospecting and outreach workflows.",
      "Enabled the AI SDR workflow to generate and send 10,000+ personalized outreach emails.",
      "Developed Python-based automation for prospect research, email generation, content creation, and sales support.",
      "Worked with RAG, LLM/SLM integration, semantic search, and prompt engineering to improve contextual retrieval and AI-generated responses.",
    ],
  },
  {
    role: "Freelance AI & Automation Engineer",
    company: "Independent Projects",
    period: "FREELANCE",
    description:
      "Designing intelligent automation workflows using n8n, UiPath, Python, and API integrations.",
    bullets: [
      "Supplier Follow-up Automation (n8n): Purchase order tracking, supplier response monitoring, automated reminders, and status notifications.",
      "Invoice Processing (UiPath): Invoice data extraction, validation, purchase order matching, and exception handling.",
      "Inventory Monitoring (n8n): Automated stock monitoring, low-inventory notifications, and replenishment request workflows.",
      "Employee Onboarding (UiPath + n8n): Document collection, task assignments, automated reminders, and onboarding status tracking.",
    ],
  },
  {
    role: "Freelance Social Media Manager",
    company: "Independent",
    period: "4 YEARS · FREELANCE",
    description:
      "Supported individuals and brands with social media strategy, content operations, audience engagement, and lead generation.",
    bullets: [
      "Managed social media and LinkedIn operations across multiple client accounts, including content planning, publishing, and community management.",
      "Coordinated content production and digital campaigns while maintaining consistent brand communication.",
      "Supported lead generation, prospect communication, and day-to-day account management.",
    ],
  },
];

export default function Home() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function askAssistant(q?: string) {
    const prompt = (q ?? question).trim();

    if (!prompt || loading) return;

    setQuestion(prompt);
    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: prompt }),
      });

      const data = await res.json();

      setAnswer(
        data.answer ||
          data.error ||
          "I couldn't generate a response right now."
      );
    } catch {
      setAnswer(
        "The assistant couldn't connect. Please try again or contact Keerthana directly."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="nav wrap">
        <a className="brand" href="#top">
          KEERTHANA VELUKATI<span>•</span>
        </a>

        <div className="navlinks">
          <a href="#work">Work</a>
          <a href="#automation">Automation</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <a
            className="nav-cta"
            href="https://github.com/Keerthana2030/"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            className="nav-cta"
            href="/Keerthana-Velukati-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse" /> AI ENGINEER · GENAI · AUTOMATION
          </div>

          <h1>
            <span className="gradient">
              Building intelligent systems that solve real problems.
            </span>
          </h1>

          <p className="hero-intro">
            Hey, I’m Keerthana — an AI engineer who enjoys turning complex
            ideas and everyday business problems into practical AI
            applications, intelligent agents, and automated workflows.
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#work">
              Explore my work <span>↗</span>
            </a>

            <a className="button secondary" href="#contact">
              Let’s connect
            </a>
          </div>

          <div className="hero-meta">
            <span>BASED IN INDIA</span>
            <i />
            <span>OPEN TO AI ENGINEERING OPPORTUNITIES</span>
          </div>
        </div>

        <div
          className="hero-art"
          aria-label="Abstract AI network illustration"
        >
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="orb orb-three" />
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />

          <div className="core">
            <span>AI</span>
            <small>BUILD / LEARN / SHIP</small>
          </div>

          <div className="float-card card-top">
            <span className="tiny-dot" /> RAG SYSTEMS
          </div>

          <div className="float-card card-bottom">
            AGENTS <b>↗</b>
          </div>
        </div>
      </section>

      <div className="ticker">
        <div>
          GENERATIVE AI <b>✳</b> AGENTIC WORKFLOWS <b>✳</b> RAG SYSTEMS{" "}
          <b>✳</b> ENTERPRISE AUTOMATION <b>✳</b> MACHINE LEARNING <b>✳</b>{" "}
          GENERATIVE AI
        </div>
      </div>

      {/* PROJECTS */}
      <section className="section wrap" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>
              Things I’ve <span className="gradient">built.</span>
            </h2>
          </div>

          <p className="section-note">
            A mix of AI engineering, retrieval systems, and applied machine
            learning.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((p) => (
            <article className="project" key={p.number}>
              <div className="project-top">
                <span>{p.number} / 03</span>
                <span className="project-type">{p.type}</span>
              </div>

              <div className="project-visual">
                <img
                  src={p.image}
                  alt={p.name}
                  className="project-image"
                />
              </div>

              <h3>{p.name}</h3>
              <p className="project-desc">{p.description}</p>

              <div className="tags">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>

              <details>
                <summary>
                  What I worked on <span>＋</span>
                </summary>

                <ul>
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </details>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-button"
              >
                <span>View GitHub Repository</span>
                <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* AUTOMATION */}
      <section className="section wrap" id="automation">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / WORKFLOW AUTOMATION</p>
            <h2>
              Automating the <span className="gradient">everyday.</span>
            </h2>
          </div>

          <p className="section-note">
            Workflow concepts using n8n and UiPath for practical business
            operations.
          </p>
        </div>

        <div className="project-grid">
          {automationProjects.map((p) => (
            <article className="project automation-card" key={p.number}>
              <div className="project-top">
                <span>{p.number} / 04</span>
                <span className="project-type">{p.tool}</span>
              </div>

              <div className="project-visual">
                <img
                  src={p.image}
                  alt={p.name}
                  className="project-image"
                />
              </div>

              <h3>{p.name}</h3>
              <p className="project-desc">{p.description}</p>

              <div className="tags">
                <span>{p.tool}</span>
                <span>Workflow Automation</span>
              </div>

              <details>
                <summary>
                  Workflow breakdown <span>＋</span>
                </summary>

                <ul>
                  {p.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>

        <p className="section-note">
          These are workflow concepts and portfolio examples, not claims of
          verified client deployments.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section className="section experience-section" id="experience">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / EXPERIENCE</p>
              <h2>
                Where I’ve <span className="gradient">made an impact.</span>
              </h2>
            </div>

            <p className="section-note">
              Professional roles, freelance work, and a lot of learning by
              building.
            </p>
          </div>

          <div className="timeline">
            {experience.map((e, i) => (
              <article
                className="timeline-item"
                key={e.company + e.role}
              >
                <div className="timeline-marker">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="timeline-content">
                  <div className="experience-head">
                    <div>
                      <h3>{e.role}</h3>
                      <p className="company">{e.company}</p>
                    </div>

                    <span className="date">{e.period}</span>
                  </div>

                  <p className="experience-summary">{e.description}</p>

                  <ul>
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT AND SKILLS */}
      <section className="section wrap" id="about">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 / A LITTLE ABOUT ME</p>
            <h2>
              Curious by nature.
              <br />
              <span className="gradient">Builder by choice.</span>
            </h2>
          </div>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            <p>
              I’m a Computer Science graduate in AI & Machine Learning from
              Sreenidhi Institute of Science and Technology. My work sits at
              the intersection of AI engineering, business automation, and
              user-focused problem solving.
            </p>

            <p>
              From building RAG-based assistants and agent workflows to
              automating business processes and managing social media, I like
              understanding how things work — and finding ways to make them
              work better.
            </p>

            <p>
              I’m especially interested in applied GenAI, agentic systems,
              and taking AI ideas beyond demos into useful applications.
            </p>

            <div className="education">
              <span className="eyebrow">EDUCATION</span>
              <strong>
                B.Tech · Computer Science & Engineering (AI & ML)
              </strong>
              <span>
                Sreenidhi Institute of Science and Technology · 2022–2026
              </span>
            </div>
          </div>

          <div className="skills-panel">
            <div className="skills-panel-top">
              <span className="eyebrow">MY TOOLKIT</span>
              <span className="status">ALWAYS LEARNING</span>
            </div>

            {skills.map(([group, ...items]) => (
              <div className="skill-group" key={group}>
                <h4>{group}</h4>

                <div className="tags">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI ASSISTANT */}
      <section className="assistant-section">
        <div className="wrap assistant-layout">
          <div>
            <p className="eyebrow">05 / INTERACTIVE</p>

            <h2>
              Curious about
              <br />
              <span className="gradient">my work?</span>
            </h2>

            <p className="assistant-lead">
              Ask my portfolio assistant about my projects, experience, or
              technical skills.
            </p>

            <div className="assistant-hint">
              POWERED BY AN AI API · GROUNDED IN MY PORTFOLIO
            </div>
          </div>

          <div className="assistant-box">
            <div className="assistant-head">
              <span className="assistant-icon">✳</span>

              <div>
                <strong>Keerthana’s AI assistant</strong>
                <small>Ask a question about my work</small>
              </div>

              <span className="online">● ONLINE</span>
            </div>

            <div className="suggestions">
              {[
                "Tell me about the AI Research Agent",
                "What experience do you have with RAG?",
                "What kind of automation have you worked on?",
              ].map((q) => (
                <button key={q} onClick={() => askAssistant(q)}>
                  {q} ↗
                </button>
              ))}
            </div>

            <form
              className="ask-form"
              onSubmit={(e) => {
                e.preventDefault();
                askAssistant();
              }}
            >
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask me anything..."
                aria-label="Ask the portfolio assistant"
              />

              <button disabled={loading}>
                {loading ? "..." : "Ask ↗"}
              </button>
            </form>

            {answer && (
              <div className="answer">
                <span>ASSISTANT</span>
                <p>{answer}</p>
              </div>
            )}

            <p className="assistant-footnote">
              The assistant needs an API key to respond. See the README for
              setup.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <footer className="footer wrap" id="contact">
        <p className="eyebrow">06 / HAVE SOMETHING IN MIND?</p>

        <h2>
          Let’s build something
          <br />
          <span className="gradient">meaningful.</span>
        </h2>

        <p className="footer-copy">
          Have an AI idea, a problem worth solving, or an opportunity to
          explore? I’d love to hear from you.
        </p>

        <div className="contact-details">
          <a href="mailto:keerthanavelukati@gmail.com">
            ✉ keerthanavelukati@gmail.com
          </a>

          <a href="tel:+919010454360">
            ☎ +91 9010454360
          </a>
        </div>

        <div className="hero-actions contact-actions">
          <a
            className="button primary"
            href="mailto:keerthanavelukati@gmail.com"
          >
            Email Me ↗
          </a>

          <a
            className="button secondary"
            href="https://www.linkedin.com/in/keerthana-velukati-367710250/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            className="button secondary"
            href="https://github.com/Keerthana2030/"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        <div className="footer-bottom">
          <a className="brand" href="#top">
            KEERTHANA VELUKATI<span>•</span>
          </a>

          <div className="footer-links">
            <a href="mailto:keerthanavelukati@gmail.com">EMAIL ↗</a>

            <a
              href="https://github.com/Keerthana2030/"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB ↗
            </a>

            <a
              href="https://www.linkedin.com/in/keerthana-velukati-367710250/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>
          </div>

          <span>© 2026 KEERTHANA VELUKATI</span>
        </div>
      </footer>
    </main>
  );
}