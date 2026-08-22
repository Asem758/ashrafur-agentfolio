import imgResumeBuilder from "@/assets/projects/ai-resume-builder.jpg";
import imgSupportAgent from "@/assets/projects/ai-support-agent.jpg";
import imgWorkflowAutomation from "@/assets/projects/workflow-automation.jpg";
import imgContentCms from "@/assets/projects/ai-content-cms.jpg";
import imgDataAssistant from "@/assets/projects/ai-data-assistant.jpg";
import imgWebsiteBuilder from "@/assets/projects/ai-website-builder.jpg";
import imgTaskAssistant from "@/assets/projects/ai-task-assistant.jpg";

export type ProjectCategory =
  | "AI Automation"
  | "AI Agents"
  | "AI Applications"
  | "Vibe Coding";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  tools: string[];
  aiComponents: string[];
  flow: string[];
  outcomes: string[];
  challenges: string[];
  lessons: string[];
  future: string[];
  role: string;
  timeline: string;
  github: string;
  featured: boolean;
};

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "AI Automation",
  "AI Agents",
  "AI Applications",
  "Vibe Coding",
];

export const projects: Project[] = [
  {
    slug: "ai-resume-builder",
    title: "AI Resume Builder Pro",
    tagline: "AI-powered resume creation, ATS analysis, and career assistance.",
    category: "AI Applications",
    image: imgResumeBuilder,
    imageAlt:
      "AI Resume Builder Pro dashboard showing a resume editor and ATS compatibility score",
    summary:
      "A full AI-powered resume platform that drafts, optimizes, and scores resumes against applicant tracking systems — turning hours of editing into a guided, intelligent workflow.",
    overview:
      "AI Resume Builder Pro helps job seekers go from a blank page to an ATS-ready resume in minutes. Users describe their experience in plain language, and the system drafts structured, role-targeted resume content, then continuously scores it against ATS heuristics and job descriptions.",
    problem:
      "Most job seekers struggle with two things: writing about themselves and getting past applicant tracking systems. Existing builders offer static templates but no intelligence — users still guess which keywords matter and whether their resume will survive automated screening.",
    solution:
      "An LLM-driven pipeline that converts raw career details into polished resume sections, paired with an ATS analysis engine that scores keyword coverage, formatting safety, and impact language. Every suggestion is explainable, so users learn while they build.",
    features: [
      "Natural-language resume drafting from a short career interview",
      "Real-time ATS compatibility score with keyword-gap analysis",
      "Job-description matching — paste a posting, get targeted rewrites",
      "Impact-rewriter that turns duties into quantified achievements",
      "Multiple export formats with ATS-safe templates",
      "Version history so users can A/B test resumes per application",
    ],
    tools: ["React", "TypeScript", "OpenAI API", "Node.js", "Tailwind CSS"],
    aiComponents: [
      "Structured-output LLM chains for section drafting",
      "Prompt templates tuned per resume section",
      "ATS scoring heuristics combined with LLM keyword extraction",
    ],
    flow: [
      "User answers a short guided career interview",
      "LLM drafts each resume section with structured JSON output",
      "ATS engine scores the document and flags keyword gaps",
      "User accepts, edits, or regenerates individual suggestions",
      "Final resume is exported in an ATS-safe format",
    ],
    outcomes: [
      "Resume creation time reduced from hours to under 15 minutes in user testing",
      "Explainable ATS scoring replaced guesswork with concrete fixes",
      "Iterative regeneration loop kept users in control of the AI output",
    ],
    challenges: [
      "LLM outputs occasionally invented achievements — solved with strict structured outputs and grounding rules tied to user-provided facts",
      "ATS parsing rules vary widely — built the scorer as a transparent rule set rather than a black box",
    ],
    lessons: [
      "Grounding and structured outputs matter more than prompt length",
      "Users trust AI suggestions when the reasoning is visible",
    ],
    future: [
      "Cover-letter generation from the same career profile",
      "Interview prep agent trained on the target job description",
    ],
    role: "Design & Development",
    timeline: "2026",
    github: "https://github.com/Asem758",
    featured: true,
  },
  {
    slug: "ai-customer-support-agent",
    title: "AI Customer Support Agent",
    tagline: "An intelligent support agent that answers, routes, and escalates.",
    category: "AI Agents",
    image: imgSupportAgent,
    imageAlt:
      "AI customer support agent dashboard with chat, ticket routing, and sentiment analysis",
    summary:
      "A production-style support agent that resolves common customer questions autonomously, routes edge cases to the right team, and drafts human handoff summaries — with sentiment awareness throughout.",
    overview:
      "This project is an AI support agent built around tool calling and retrieval. It answers product questions from a knowledge base, performs actions like order lookups through tools, and escalates to humans with a clean summary when confidence or sentiment drops.",
    problem:
      "Support teams drown in repetitive tickets — order status, refunds, password resets — while genuinely complex issues wait in the same queue. Hiring linearly with ticket volume is expensive and slow.",
    solution:
      "An agent architecture with three layers: a retrieval-grounded responder for FAQs, tool calling for transactional queries (order lookup, subscription status), and a routing policy that escalates based on confidence, topic, and detected sentiment. Humans receive a summary, not a transcript to dig through.",
    features: [
      "Knowledge-base-grounded answers with source citations",
      "Tool calling for order status, refunds, and account actions",
      "Confidence-based escalation with auto-generated handoff summaries",
      "Sentiment detection that prioritizes frustrated customers",
      "Agent dashboard with resolution analytics and deflection rate",
      "Guardrails that keep the agent inside approved policies",
    ],
    tools: [
      "OpenAI API",
      "LangChain",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "React",
    ],
    aiComponents: [
      "RAG over help-center documents",
      "Function/tool calling layer for transactional queries",
      "Sentiment and intent classification for routing",
    ],
    flow: [
      "Customer message is classified by intent and sentiment",
      "Retrieval pulls relevant knowledge-base passages",
      "Agent drafts an answer and calls tools when actions are needed",
      "Low-confidence or high-frustration conversations escalate with a summary",
      "Every resolution feeds analytics for deflection reporting",
    ],
    outcomes: [
      "Resolved the majority of repetitive tickets without human touch in testing",
      "Escalation summaries cut agent ramp-up time per ticket dramatically",
      "Routing accuracy improved after adding sentiment as a first-class signal",
    ],
    challenges: [
      "Hallucinated policy answers — fixed with strict retrieval grounding and refusal behavior when sources are missing",
      "Tool-call loops — bounded with max-step limits and explicit termination conditions",
    ],
    lessons: [
      "A good escalation is a feature, not a failure",
      "Guardrails and evaluation sets are what separate a demo from a product",
    ],
    future: [
      "Multi-channel support (email, WhatsApp, Messenger)",
      "Auto-drafting of new knowledge-base articles from resolved tickets",
    ],
    role: "Agent Architecture & Development",
    timeline: "2026",
    github: "https://github.com/Asem758",
    featured: true,
  },
  {
    slug: "workflow-automation-platform",
    title: "Business Workflow Automation Platform",
    tagline: "AI agents and workflow automation for repetitive business processes.",
    category: "AI Automation",
    image: imgWorkflowAutomation,
    imageAlt:
      "Node-based workflow canvas connecting a webhook trigger, AI agent, GPT-4, Google Sheets, and Slack",
    summary:
      "A visual automation platform that chains webhooks, AI agents, spreadsheets, and messaging tools into reliable business workflows — built around real operations like lead intake, invoicing, and reporting.",
    overview:
      "Built around n8n-style node graphs, this platform lets a business encode its repetitive processes as visual workflows: a trigger fires, an AI agent enriches or decides, and downstream systems update automatically. Every run is logged, retryable, and observable.",
    problem:
      "Small teams lose entire days to copy-paste operations: moving form submissions into sheets, chasing approvals, compiling weekly reports. The work is simple but relentless, and errors compound quietly.",
    solution:
      "Event-driven workflows with AI decision nodes. A webhook intake normalizes incoming data, an LLM node classifies and extracts, and connector nodes write to sheets, CRMs, and chat. Failed runs retry with backoff and alert with context, not just an error code.",
    features: [
      "Visual node-based workflow builder with run history",
      "AI decision nodes for classification, extraction, and drafting",
      "Connectors for webhooks, Google Sheets, Slack, and email",
      "Retry policy, dead-letter queue, and run-level observability",
      "Human-in-the-loop approval steps for sensitive actions",
      "Template library for common business processes",
    ],
    tools: ["n8n", "Make", "Webhooks", "OpenAI API", "Node.js", "REST APIs"],
    aiComponents: [
      "LLM extraction and classification nodes",
      "Prompt-versioned decision steps with fallback behavior",
      "Auto-generated human-readable run summaries",
    ],
    flow: [
      "A trigger (webhook, schedule, or email) starts a run",
      "Data is validated and normalized into a standard shape",
      "An AI node classifies, extracts, or drafts the decision",
      "Connector nodes update sheets, CRMs, and chat channels",
      "Runs are logged with retries and alerting on failure",
    ],
    outcomes: [
      "Eliminated hours of weekly manual data entry in pilot workflows",
      "Failed runs became diagnosable in seconds through run-level logs",
      "Human approval steps made automation acceptable for finance-adjacent tasks",
    ],
    challenges: [
      "Third-party API rate limits — added queueing and backoff per connector",
      "Workflow sprawl — introduced naming, ownership, and template conventions",
    ],
    lessons: [
      "Observability is the difference between automation and a ticking time bomb",
      "Design for the failure path first; the happy path takes care of itself",
    ],
    future: [
      "Natural-language workflow generation from a process description",
      "Usage-based analytics to find the next automation candidate",
    ],
    role: "Automation Architecture & Development",
    timeline: "2026",
    github: "https://github.com/Asem758",
    featured: true,
  },
  {
    slug: "ai-content-cms",
    title: "AI Content Management System",
    tagline: "AI-assisted content generation, scheduling, and publishing.",
    category: "AI Applications",
    image: imgContentCms,
    imageAlt:
      "AI content management system with content library, AI editor, and publishing calendar",
    summary:
      "A CMS where AI handles the heavy lifting of drafting, repurposing, and scheduling content — while editors keep final say through a review-first publishing workflow.",
    overview:
      "This CMS combines a traditional content library with AI generation at every step: brief-to-draft generation, tone rewriting, multi-channel repurposing, and a scheduling calendar that queues approved pieces for publication.",
    problem:
      "Content teams spend more time on production mechanics — drafting variants, formatting per channel, scheduling — than on ideas. Quality slips and calendars drift when everything is manual.",
    solution:
      "An AI-assisted pipeline with editorial control: the AI drafts from a structured brief, suggests channel variants, and proposes schedule slots, but nothing publishes without human approval. Brand voice is enforced through a style profile applied to every generation.",
    features: [
      "Brief-to-draft generation with a brand voice profile",
      "One-click repurposing across blog, LinkedIn, and newsletter formats",
      "Editorial calendar with AI-suggested scheduling",
      "Review workflow with approval gates before publishing",
      "SEO metadata suggestions per piece",
      "Content performance tagging for iterative improvement",
    ],
    tools: ["React", "Next.js", "TypeScript", "OpenAI API", "PostgreSQL"],
    aiComponents: [
      "Style-profile-conditioned generation",
      "Channel-aware rewriting chains",
      "Metadata and summary extraction",
    ],
    flow: [
      "Editor creates a structured content brief",
      "AI generates a draft conditioned on the brand voice profile",
      "Channel variants are produced for social and newsletter",
      "Editor reviews, edits, and approves each piece",
      "Approved content is scheduled and published on the calendar",
    ],
    outcomes: [
      "Draft production time cut substantially while editorial standards held",
      "Channel repurposing went from an afternoon task to a one-click step",
      "Approval gates kept AI output accountable to a human editor",
    ],
    challenges: [
      "Voice drift across long sessions — solved with a persisted style profile injected into every prompt",
      "Over-eager auto-scheduling — moved to suggestion-only scheduling after editor feedback",
    ],
    lessons: [
      "AI is a drafting engine; editorial judgment is the product",
      "Structured briefs produce far better drafts than freeform prompts",
    ],
    future: [
      "Analytics-driven topic suggestions",
      "Multi-language content variants",
    ],
    role: "Design & Development",
    timeline: "2026",
    github: "https://github.com/Asem758",
    featured: false,
  },
  {
    slug: "ai-data-analysis-assistant",
    title: "AI Data Analysis Assistant",
    tagline: "Ask questions about your data in plain language.",
    category: "AI Applications",
    image: imgDataAssistant,
    imageAlt:
      "AI data analysis assistant with generated charts and a natural-language query interface",
    summary:
      "Upload a dataset, ask questions in plain English, and get charts, tables, and explanations back — an LLM analyst that writes and validates its own queries against your data.",
    overview:
      "This assistant turns natural-language questions into executable analysis. The LLM generates a query or pandas-style transformation, the system runs it in a sandbox, and the result is rendered as the right visualization with a plain-language explanation of what it means.",
    problem:
      "Business data sits in spreadsheets while the people who need answers don't write SQL or pandas. Every question becomes a request ticket to someone technical, and insight arrives days late.",
    solution:
      "A guarded text-to-analysis pipeline: schema-aware prompting generates candidate queries, a validation layer checks them against the actual columns and types, results render as charts chosen by data shape, and the LLM explains findings with the caveat language a careful analyst would use.",
    features: [
      "CSV/Excel upload with automatic schema detection",
      "Natural-language querying with validated generated code",
      "Automatic chart selection based on result shape",
      "Follow-up questions with conversational context",
      "Exportable analysis summaries for reports",
      "Guardrails against destructive or out-of-scope operations",
    ],
    tools: ["Python", "OpenAI API", "React", "TypeScript", "Recharts"],
    aiComponents: [
      "Schema-grounded text-to-query generation",
      "Self-validation and retry on execution errors",
      "Result summarization with uncertainty framing",
    ],
    flow: [
      "User uploads a dataset and the schema is profiled",
      "A question is translated into a candidate query by the LLM",
      "The query is validated and executed in a sandbox",
      "Results render as the chart type that fits the data shape",
      "The assistant explains the finding in plain language",
    ],
    outcomes: [
      "Non-technical users answered their own data questions in seconds",
      "Validation-and-retry cut failed generations to near zero in testing",
      "Explanation layer prevented confident misreading of charts",
    ],
    challenges: [
      "LLMs inventing column names — fixed by injecting the exact schema into every prompt",
      "Ambiguous questions — added clarifying-question behavior instead of guessing",
    ],
    lessons: [
      "Schema grounding beats clever prompting",
      "A good assistant says 'I'm not sure' more often than a bad one",
    ],
    future: [
      "Scheduled insight digests delivered by email",
      "Joining multiple datasets through a semantic layer",
    ],
    role: "Design & Development",
    timeline: "2026",
    github: "https://github.com/Asem758",
    featured: false,
  },
  {
    slug: "ai-website-builder",
    title: "AI Website Builder",
    tagline: "Natural language in, working website components out.",
    category: "Vibe Coding",
    image: imgWebsiteBuilder,
    imageAlt:
      "AI website builder converting a natural-language prompt into a live website preview",
    summary:
      "A vibe-coding experiment turned product: describe a site in plain language and watch production-quality components assemble in a live preview — then refine by conversation.",
    overview:
      "This builder converts natural-language intent into real component code. Instead of dragging blocks, users describe sections, style, and content; the system streams generated components into a live preview and keeps a versioned history of every iteration.",
    problem:
      "Traditional site builders force users to learn a tool's mental model — grids, blocks, settings panels. Most people already know what they want; they just can't express it in drag-and-drop.",
    solution:
      "Conversational generation over a constrained component system. The LLM emits typed component trees from a curated design system — never freeform HTML — so output stays responsive, accessible, and on-brand. Iteration happens by follow-up instruction, not property panels.",
    features: [
      "Prompt-to-page generation with streaming live preview",
      "Conversational refinement — 'make the hero bolder' just works",
      "Curated component system guaranteeing responsive, accessible output",
      "Version history with one-click rollback",
      "Theme controls for color, type, and density",
      "Export to clean, readable production code",
    ],
    tools: ["React", "TypeScript", "OpenAI API", "Tailwind CSS", "Vite"],
    aiComponents: [
      "Structured component-tree generation (typed JSON, not raw HTML)",
      "Design-system-constrained prompting",
      "Intent-diff refinement for follow-up instructions",
    ],
    flow: [
      "User describes the site or section in natural language",
      "The LLM emits a typed component tree from the design system",
      "Components stream into the live preview",
      "Follow-up messages refine layout, copy, and style",
      "The result exports as clean, human-readable code",
    ],
    outcomes: [
      "First-draft landing pages generated in under a minute in testing",
      "Constrained generation eliminated broken layouts entirely",
      "Exported code stayed readable enough for developers to extend",
    ],
    challenges: [
      "Freeform HTML generation produced fragile layouts — moved to typed component trees",
      "Refinement requests that conflicted — added intent-diffing so follow-ups change only what was asked",
    ],
    lessons: [
      "Constraints are what make AI output production-grade",
      "Vibe coding works when the system, not the user, owns consistency",
    ],
    future: [
      "Multi-page site generation with shared navigation",
      "One-click deploy to hosting",
    ],
    role: "Design & Development",
    timeline: "2026",
    github: "https://github.com/Asem758",
    featured: false,
  },
  {
    slug: "ai-task-productivity-assistant",
    title: "AI Task & Productivity Assistant",
    tagline: "An intelligent assistant for tasks, scheduling, and reminders.",
    category: "AI Agents",
    image: imgTaskAssistant,
    imageAlt:
      "AI productivity assistant with a smart task board and scheduling suggestions",
    summary:
      "A personal operations copilot: it captures tasks from natural language, plans your day around priorities and deadlines, and automates the reminders and follow-ups that usually slip.",
    overview:
      "This assistant blends a smart task board with an agentic planner. Tasks arrive in any format — a sentence, a forwarded email, a voice-note transcript — and the agent extracts, schedules, and sequences them, then nudges you at the right time through your preferred channel.",
    problem:
      "Productivity tools store tasks but don't reduce the thinking. Deciding what to do next, when, and what to drop is the real workload — and it's exactly what existing apps leave to you.",
    solution:
      "An agent that owns the meta-work: it extracts tasks from unstructured input, estimates effort, proposes a day plan against your calendar, and re-plans when reality changes. Reminders are contextual — tied to deadlines and dependencies, not just times.",
    features: [
      "Natural-language task capture with automatic structuring",
      "AI day-planning around calendar, deadlines, and effort estimates",
      "Automatic re-planning when tasks slip or priorities change",
      "Contextual reminders and follow-up nudges",
      "Recurring workflow automation (weekly reviews, reports)",
      "Focus mode that batches low-priority interruptions",
    ],
    tools: [
      "OpenAI API",
      "TypeScript",
      "React",
      "Node.js",
      "Zapier",
      "Webhooks",
    ],
    aiComponents: [
      "Task extraction from unstructured text",
      "Priority and effort estimation",
      "Planning agent with calendar tool access",
    ],
    flow: [
      "Tasks are captured from text, email, or integrations",
      "The agent structures each task with effort and deadline metadata",
      "A daily plan is proposed against the real calendar",
      "The agent monitors progress and re-plans when things change",
      "Reminders and summaries arrive through the user's channel",
    ],
    outcomes: [
      "Daily planning dropped from a manual ritual to a one-tap approval",
      "Contextual reminders outperformed fixed alarms in personal testing",
      "Weekly review automation surfaced dropped commitments reliably",
    ],
    challenges: [
      "Over-scheduling — the agent initially packed days unrealistically; effort estimation and buffer rules fixed it",
      "Notification fatigue — batched low-priority nudges into digests",
    ],
    lessons: [
      "The value is in re-planning, not planning",
      "An assistant that interrupts less gets trusted more",
    ],
    future: [
      "Team mode with shared workloads and delegation",
      "Voice-first capture through a mobile companion",
    ],
    role: "Agent Design & Development",
    timeline: "2026",
    github: "https://github.com/Asem758",
    featured: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
