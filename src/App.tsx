import { useEffect, useState } from "react"

import ArrowIcon from "./arrow-icon"
import DecisionMatrixPage from "./DecisionMatrix"
import UIContent from "./UI-content"
import UXContent from "./UX-content"

type Page =
  | "gateway"
  | "hcai"
  | "ui"
  | "ux"
  | "principles"
  | "guideline"
  | "library"
  | "dashboard"
  | "decision-matrix"
type GuidelineKey = "context" | "usability" | "feedback"

type Principle = {
  title: string
  description: string
  goals: string[]
  patterns: string[]
}

type GuidelineContent = {
  label: string
  title: string
  intro: string[]
  pattern: string[]
  doImage: string
  avoidImage: string
  doItems: string[]
  avoidItems: string[]
  references: string[]
}

const principles: Principle[] = [
  {
    title: "User Experience",
    description:
      "Create AI experiences that understand the user’s context, remain easy to use, and provide meaningful feedback throughout the interaction.",
    goals: ["Reliability"],
    patterns: ["Context-Awareness", "Usability", "Feedback"],
  },
  {
    title: "Ethical Alignment",
    description:
      "Align AI behavior with human values, social wellbeing, inclusion, fairness, legal obligations, diversity, and trustworthy practice.",
    goals: ["Reliability", "Trustworthiness"],
    patterns: [
      "Social Well-being",
      "Inclusion",
      "Fairness",
      "Legal Compliance",
      "Diversity",
      "Trustworthiness",
    ],
  },
  {
    title: "Safety & Reliability",
    description:
      "Maintain accurate, secure, and resilient AI behavior across expected use, edge cases, disruption, and recovery.",
    goals: ["Reliability", "Safety"],
    patterns: ["Accuracy", "Security", "Resilience"],
  },
  {
    title: "Transparency & Explainability",
    description:
      "Help people understand when AI is involved, how it behaves, and why it produces a particular output or recommendation.",
    goals: ["Reliability"],
    patterns: ["Interpretability", "Transparency", "Explainability"],
  },
  {
    title: "Accountability & Responsibility",
    description:
      "Make responsibility explicit and preserve the evidence needed to review decisions, investigate issues, and provide remedy.",
    goals: ["Reliability", "Trustworthiness"],
    patterns: ["Accountability", "Auditability", "Traceability"],
  },
  {
    title: "Human Augmentation",
    description:
      "Use AI to expand human capability and agency while preserving meaningful choice and ownership.",
    goals: ["Reliability"],
    patterns: ["User Empowerment"],
  },
  {
    title: "Human-Led Collaboration",
    description:
      "Keep people actively involved in directing, monitoring, and intervening in human-AI collaboration.",
    goals: ["Trustworthiness"],
    patterns: ["Oversight"],
  },
  {
    title: "Sustainability",
    description:
      "Balance the value of AI with its environmental, social, and economic impacts over the system lifecycle.",
    goals: ["Safety"],
    patterns: ["Sustainability"],
  },
  {
    title: "Human Controllability",
    description:
      "Set appropriate boundaries for machine autonomy and ensure people can direct, override, pause, or reverse AI actions.",
    goals: ["Safety"],
    patterns: ["Machine Autonomy"],
  },
]

const guidelineContent: Record<GuidelineKey, GuidelineContent> = {
  context: {
    label: "Context-Aware",
    title: "Set expectations for adaptation",
    intro: [
      "Context-awareness is the capacity of an AI system to use information about a user’s situation to adapt what it presents or does [1] [2]. Designers should set expectations for adaptation by telling users in advance what the system will learn from their context and how its behavior will change over time, so that adaptation feels predictable rather than surprising [5].",
      "Context-aware behavior should also be grounded in an understood and specified context of use to make AI feel relevant [3]. Good relevance design makes complex AI feel simple by hiding unnecessary complexity [5].",
    ],
    pattern: [
      "Practical patterns for designing context-aware AI that makes its inputs, reasoning, and limitations clear. AI systems learn from their environments. Sometimes, they keep track of whether or not an output was useful and adapt accordingly.",
      "Clarify how input influences results. Don’t forget to communicate changes in accuracy as conditions change [5].",
    ],
    doImage: "./assets/ad8ba.png",
    avoidImage: "./assets/9b335.png",
    doItems: [
      "“How this panel adapts” says what it uses and how behavior will change over time. It has Manage and Turn off actions. It appears before the system adapts.",
      "Add sources so users can see what the AI is reading and change it.",
      "Apply progressive disclosure where only relevant readings are shown.",
    ],
    avoidItems: [
      "Persona branding replaces the functional title. This sets a wrong expectation and creates a black box.",
      "Missing explanation because there is no basis, confidence value, or info icon.",
      "A dense list of nine sensor rows is shown with no context.",
    ],
    references: [
      "[1] Dey, A. K. (2001). Understanding and using context. Personal and Ubiquitous Computing, 5(1), 4–7.",
      "[2] Göbels, V. P., et al. (2026). Aligning AI with human values: Design principles for human-centered AI.",
      "[3] International Organization for Standardization. (2020). Ergonomics of human-system interaction — Part 110.",
      "[4] Kore, A. (2022). Designing human-centric AI experiences.",
    ],
  },
  usability: {
    label: "Usability",
    title: "Support effective and easy-to-learn operation",
    intro: [
      "Usability describes how easy and pleasant a product’s features are to use [4]. It extends to the degree to which specific users can reach specific goals with a system, product, or service effectively, efficiently, and with satisfaction [1][2].",
      "Interfaces should be intuitive, easy to understand, and easy to navigate, so people can find AI features and make sense of them without specialist knowledge. These features should also be easy to learn and efficient to use in real work [1].",
    ],
    pattern: [
      "AI outputs can be uncertain, can differ from one attempt to the next, and can be wrong. Usability should put clarity, trust, and user control first [3]. Marking AI-generated content with a subtle but distinct cue helps people recognize it right away [3][5].",
      "People should also be able to undo actions, leave a state they did not want, and stay in charge throughout. The design should always let them override the AI [5].",
    ],
    doImage: "./assets/e4642.png",
    avoidImage: "./assets/c357f.png",
    doItems: [
      "“Ask AI” sits in the header, next to search, in the same place on every page.",
      "The panel opens as a dropdown anchored to the button.",
      "Input has a visible label, placeholder, and suggested questions in everyday language.",
      "A “Talk to a person” link is always shown.",
    ],
    avoidItems: [
      "Header has no AI entry, current-page indicator, or breadcrumb.",
      "It says nothing about what it can or can’t do, and quick actions use jargon.",
      "The close button and text are tiny, and there is no way to reach a person.",
    ],
    references: [
      "Göbels, V. P., et al. (2026). Aligning AI with human values.",
      "International Organization for Standardization. (2018). Usability: Definitions and concepts.",
      "Joseph, A. M. (2026). Designing for AI features: 6 UX principles.",
      "Nielsen, J. (2012). Usability 101: Introduction to usability.",
    ],
  },
  feedback: {
    label: "Feedback",
    title:
      "Provide users with an efficient, flexible, and positive feedback-giving experience",
    intro: [
      "Feedback involves gathering, analyzing, and applying user input to enhance a system’s intelligence. This process, which is always initiated by the user, effectively allows them to teach the AI [1], [2]. Feedback mechanisms must be seamless and never disrupt the user’s primary workflow.",
      "Users are driven to provide feedback for various reasons. Designers can tie internal feedback mechanisms directly into the product’s reward systems [2].",
    ],
    pattern: [
      "Make feedback entry points highly visible and inviting. Use appreciative language that explains how providing input benefits the user.",
      "Offer flexible engagement options and provide clear system status signals confirming submission and explaining how the data will be used.",
    ],
    doImage: "./assets/84f61.png",
    avoidImage: "./assets/b1dea.png",
    doItems: [
      "Floating panel directly next to the AI feature, easily dismissible.",
      "Clearly states how the user benefits from helping.",
      "Binary choices, quick chips, or detailed text.",
      "Explains what happens to the data and notes.",
    ],
    avoidItems: [
      "Screen-blocking modal that stops the user workflow.",
      "Demanding language with no clear benefit to the user.",
      "Forces users to write detailed text with no quick options.",
      "Vague wording about where the data goes.",
    ],
    references: [
      "SAP, “Feedback loop in intelligent systems,” SAP Fiori Design Guidelines.",
      "A. Kore, Designing Human-Centric AI Experiences.",
      "A. Frik et al. (2026). arXiv preprint.",
    ],
  },
}

const products = [
  [
    "Dashboard",
    "Uses past and existing behaviours to predict future outcomes and support decisions.",
  ],
  [
    "Website",
    "Identifies and categorises image, video, audio, and text into specific classifications.",
  ],
  [
    "Geospatial",
    "Connects data points to detect patterns, outliers, or anomalies.",
  ],
  [
    "Digital Twin",
    "Develops a profile of an individual and learns and adapts over time.",
  ],
  [
    "Agentic AI",
    "Interprets and creates content to power conversational interactions.",
  ],
  [
    "IoT/Robotics",
    "Gives systems a goal and the ability to find an optimal solution.",
  ],
  ["Platform", "Infers possible outcomes through modelling and simulation."],
  ["VR/AR", "Creates immersive digital experiences for complex workflows."],
  [
    "Remote Sensing",
    "Interprets observations collected at distance and at scale.",
  ],
]

const aiTypes = [
  "Machine Learning",
  "NLP",
  "Text & Speech",
  "Computer Vision",
  "Robotics",
  "Planning",
  "Expert System",
]

const aiCapabilities = [
  "Descriptive",
  "Diagnostic",
  "Predictive",
  "Prescriptive",
  "Generative",
]

const productFilterData: Record<string, {
  types: string[]
  capabilities: string[]
}> = {
  Dashboard: {
    types: ["Machine Learning", "NLP", "Expert System"],
    capabilities: [
      "Descriptive",
      "Diagnostic",
      "Predictive",
      "Prescriptive",
      "Generative",
    ],
  },
  Website: {
    types: ["Machine Learning", "NLP", "Text & Speech"],
    capabilities: ["Predictive", "Prescriptive", "Generative"],
  },
  Geospatial: {
    types: ["Machine Learning", "NLP", "Computer Vision", "Planning"],
    capabilities: ["Descriptive", "Diagnostic", "Predictive", "Generative"],
  },
  "Digital Twin": {
    types: ["Machine Learning", "NLP", "Planning", "Expert System"],
    capabilities: ["Diagnostic", "Predictive", "Prescriptive", "Generative"],
  },
  "Agentic AI": {
    types: ["Machine Learning", "NLP", "Planning"],
    capabilities: ["Diagnostic", "Prescriptive", "Generative"],
  },
  "IoT/Robotics": {
    types: ["Machine Learning", "Robotics", "Expert System"],
    capabilities: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
  },
  Platform: {
    types: ["Machine Learning", "NLP"],
    capabilities: ["Diagnostic", "Predictive", "Prescriptive", "Generative"],
  },
  "VR/AR": {
    types: ["NLP", "Text & Speech", "Computer Vision", "Expert System"],
    capabilities: ["Diagnostic", "Prescriptive", "Generative"],
  },
  "Remote Sensing": {
    types: ["Machine Learning", "NLP", "Computer Vision"],
    capabilities: ["Descriptive", "Diagnostic", "Predictive", "Generative"],
  },
}

function Crumbs({
  page,
  navigate,
}: {
  page: Page
  navigate: (page: Page) => void
}) {
  const items =
    page === "hcai"
      ? [["HCAI", "hcai"]]
      : page === "principles"
        ? [
            ["HCAI", "hcai"],
            ["Principles", "principles"],
          ]
        : page === "guideline"
          ? [
              ["HCAI", "hcai"],
              ["Principles", "principles"],
              ["User Experience", "guideline"],
            ]
          : page === "library"
            ? [
                ["HCAI", "hcai"],
                ["Design Library", "library"],
              ]
            : page === "decision-matrix"
              ? [["HCAI", "hcai"], ["AI Decision Matrix", "decision-matrix"]]
            : [
                ["HCAI", "hcai"],
                ["Design Library", "library"],
                ["Dashboard", "dashboard"],
              ]

  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <button onClick={() => navigate("gateway")} type="button">
        Guidelines
      </button>
      {items.map(([label, destination], index) => (
        <span className="breadcrumb-part" key={label}>
          <span aria-hidden="true">›</span>
          <button
            aria-current={index === items.length - 1 ? "page" : undefined}
            onClick={() => navigate(destination as Page)}
            type="button"
          >
            {label}
          </button>
        </span>
      ))}
    </nav>
  )
}

function GuidebookHub({ navigate }: { navigate: (page: Page) => void }) {
  const guidebooks = [
    {
      code: "UI",
      title: "UI Guidelines",
      description:
        "Interface foundations for creating clear, consistent, and accessible digital products.",
      status: "Interface design",
      tone: "ui",
      page: "ui" as Page,
    },
    {
      code: "UX",
      title: "UX Guidelines",
      description:
        "Experience principles for shaping useful, usable, and coherent end-to-end journeys.",
      status: "Experience design",
      tone: "ux",
      page: "ux" as Page,
    },
    {
      code: "AI",
      title: "HCAI Guidelines",
      description:
        "Human-centered guidance, design principles, and examples for responsible AI products.",
      status: "Open toolkit",
      tone: "hcai",
      page: "hcai" as Page,
    },
    {
      code: "AU",
      title: "Audit Guidebook",
      description:
        "A structured guide for reviewing products against design, accessibility, and AI criteria.",
      status: "Currently unavailable",
      tone: "audit",
      page: null,
    },
  ]

  return (
    <main className="min-h-screen bg-[#f7faff] text-[#09233f]">
      <nav className="mx-auto flex max-w-[1480px] items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 font-semibold tracking-[-0.02em]">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#006cb8] text-xs font-bold text-white">
            DG
          </span>
          Design Guidebooks
        </div>
        <span className="text-xs font-semibold tracking-[0.15em] text-[#557087] uppercase">
          Resource library
        </span>
      </nav>

      <header className="mx-auto max-w-[1480px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28 lg:pb-16">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#006cb8] uppercase">
          Design knowledge hub
        </p>
        <div className="mt-7 max-w-4xl">
          <h1 className="max-w-4xl text-5xl leading-[0.98] font-semibold tracking-[-0.055em] text-[#082542] sm:text-6xl lg:text-[5.4rem]">
            Practical guidance for designing better products.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#49647d]">
            Choose a guidebook to explore focused principles, patterns, and
            tools for your current design challenge.
          </p>
        </div>
      </header>

      <section
        aria-label="Design guidebooks"
        className="mx-auto max-w-[1480px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {guidebooks.map((guidebook, index) => (
            <article
              aria-disabled={!guidebook.page || undefined}
              className={`guidebook-card guidebook-card-${guidebook.tone}`}
              key={guidebook.title}
            >
              <div className="guidebook-visual">
                <span className="guidebook-code">{guidebook.code}</span>
                <span className="guidebook-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="guidebook-orbit" />
              </div>
              <div className="mt-7 flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`guidebook-status guidebook-status-${guidebook.tone}`}
                  >
                    {guidebook.status}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-[#082542]">
                    {guidebook.title}
                  </h2>
                </div>
                {guidebook.page && (
                  <span className="landing-arrow">
                    <ArrowIcon />
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm leading-6 text-[#5a7186]">
                {guidebook.description}
              </p>
              {guidebook.page && (
                <button
                  aria-label={`Open ${guidebook.title}`}
                  className="guidebook-card-link"
                  onClick={() => navigate(guidebook.page)}
                  type="button"
                />
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function HcaiHome({ navigate }: { navigate: (page: Page) => void }) {
  const tools = [
    {
      number: "01",
      label: "Guidelines",
      title: "Principles & Guidelines",
      description:
        "Explore practical principles for creating reliable, safe, and trustworthy AI experiences and the corresponding design guidelines.",
      items: [
        "9 human-centered guidelines",
        "Design principles with Why and How guidance",
        "Direct links to relevant product examples",
      ],
      page: "principles" as Page,
    },
    {
      number: "02",
      label: "Design library",
      title: "Design Pattern Library",
      description:
        "Filter guidelines and discover feature examples across AI types and products.",
      items: [
        "Product, AI type, and capability filters",
        "Guideline and design-principle matching",
        "Feature examples with implementation guidance",
      ],
      page: "library" as Page,
    },
    {
      number: "03",
      label: "Decision tool",
      title: "AI Decision Matrix",
      description:
        "Count AI risk and ambiguity from answer selections, then locate the decision in a practical 2×2 matrix.",
      items: [
        "Weighted risk and ambiguity scoring",
        "Reverse-scored questions and knockout guardrails",
        "A clear recommendation for human-AI collaboration",
      ],
      page: "decision-matrix" as Page,
    },
  ]
  const useCases = [
    {
      number: "01",
      title: "Shape an AI product concept",
      description:
        "Start with a product type, identify the relevant human-centered goals, and turn them into interface requirements.",
      outcome: "Output: prioritized design principles",
    },
    {
      number: "02",
      title: "Review an interface direction",
      description:
        "Use the guidelines to question control, transparency, safety, and accountability before committing to a design.",
      outcome: "Output: design review prompts",
    },
    {
      number: "03",
      title: "Find an implementation pattern",
      description:
        "Filter the Design Library by product, capability, and principle to find a concrete feature example.",
      outcome: "Output: implementation guidance",
    },
  ]
  const faqs = [
    {
      question: "Who is this toolkit for?",
      answer:
        "It is designed for product designers, UX practitioners, researchers, product managers, and engineering teams working on AI-enabled products.",
    },
    {
      question: "Do I need to use every guideline?",
      answer:
        "No. Start with your product context and risk, then prioritize the goals and principles that are relevant to the people and decisions affected.",
    },
    {
      question: "Are the feature examples prescriptive?",
      answer:
        "They are starting points rather than fixed solutions. Adapt each pattern to your users, domain, technical constraints, and level of risk.",
    },
    {
      question: "When should the toolkit be used?",
      answer:
        "Use it during early concept work, design reviews, implementation planning, and recurring product evaluations as the AI system changes.",
    },
  ]

  return (
    <main className="min-h-screen bg-[#f7faff] text-[#09233f]">
      <button
        className="page-back-button"
        onClick={() => navigate("gateway")}
        type="button"
      >
        ← Back
      </button>
      <nav className="mx-auto flex max-w-[1480px] items-center justify-start px-5 py-6 sm:px-8 lg:px-12">
        <Crumbs navigate={navigate} page="hcai" />
      </nav>

      <header className="mx-auto max-w-[1480px] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-28 lg:pb-24">
        <div className="max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#006cb8] uppercase">
            Human-centered AI toolkit
          </p>
          <h1 className="mt-7 text-5xl leading-[0.98] font-semibold tracking-[-0.055em] text-[#082542] sm:text-6xl lg:text-[5.4rem]">
            Hands-on tools for building effective human-AI experiences.
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-[#49647d]">
            A focused collection of guidelines and design resources for teams
            creating AI products that work with people, not around them.
          </p>
          <button
            className="toolkit-secondary-action mt-9"
            onClick={() =>
              document
                .getElementById("about-toolkit")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            type="button"
          >
            How it works
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-[1480px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-[#bfd8eb] pb-6">
          <div>
            <p className="toolkit-eyebrow">Toolkit resources</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#082542] sm:text-4xl">
              Choose where to begin.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-[#557087]">
            Learn the principles first, or start from your product context and
            work backward from a feature example.
          </p>
        </div>

        <div className="mt-8 grid gap-6">
          {tools.map((tool, index) => (
            <article className="hcai-resource-panel" key={tool.title}>
              <div
                className={`hcai-resource-number ${
                  index === 1 ? "hcai-resource-number-alt" : ""
                }`}
              >
                <span>{tool.number}</span>
                <strong>{tool.label}</strong>
              </div>
              <div className="hcai-resource-content">
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#082542] sm:text-3xl">
                    {tool.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-[#49647d]">
                    {tool.description}
                  </p>
                </div>
                <ul className="grid gap-3">
                  {tool.items.map((item) => (
                    <li className="hcai-resource-item" key={item}>
                      <span aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  className="hcai-resource-action"
                  onClick={() => navigate(tool.page)}
                  type="button"
                >
                  Open {tool.title}
                  <ArrowIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="toolkit-about-section" id="about-toolkit">
        <div className="mx-auto max-w-[1480px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="toolkit-eyebrow toolkit-eyebrow-light">
                How to use the toolkit
              </p>
              <h2 className="mt-4 text-4xl leading-tight font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Connect principles to practical interface decisions.
              </h2>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[1.4rem] bg-white/20 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Choose your context",
                  copy: "Start from a product, AI type, capability, or a human-centered concern that your team needs to address.",
                },
                {
                  number: "02",
                  title: "Review the principles",
                  copy: "Use the HCAI principles to identify the human needs, risks, and responsibilities relevant to the experience.",
                },
                {
                  number: "03",
                  title: "Apply a pattern",
                  copy: "Translate the guidance into interface requirements, then compare your design with the product examples.",
                },
              ].map((item) => (
                <article className="toolkit-about-item" key={item.title}>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="max-w-3xl">
          <p className="toolkit-eyebrow">Use cases and examples</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#082542]">
            Use the toolkit throughout the design process.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {useCases.map((useCase) => (
            <article className="toolkit-use-case" key={useCase.title}>
              <span className="toolkit-use-case-number">{useCase.number}</span>
              <h3>{useCase.title}</h3>
              <p>{useCase.description}</p>
              <strong>{useCase.outcome}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#d7e7f2] bg-white">
        <div className="mx-auto grid max-w-[1480px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-28">
          <div>
            <p className="toolkit-eyebrow">FAQ</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#082542]">
              Questions before you begin.
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details className="toolkit-faq" key={faq.question}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#082542] text-white">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div className="flex items-center gap-3 font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-xs font-bold text-[#006cb8]">
              HC
            </span>
            Human-Centered AI Toolkit
          </div>
          <p className="text-sm text-white/90">
            Practical guidance for responsible human-AI experiences.
          </p>
        </div>
      </footer>
    </main>
  )
}

function CopilotChat({
  expanded,
  onExpandedChange,
}: {
  expanded: boolean
  onExpandedChange: (expanded: boolean) => void
}) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState("")
  const [messages, setMessages] = useState([
    "Hi! I can help you find the right HCAI guideline.",
  ])

  useEffect(() => {
    if (!open) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        onExpandedChange(false)
      }
    }

    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [onExpandedChange, open])

  const sendMessage = () => {
    const message = draft.trim()
    if (!message) return
    setMessages((current) => [...current, message])
    setDraft("")
  }

  return (
    <>
      {open && (
        <aside
          aria-label="HCAI Copilot chat"
          className={`copilot-drawer ${expanded ? "is-expanded" : ""}`}
        >
          <div className="copilot-drawer-header">
            <div className="flex items-center gap-3">
              <span className="copilot-avatar" aria-hidden="true">
                ✦
              </span>
              <div>
                <p className="copilot-title">HCAI Copilot</p>
                <p className="copilot-status">
                  <span />
                  Ready to help
                </p>
              </div>
            </div>
            <div className="copilot-header-actions">
              <button
                aria-label={
                  expanded
                    ? "Make chat panel smaller"
                    : "Make chat panel larger"
                }
                className="copilot-expand"
                onClick={() => onExpandedChange(!expanded)}
                type="button"
              >
                {expanded ? "↙" : "↗"}
              </button>
              <button
                aria-label="Close chat"
                className="copilot-close"
                onClick={() => {
                  setOpen(false)
                  onExpandedChange(false)
                }}
                type="button"
              >
                ×
              </button>
            </div>
          </div>

          <div className="copilot-context">
            <p className="copilot-context-label">Knowledge &amp; context</p>
            <div className="copilot-pills">
              <span>UI Guidelines</span>
              <span>UX Flow</span>
              <span>HCAI</span>
            </div>
          </div>

          <div aria-live="polite" className="copilot-messages">
            {messages.map((message, index) => (
              <div
                className={
                  index === 0
                    ? "copilot-message copilot-message-bot"
                    : "copilot-message copilot-message-user"
                }
                key={`${message}-${index}`}
              >
                {message}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="copilot-suggestions">
                <button
                  onClick={() =>
                    setDraft(
                      "How do I achieve a reliable design for a Dashboard AI product?",
                    )
                  }
                  type="button"
                >
                  How do I achieve a reliable design for a Dashboard AI product?
                </button>
                <button
                  onClick={() =>
                    setDraft(
                      "What HCAI principles should guide an AI dashboard?",
                    )
                  }
                  type="button"
                >
                  What HCAI principles should guide an AI dashboard?
                </button>
                <button
                  onClick={() =>
                    setDraft(
                      "How can I make an AI product feel trustworthy and easy to use?",
                    )
                  }
                  type="button"
                >
                  How can I make an AI product feel trustworthy and easy to use?
                </button>
              </div>
            )}
          </div>

          <div className="copilot-composer">
            <textarea
              aria-label="Message HCAI Copilot"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault()
                  sendMessage()
                }
              }}
              placeholder="Ask an HCAI question..."
              rows={1}
              value={draft}
            />
            <button
              aria-label="Send message"
              disabled={!draft.trim()}
              onClick={sendMessage}
              type="button"
            >
              ↑
            </button>
          </div>
          <p className="copilot-disclaimer">
            Demo assistant · Responses are for demonstration
          </p>
        </aside>
      )}
      <button
        aria-expanded={open}
        aria-label={open ? "Close HCAI Copilot" : "Open HCAI Copilot"}
        className={`copilot-fab ${open ? "is-open" : ""}`}
        onClick={() => {
          setOpen((current) => {
            const next = !current
            if (!next) onExpandedChange(false)
            return next
          })
        }}
        type="button"
      >
        <span aria-hidden="true">✦</span>
      </button>
    </>
  )
}

function PrinciplesPage({
  navigate,
  openGuideline,
}: {
  navigate: (page: Page) => void
  openGuideline: (key: GuidelineKey) => void
}) {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])
  const [selectedPrinciples, setSelectedPrinciples] = useState<string[]>([])
  const [selectedGuidelines, setSelectedGuidelines] = useState<string[]>([])
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const goals = [...new Set(principles.flatMap((principle) => principle.goals))]
  const hasFilters =
    selectedGoals.length > 0 ||
    selectedPrinciples.length > 0 ||
    selectedGuidelines.length > 0
  const visiblePrinciples = principles.filter(
    (principle) =>
      (selectedGoals.length === 0 ||
        selectedGoals.some((goal) => principle.goals.includes(goal))) &&
      (selectedPrinciples.length === 0 ||
        selectedPrinciples.includes(principle.title)) &&
      (selectedGuidelines.length === 0 ||
        selectedGuidelines.some((guideline) =>
          principle.patterns.includes(guideline),
        )),
  )

  const toggleSelection = (
    value: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    )
  }

  const togglePrinciple = (principle: Principle) => {
    const isSelected = selectedPrinciples.includes(principle.title)
    setSelectedPrinciples((current) =>
      isSelected
        ? current.filter((item) => item !== principle.title)
        : [...current, principle.title],
    )
    setSelectedGuidelines((current) =>
      isSelected
        ? current.filter((item) => !principle.patterns.includes(item))
        : [...new Set([...current, ...principle.patterns])],
    )
  }

  const toggleGuideline = (principle: Principle, guideline: string) => {
    setSelectedGuidelines((current) => {
      const next = current.includes(guideline)
        ? current.filter((item) => item !== guideline)
        : [...current, guideline]
      const allSelected = principle.patterns.every((item) => next.includes(item))
      setSelectedPrinciples((principlesSelected) => {
        if (allSelected && !principlesSelected.includes(principle.title)) {
          return [...principlesSelected, principle.title]
        }
        if (!allSelected) {
          return principlesSelected.filter((item) => item !== principle.title)
        }
        return principlesSelected
      })
      return next
    })
  }

  const clearFilters = () => {
    setSelectedGoals([])
    setSelectedPrinciples([])
    setSelectedGuidelines([])
  }

  useEffect(() => {
    if (!isFilterOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFilterOpen(false)
    }

    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [isFilterOpen])

  return (
    <main className="site-page">
      <header className="principles-header page-shell">
        <Crumbs navigate={navigate} page="principles" />
        <h1>Principles of HCAI</h1>
        <p>
          Principles to design and support Human Centered AI. With 9 principles,
          each has their own guidelines and patterns to check.
        </p>
      </header>

      <section
        className="page-shell principles-section"
        aria-label="HCAI principles"
      >
        {isFilterOpen && (
          <button
            aria-label="Close Guidelines filters"
            className="principles-filter-backdrop"
            onClick={() => setIsFilterOpen(false)}
            type="button"
          />
        )}
        <div className="principles-layout">
          <aside
            aria-label="Filter HCAI guidelines"
            className={`principles-filter-panel ${
              isFilterOpen ? "is-open" : ""
            }`}
          >
            <div className="principles-filter-heading">
              <div>
                <h2>Filter Guidelines</h2>
                <span className="principles-filter-count">
                  {visiblePrinciples.length}{" "}
                  {visiblePrinciples.length === 1 ? "guideline" : "guidelines"}
                </span>
              </div>
              <div className="principles-filter-header-actions">
                {hasFilters && (
                  <button onClick={clearFilters} type="button">
                    Clear all
                  </button>
                )}
                <button
                  className="principles-filter-close"
                  onClick={() => setIsFilterOpen(false)}
                  type="button"
                >
                  Close
                </button>
              </div>
            </div>
            <fieldset>
              <legend>Goals</legend>
              <div className="principles-filter-pills">
                {goals.map((goal) => (
                  <button
                    aria-pressed={selectedGoals.includes(goal)}
                    className={
                      selectedGoals.includes(goal) ? "is-selected" : ""
                    }
                    key={goal}
                    onClick={() =>
                      toggleSelection(goal, selectedGoals, setSelectedGoals)
                    }
                    type="button"
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Guidelines</legend>
              {principles.map((principle) => (
                <div className="principles-filter-group" key={principle.title}>
                  <label className="principles-filter-option principles-filter-principle">
                    <input
                      checked={selectedPrinciples.includes(principle.title)}
                      onChange={() => togglePrinciple(principle)}
                      type="checkbox"
                    />
                    <span>{principle.title}</span>
                  </label>
                  {principle.patterns.length > 1 && (
                    <div className="principles-filter-nested-options">
                      {principle.patterns.map((guideline) => (
                        <label
                          className="principles-filter-option"
                          key={guideline}
                        >
                          <input
                            checked={selectedGuidelines.includes(guideline)}
                            onChange={() =>
                              toggleGuideline(principle, guideline)
                            }
                            type="checkbox"
                          />
                          <span>{guideline}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </fieldset>
          </aside>
          <div className="principles-results">
            <div className="principles-mobile-toolbar">
              <button
                className="principles-filter-toggle"
                onClick={() => setIsFilterOpen(true)}
                type="button"
              >
                Filters{hasFilters ? ` (${selectedGoals.length + selectedPrinciples.length + selectedGuidelines.length})` : ""}
              </button>
              <span>
                {visiblePrinciples.length}{" "}
                {visiblePrinciples.length === 1 ? "Guideline" : "Guidelines"}
              </span>
            </div>
            <div className="principles-grid">
              {visiblePrinciples.map((principle, index) => (
                <article
                  aria-label={
                    principle.title === "User Experience"
                      ? principle.title
                      : `${principle.title} — currently unavailable`
                  }
                  aria-disabled={
                    principle.title !== "User Experience" || undefined
                  }
                  className={`principle-card ${
                    principle.title === "User Experience"
                      ? "is-interactive"
                      : "is-disabled grayscale opacity-70"
                  }`}
                  key={principle.title}
                >
                  {principle.title === "User Experience" && (
                    <button
                      aria-label="Open User Experience guidelines"
                      className="card-hit-area"
                      onClick={() => openGuideline("context")}
                      type="button"
                    />
                  )}
                  <span className="principle-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="goal-list">
                    {principle.goals.map((goal) => (
                      <span key={goal}>{goal}</span>
                    ))}
                  </div>
                  <div className="principle-copy">
                    <div className="principle-title-row">
                      <h2>{principle.title}</h2>
                      {principle.title === "User Experience" && (
                        <span className="circle-arrow">
                          <img alt="" src="./assets/ff16e.svg" />
                        </span>
                      )}
                    </div>
                    <p>{principle.description}</p>
                    <div className="pattern-list">
                      {principle.patterns.map((pattern) => (
                        <span key={pattern}>{pattern}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
              {visiblePrinciples.length === 0 && (
                <p className="principles-empty">
                  No guidelines match the selected filters.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="section-divider">
          <img alt="" src="./assets/82d85.svg" />
        </div>
        <section className="sankey-section">
          <details className="overview-accordion" defaultOpen>
            <summary>
              <h2>Sankey Diagram</h2>
              <span aria-hidden="true" className="accordion-indicator">
                +
              </span>
            </summary>
            <div className="overview-accordion-content">
              <p>
                This diagram maps how individual HCAI design guidelines support
                the nine guiding principles and, in turn, contribute to the
                three overarching goals of reliability, trustworthiness, and
                safety.
              </p>
              <p>
                Read it from left to right. Each line begins with a practical
                design guideline, flows into the principle it helps teams
                implement, and ends at the HCAI goal that principle supports.
                Wider clusters indicate areas where several guidelines
                contribute to the same principle or goal. Use the relationships
                to trace a product decision back to its intended human-centered
                outcome and to identify where one guideline can support more
                than one goal.
              </p>
              <img
                alt="Sankey diagram showing relationships between HCAI design guidelines, principles, and goals"
                className="sankey-image"
                src="./assets/804a0.png"
              />
            </div>
          </details>
        </section>
        <div className="section-divider">
          <img alt="" src="./assets/82d85.svg" />
        </div>
        <section className="references overview-references">
          <details className="overview-accordion">
            <summary>
              <h2>References</h2>
              <span aria-hidden="true" className="accordion-indicator">
                +
              </span>
            </summary>
            <div className="overview-accordion-content">
              <p>
                [2] Göbels, V. P., Fischer-Preßler, D., Guhl, J., Manca, T.,
                Alischer, N., & Kutz, J. (2026). Aligning AI with human values:
                Design principles for human-centered AI.{" "}
                <a
                  href="https://doi.org/10.1016/j.procir.2026.05.296"
                  rel="noreferrer"
                  target="_blank"
                >
                  https://doi.org/10.1016/j.procir.2026.05.296
                </a>
              </p>
              <p>
                [3] International Organization for Standardization. (2020).
                Ergonomics of human-system interaction — Part 110.
              </p>
            </div>
          </details>
        </section>
      </section>
    </main>
  )
}

function DoAvoid({
  content,
  compact = false,
}: {
  content: GuidelineContent
  compact?: boolean
}) {
  return (
    <div className={`do-avoid-grid ${compact ? "is-compact" : ""}`}>
      <article className="example-card do-card">
        <span className="example-label">Do</span>
        <img alt="Recommended interface example" src={content.doImage} />
        <ul>
          {content.doItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
      <article className="example-card avoid-card">
        <span className="example-label">Avoid</span>
        <img alt="Interface example to avoid" src={content.avoidImage} />
        <ul>
          {content.avoidItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
    </div>
  )
}

function GuidelinePage({
  active,
  navigate,
  setActive,
}: {
  active: GuidelineKey
  navigate: (page: Page) => void
  setActive: (key: GuidelineKey) => void
}) {
  const content = guidelineContent[active]
  return (
    <main className="site-page">
      <div className="page-shell detail-shell">
        <Crumbs navigate={navigate} page="guideline" />
        <header className="guideline-hero">
          <h1>User Experience</h1>
          <p>
            Create AI experiences that understand the user’s context, remain
            easy to use, and provide meaningful feedback throughout the
            interaction. Use the following design principles to translate this
            guideline into concrete interface decisions, interaction patterns,
            and implementation requirements.
          </p>
        </header>

        <div className="detail-layout">
          <aside className="guideline-sidebar">
            <strong>Guidelines</strong>
            {(["context", "usability", "feedback"] as GuidelineKey[]).map(
              (key) => (
                <button
                  className={active === key ? "active" : ""}
                  key={key}
                  onClick={() => setActive(key)}
                  type="button"
                >
                  {guidelineContent[key].label}
                </button>
              ),
            )}
          </aside>

          <article className="guideline-article">
            <span className="eyebrow">{content.label}</span>
            <h2>{content.title}</h2>
            {content.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Divider />
            <h3>Pattern</h3>
            {content.pattern.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <DoAvoid content={content} />
            <Divider />
            <section className="references">
              <h3>References</h3>
              <p>
                In addition to the academic and industry references listed
                below, recommendations, best practices, and examples draw from
                user research studies and design explorations.
              </p>
              <ol>
                {content.references.map((reference) => (
                  <li key={reference}>{reference}</li>
                ))}
              </ol>
            </section>
            <Divider />
            <button
              className="text-link"
              onClick={() => navigate("library")}
              type="button"
            >
              Check examples for product →
            </button>
          </article>
        </div>
      </div>
    </main>
  )
}

function Divider() {
  return (
    <div className="section-divider">
      <img alt="" src="./assets/414ea.svg" />
    </div>
  )
}

function LibraryPage({ navigate }: { navigate: (page: Page) => void }) {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedCapabilities, setSelectedCapabilities] = useState<string[]>([])
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  useEffect(() => {
    if (!isFilterOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFilterOpen(false)
    }

    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [isFilterOpen])

  const toggleFilter = (
    value: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    )
  }

  const filteredProducts = products.filter(([product]) => {
    const filterData = productFilterData[product]
    return (
      (selectedProducts.length === 0 || selectedProducts.includes(product)) &&
      (selectedTypes.length === 0 ||
        selectedTypes.some((type) => filterData.types.includes(type))) &&
      (selectedCapabilities.length === 0 ||
        selectedCapabilities.some((capability) =>
          filterData.capabilities.includes(capability),
        ))
    )
  })

  const hasFilters =
    selectedProducts.length > 0 ||
    selectedTypes.length > 0 ||
    selectedCapabilities.length > 0

  const activeFilters = [
    ...selectedProducts.map((value) => ({ group: "product", value })),
    ...selectedTypes.map((value) => ({ group: "type", value })),
    ...selectedCapabilities.map((value) => ({ group: "capability", value })),
  ]

  const removeFilter = (group: string, value: string) => {
    if (group === "product") {
      setSelectedProducts((current) => current.filter((item) => item !== value))
    } else if (group === "type") {
      setSelectedTypes((current) => current.filter((item) => item !== value))
    } else {
      setSelectedCapabilities((current) =>
        current.filter((item) => item !== value),
      )
    }
  }

  const clearFilters = () => {
    setSelectedProducts([])
    setSelectedTypes([])
    setSelectedCapabilities([])
  }

  return (
    <main className="site-page">
      <header className="library-header">
        <div className="page-shell">
          <Crumbs navigate={navigate} page="library" />
          <h1>HCAI Design Library</h1>
          <p>
            Browse human-centered AI guidelines and feature examples, then
            refine the library by guideline or product context.
          </p>
        </div>
      </header>
      <div className="page-shell library-layout">
        {isFilterOpen && (
          <button
            aria-label="Close filters"
            className="filter-drawer-backdrop"
            onClick={() => setIsFilterOpen(false)}
            type="button"
          />
        )}
        <aside
          aria-label="Filter products"
          className={`filter-panel ${isFilterOpen ? "is-open" : ""}`}
        >
          <div className="filter-panel-heading">
            <h2>Refine results</h2>
            <div className="filter-panel-actions">
              <button
                aria-label="Close filters"
                className="filter-close-button"
                onClick={() => setIsFilterOpen(false)}
                type="button"
              >
                Close
              </button>
              {hasFilters && (
              <button
                className="clear-filters"
                onClick={clearFilters}
                type="button"
              >
                Clear all
              </button>
              )}
            </div>
          </div>
          <fieldset>
            <legend>AI Product</legend>
            <div className="filter-chips">
              {products.map(([product]) => (
                <button
                  aria-pressed={selectedProducts.includes(product)}
                  className={
                    selectedProducts.includes(product) ? "selected" : ""
                  }
                  key={product}
                  onClick={() =>
                    toggleFilter(product, selectedProducts, setSelectedProducts)
                  }
                  type="button"
                >
                  {product}
                </button>
              ))}
            </div>
          </fieldset>
          <details open>
            <summary>
              <span>AI Type</span>
              <small>
                {selectedTypes.length > 0
                  ? `${selectedTypes.length} selected`
                  : "Any"}
              </small>
              <img alt="" src="./assets/d41e2.svg" />
            </summary>
            <div className="filter-chips filter-detail-options">
              {aiTypes.map((type) => (
                <button
                  aria-pressed={selectedTypes.includes(type)}
                  className={selectedTypes.includes(type) ? "selected" : ""}
                  key={type}
                  onClick={() =>
                    toggleFilter(type, selectedTypes, setSelectedTypes)
                  }
                  type="button"
                >
                  {type}
                </button>
              ))}
            </div>
          </details>
          <details open>
            <summary>
              <span>AI Capability</span>
              <small>
                {selectedCapabilities.length > 0
                  ? `${selectedCapabilities.length} selected`
                  : "Any"}
              </small>
              <img alt="" src="./assets/d41e2.svg" />
            </summary>
            <div className="filter-chips filter-detail-options">
              {aiCapabilities.map((capability) => (
                <button
                  aria-pressed={selectedCapabilities.includes(capability)}
                  className={
                    selectedCapabilities.includes(capability) ? "selected" : ""
                  }
                  key={capability}
                  onClick={() =>
                    toggleFilter(
                      capability,
                      selectedCapabilities,
                      setSelectedCapabilities,
                    )
                  }
                  type="button"
                >
                  {capability}
                </button>
              ))}
            </div>
          </details>
          <button
            className="filter-done-button"
            onClick={() => setIsFilterOpen(false)}
            type="button"
          >
            Show {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </button>
        </aside>
        <section className="products-section">
          <div className="products-heading">
            <div>
              <h2>AI Product</h2>
              <p>
                Start with the type of product. Open a card, then check its
                pattern guides.
              </p>
            </div>
            <div className="products-heading-actions">
              <button
                className="filter-toggle-button"
                onClick={() => setIsFilterOpen(true)}
                type="button"
              >
                Filters{hasFilters ? ` (${activeFilters.length})` : ""}
              </button>
              <span>
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "Product" : "Products"}
              </span>
            </div>
          </div>
          {hasFilters && (
            <div aria-label="Selected filters" className="active-filter-pills">
              {activeFilters.map(({ group, value }) => (
                <button
                  aria-label={`Remove ${value} filter`}
                  className="active-filter-pill"
                  key={`${group}-${value}`}
                  onClick={() => removeFilter(group, value)}
                  type="button"
                >
                  {value}
                  <span aria-hidden="true">×</span>
                </button>
              ))}
              <button
                className="active-filter-clear"
                onClick={clearFilters}
                type="button"
              >
                Clear all
              </button>
            </div>
          )}
          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map(([product, description]) => (
                <article
                  aria-disabled={product !== "Dashboard" || undefined}
                  className={`product-card ${
                    product === "Dashboard" ? "selected" : "is-disabled"
                  }`}
                  key={product}
                >
                  <button
                    aria-label={
                      product === "Dashboard"
                        ? "Open Dashboard patterns"
                        : `${product} patterns are not currently available`
                    }
                    className="card-hit-area"
                    disabled={product !== "Dashboard"}
                    onClick={() => navigate("dashboard")}
                    type="button"
                  />
                  <div className="product-preview" />
                  <div className="product-title-row">
                    <h3>{product}</h3>
                    <span className="circle-arrow">
                      <img alt="" src="./assets/01b37.svg" />
                    </span>
                  </div>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-product-state">
              No products match the selected filters. Adjust a filter or clear
              all to view the full library.
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

function DashboardPage({
  navigate,
  openGuideline,
}: {
  navigate: (page: Page) => void
  openGuideline: (key: GuidelineKey) => void
}) {
  const dashboardSections = [
    {
      key: "context" as GuidelineKey,
      content: {
        ...guidelineContent.context,
        doImage: "./assets/bd38a.png",
        avoidImage: "./assets/06498.png",
        doItems: [
          "AI label and confidence badge sit next to the title.",
          "An info icon opens a tooltip saying what the forecast is based on.",
        ],
        avoidItems: guidelineContent.context.avoidItems.slice(0, 2),
      },
    },
    {
      key: "usability" as GuidelineKey,
      content: {
        ...guidelineContent.usability,
        doImage: "./assets/85016.png",
        avoidImage: "./assets/a4ba4.png",
        doItems: [
          "A labelled “Ask AI” button sits in the widget header, in a consistent place.",
          "Suggested questions use everyday language.",
        ],
        avoidItems: [
          "AI entry is an unlabelled sparkle icon among identical icon-only buttons.",
          "Missing explanation because there is no basis, confidence value, or info icon.",
        ],
      },
    },
    {
      key: "feedback" as GuidelineKey,
      content: {
        ...guidelineContent.feedback,
        doItems: [
          "Floating panel directly next to the AI feature, easily dismissible.",
          "Clearly states how the user benefits from helping.",
          "Offers binary choices, quick chips, or a detailed text option.",
          "Explains what happens to the submitted data and notes.",
        ],
        avoidItems: [
          "Screen-blocking modal that stops the user workflow.",
          "Demanding language with no clear benefit to the user.",
          "Forces users to write detailed text without quick options.",
          "Uses vague wording about where the feedback data goes.",
        ],
      },
    },
  ]

  return (
    <main className="site-page">
      <div className="page-shell dashboard-shell">
        <Crumbs navigate={navigate} page="dashboard" />
        <header className="dashboard-header">
          <h1>Dashboard Design Pattern</h1>
          <p>
            Pattern guides to design a Human Centered Dashboard with AI-infused
            features. Choose one of the principles, check the guidelines and use
            it to compass your design.
          </p>
        </header>
        <div className="dashboard-layout">
          <aside className="guideline-sidebar dashboard-sidebar">
            <strong>Principles</strong>
            <button className="active" type="button">
              User Experience
            </button>
            <button type="button">Ethical Alignment</button>
            <button type="button">Safety & Reliability </button>
            <button type="button">Transparency & Explainability</button>
            <button type="button">Accountability & Responsibility</button>
            <button type="button">Human Augmentation</button>
            <button type="button">Human-Led Collaboration</button>
            <button type="button">Sustainability</button>
            <button type="button">Human Controllability</button>
          </aside>
          <div className="dashboard-content">
            <article className="dashboard-principle">
              <h2>User Experience</h2>
              <div className="dark-pills mt-2">
                <span>Context-Awareness</span>
                <span>Usability</span>
                <span>Feedback</span>
              </div>
              <p>
                Create AI experiences that understand the user’s context, remain
                easy to use, and provide meaningful feedback throughout the
                interaction.
              </p>
            </article>
            {dashboardSections.map(({ key, content }, index) => (
              <section className="dashboard-pattern" key={key}>
                <div className="pattern-heading">
                  <h2>{content.title}</h2>
                  <button onClick={() => openGuideline(key)} type="button">
                    {content.label}
                    <img alt="" src="./assets/94180.svg" />
                  </button>
                </div>
                <DoAvoid compact content={content} />
                {index < dashboardSections.length - 1 && <Divider />}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

function App() {
  const [page, setPage] = useState<Page>(() =>
    window.location.hash === "#ai-decision-matrix"
      ? "decision-matrix"
      : "gateway",
  )
  const [copilotExpanded, setCopilotExpanded] = useState(false)
  const [activeGuideline, setActiveGuideline] =
    useState<GuidelineKey>("context")

  const navigate = (next: Page) => {
    setPage(next)
    if (next === "decision-matrix") {
      window.history.pushState({}, "", "#ai-decision-matrix")
    } else if (window.location.hash === "#ai-decision-matrix") {
      window.history.pushState({}, "", window.location.pathname + window.location.search)
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const openGuideline = (key: GuidelineKey) => {
    setActiveGuideline(key)
    navigate("guideline")
  }

  useEffect(() => {
    const handleHashChange = () => {
      setPage(
        window.location.hash === "#ai-decision-matrix"
          ? "decision-matrix"
          : "gateway",
      )
    }
    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  useEffect(() => {
    const titles: Partial<Record<Page, string>> = {
      gateway: "Design Guidebooks",
      hcai: "Human-Centered AI Toolkit",
      ui: "UI Guidelines",
      ux: "UX Guidelines",
      principles: "Principles of HCAI",
      library: "HCAI Design Library",
      dashboard: "Dashboard Design Pattern",
      "decision-matrix": "AI Decision Matrix",
    }
    document.title =
      titles[page] ?? `${guidelineContent[activeGuideline].label} | HCAI`
  }, [activeGuideline, page])

  return (
    <div className={copilotExpanded ? "app-shell copilot-layout" : "app-shell"}>
      {page === "gateway" && <GuidebookHub navigate={navigate} />}
      {page === "hcai" && <HcaiHome navigate={navigate} />}
      {page === "ui" && <UIContent onBack={() => navigate("gateway")} />}
      {page === "ux" && <UXContent onBack={() => navigate("gateway")} />}
      {page === "principles" && (
        <PrinciplesPage navigate={navigate} openGuideline={openGuideline} />
      )}
      {page === "guideline" && (
        <GuidelinePage
          active={activeGuideline}
          navigate={navigate}
          setActive={setActiveGuideline}
        />
      )}
      {page === "library" && <LibraryPage navigate={navigate} />}
      {page === "dashboard" && (
        <DashboardPage navigate={navigate} openGuideline={openGuideline} />
      )}
      {page === "decision-matrix" && <DecisionMatrixPage navigate={navigate} />}
      <CopilotChat
        expanded={copilotExpanded}
        onExpandedChange={setCopilotExpanded}
      />
    </div>
  )
}

export default App
