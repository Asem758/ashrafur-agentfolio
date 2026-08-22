import imgAutomationBusiness from "@/assets/blog/ai-automation-business.jpg";
import imgWhatAreAgents from "@/assets/blog/what-are-ai-agents.jpg";
import imgVibeCoding from "@/assets/blog/vibe-coding-future.jpg";
import imgFirstAgent from "@/assets/blog/first-ai-agent.jpg";
import imgBestTools from "@/assets/blog/best-automation-tools.jpg";
import imgRepetitiveTasks from "@/assets/blog/automate-repetitive-tasks.jpg";
import imgWebApps from "@/assets/blog/ai-powered-web-apps.jpg";
import imgAiTools from "@/assets/blog/ai-tools-developers.jpg";

export type PostSection = { heading: string; paragraphs: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  content: PostSection[];
};

export const postCategories = [
  "All",
  "AI Automation",
  "AI Agents",
  "Vibe Coding",
  "AI Tools",
  "Productivity",
] as const;

export const posts: Post[] = [
  {
    slug: "ai-automation-changing-business-operations",
    title: "How AI Automation Is Changing Modern Business Operations",
    excerpt:
      "AI automation has moved from novelty to infrastructure. Here's how it's quietly reshaping the way modern businesses handle operations — and where the real leverage is.",
    category: "AI Automation",
    tags: ["AI Automation", "Business", "Operations"],
    date: "2026-08-10",
    readingTime: "7 min read",
    image: imgAutomationBusiness,
    imageAlt: "Glowing green circuit lines and gears representing AI automation",
    content: [
      {
        heading: "From macros to intelligence",
        paragraphs: [
          "Business automation used to mean rigid scripts: if this, then that. Those systems broke the moment reality deviated from the expected shape. AI automation changes the contract — instead of encoding every branch, you encode the goal and let models handle the messy middle: reading unstructured emails, classifying requests, drafting responses, and deciding which process applies.",
          "The result is that automation now covers work that was previously considered 'too human' — triage, summarization, first-draft communication — while humans keep the judgment calls.",
        ],
      },
      {
        heading: "Where the leverage actually is",
        paragraphs: [
          "The highest-ROI automations are rarely glamorous. Lead intake that routes itself, invoices that reconcile themselves, reports that compile themselves every Monday at 8 AM. Each saves an hour here, two hours there — but multiplied across a team and a year, they return weeks of capacity.",
          "The mistake most businesses make is starting with the hardest, most visible process instead of the most repetitive one. Start where the work is boring, frequent, and rule-shaped. Prove value there, then expand.",
        ],
      },
      {
        heading: "The new operating stack",
        paragraphs: [
          "A modern automated operation typically combines three layers: workflow platforms like n8n or Make for orchestration, LLMs for the steps that require reading and judgment, and human-in-the-loop gates for anything irreversible. None of these layers works well alone — the craft is in the composition.",
          "This is also why 'AI strategy' increasingly means 'operations strategy'. The businesses winning with AI aren't the ones with the fanciest models; they're the ones that found their repetitive work first.",
        ],
      },
      {
        heading: "What to do this quarter",
        paragraphs: [
          "Audit one week of your team's time and list every task done more than three times. Pick the one with the clearest input and output. Automate that single loop end-to-end — trigger, AI step, action, log — and measure it for a month. That one working loop teaches you more than any roadmap document.",
        ],
      },
    ],
  },
  {
    slug: "what-are-ai-agents",
    title: "What Are AI Agents and How Do They Work?",
    excerpt:
      "Everyone is talking about AI agents, few explain them clearly. A practical breakdown of what agents actually are: models, tools, loops, and guardrails.",
    category: "AI Agents",
    tags: ["AI Agents", "LLM", "Tool Calling"],
    date: "2026-07-28",
    readingTime: "8 min read",
    image: imgWhatAreAgents,
    imageAlt: "A network of glowing AI nodes orbiting a central core",
    content: [
      {
        heading: "A working definition",
        paragraphs: [
          "An AI agent is a system where a language model doesn't just answer — it acts. Given a goal, the model reasons about the next step, calls a tool (search a database, send an email, look up an order), observes the result, and repeats until the goal is met or it decides to stop.",
          "The loop — reason, act, observe — is the entire trick. Everything else in agent engineering is about making that loop reliable.",
        ],
      },
      {
        heading: "The four components",
        paragraphs: [
          "Every practical agent has the same anatomy. A model that does the reasoning. A set of tools it can call, each with a clear contract. Memory — conversation state, retrieved documents, intermediate results. And a policy: the system prompt, constraints, and stop conditions that define what 'done' and 'not allowed' mean.",
          "If an agent misbehaves in production, the cause is almost always in one of these four: a vague tool contract, missing context, or a policy that never said what to do when uncertain.",
        ],
      },
      {
        heading: "Where agents beat chatbots",
        paragraphs: [
          "A chatbot tells you how to refund an order. An agent checks the order, verifies the policy, issues the refund, and logs the case. The difference is tool access plus permission to act. That's also why agents need far more engineering discipline than chat interfaces — every action is a real-world side effect.",
        ],
      },
      {
        heading: "Guardrails are the product",
        paragraphs: [
          "Useful agents are boring agents. They have max-step limits so they can't loop forever, allow-lists so they only call approved tools, confidence thresholds so they escalate instead of guess, and logs so every action is auditable. The exciting demo is the agent that does something clever; the shippable product is the one that refuses gracefully when it shouldn't.",
          "If you're evaluating agent frameworks or vendors, ask one question first: what happens when the model is wrong? The answer tells you everything.",
        ],
      },
    ],
  },
  {
    slug: "vibe-coding-future-of-development",
    title: "Vibe Coding: The Future of AI-Assisted Software Development",
    excerpt:
      "Vibe coding — describing intent and letting AI write the first draft — is changing who can build software and how fast. Here's what it is, what it isn't, and how to do it well.",
    category: "Vibe Coding",
    tags: ["Vibe Coding", "AI Development", "Productivity"],
    date: "2026-07-15",
    readingTime: "6 min read",
    image: imgVibeCoding,
    imageAlt:
      "Streams of glowing code flowing into a finished app interface beside a developer",
    content: [
      {
        heading: "What vibe coding actually means",
        paragraphs: [
          "Vibe coding is building software by describing intent in natural language and iterating on what the AI produces, rather than writing every line yourself. You stay in the role of director: defining what the thing should do, reviewing what gets built, and steering with follow-up instructions.",
          "The term sounds casual, but the practice isn't. Done well, it's a tight loop of specification, generation, review, and correction — with the human owning architecture and judgment while the model owns keystrokes.",
        ],
      },
      {
        heading: "Why it's a real shift",
        paragraphs: [
          "The bottleneck in most software projects was never typing speed — it was the translation cost between 'what I want' and 'working code'. AI-assisted development compresses that translation. Prototypes that took a week now take an afternoon, which changes the economics of experimentation: you can afford to try five ideas instead of committing to one.",
          "It also widens who can build. People with deep domain knowledge but shallow coding backgrounds — operators, analysts, founders — can now produce working tools for their own problems.",
        ],
      },
      {
        heading: "Where it breaks",
        paragraphs: [
          "Vibe coding fails predictably in three places: security assumptions the prompter never stated, edge cases nobody described, and architectures that grew by accretion instead of design. The fix isn't abandoning the approach — it's keeping engineering discipline inside the loop. Review generated code, write tests for the paths that matter, and refactor before the codebase outgrows your mental model of it.",
        ],
      },
      {
        heading: "The skill that matters now",
        paragraphs: [
          "The scarce skill is no longer syntax recall; it's the ability to specify precisely, evaluate output critically, and know when the AI is confidently wrong. In other words: taste, judgment, and verification. The developers thriving with these tools are the ones who treat the model as a fast junior collaborator — talented, tireless, and in need of review.",
        ],
      },
    ],
  },
  {
    slug: "build-your-first-ai-agent",
    title: "How to Build Your First AI Agent",
    excerpt:
      "A practical, no-hype walkthrough for building your first working AI agent — from picking a narrow task to shipping a guarded loop you can trust.",
    category: "AI Agents",
    tags: ["AI Agents", "Tutorial", "LLM"],
    date: "2026-06-30",
    readingTime: "9 min read",
    image: imgFirstAgent,
    imageAlt:
      "Glowing step-by-step blocks leading to a small robot on a blueprint grid",
    content: [
      {
        heading: "Pick a task that's narrow and real",
        paragraphs: [
          "First agents fail when the goal is 'automate my job'. They succeed when the goal is 'when a lead email arrives, extract the company and budget, and add a row to this sheet'. Narrow scope gives you clear inputs, clear outputs, and an obvious definition of done.",
          "Choose something you personally do every week. You'll know immediately whether the agent's output is right, and you'll actually use it — which is the only way agents improve.",
        ],
      },
      {
        heading: "Start with the loop, not the framework",
        paragraphs: [
          "Before reaching for an agent framework, build the core loop by hand once: send the model the task state, let it choose one tool call from a small list, execute it, append the result, repeat. Fifty lines of code teaches you what frameworks abstract away — and what can go wrong inside the abstraction.",
          "Your tool list should be embarrassingly small at first: two or three functions with strict input schemas. Every additional tool multiplies the ways the model can go off course.",
        ],
      },
      {
        heading: "Add guardrails before you add features",
        paragraphs: [
          "Set a maximum number of steps so the loop always terminates. Validate every tool input against its schema before executing. Log every step with inputs and outputs — when the agent does something strange, the log is how you find out why. And define the escalation path: when confidence is low or a step fails twice, the agent should stop and hand off, not keep trying.",
        ],
      },
      {
        heading: "Evaluate with real cases",
        paragraphs: [
          "Collect ten to twenty real examples of the task, including the awkward ones, and run your agent against all of them after every change. Agent development without an eval set is vibe coding in the worst sense — you'll fix Monday's bug by introducing Tuesday's.",
          "Ship when the agent handles your eval set reliably, then expand scope one capability at a time. Boring, incremental, and logged beats clever and unbounded every time.",
        ],
      },
    ],
  },
  {
    slug: "best-ai-automation-tools-for-businesses",
    title: "Best AI Automation Tools for Businesses in 2026",
    excerpt:
      "n8n, Make, Zapier, or custom-built? A practitioner's comparison of the automation platforms that matter, and how to choose based on your actual constraints.",
    category: "AI Tools",
    tags: ["AI Tools", "n8n", "Zapier", "Make"],
    date: "2026-06-12",
    readingTime: "7 min read",
    image: imgBestTools,
    imageAlt:
      "Isometric grid of glowing tool cubes connected by workflow arrows",
    content: [
      {
        heading: "The shortlist that matters",
        paragraphs: [
          "Three platforms cover most business automation needs. Zapier is the fastest to value: enormous app directory, gentle learning curve, and priced for convenience. Make offers deeper visual logic — branching, iterators, error handling — at a friendlier price for volume. n8n is the power option: self-hostable, code-friendly, and the most natural fit once AI steps enter the picture.",
        ],
      },
      {
        heading: "Where AI changes the calculus",
        paragraphs: [
          "Traditional automation moves structured data between apps. AI automation adds steps that read, classify, extract, and draft — which means your platform needs to handle LLM calls gracefully: retries on rate limits, structured outputs you can validate, and visibility into prompts and responses. n8n's AI nodes and Make's HTTP flexibility handle this well today; pure point-and-click Zapier flows can strain when logic gets agentic.",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: [
          "Choose Zapier if your workflows are simple, your apps are mainstream, and speed beats cost. Choose Make if you need real logic and volume pricing matters. Choose n8n if you have any technical capacity, care about data residency, or plan to build LLM-heavy workflows — the self-hosting and code nodes pay for themselves quickly.",
          "And when the workflow becomes a product — multi-step agents, custom UIs, per-customer logic — that's the signal to graduate from platforms to custom code, using the platform workflow as your validated spec.",
        ],
      },
      {
        heading: "The mistake to avoid",
        paragraphs: [
          "Don't evaluate tools by app-count marketing. Evaluate by your three most painful workflows: can the platform express them, can you observe failures, and what does it cost at 10x volume? Answer those honestly and the right choice usually picks itself.",
        ],
      },
    ],
  },
  {
    slug: "automate-repetitive-business-tasks-with-ai",
    title: "How AI Can Automate Repetitive Business Tasks",
    excerpt:
      "A field guide to finding, prioritizing, and automating the repetitive tasks eating your team's week — with the loops that deliver the fastest payback.",
    category: "AI Automation",
    tags: ["AI Automation", "Productivity", "Business"],
    date: "2026-05-25",
    readingTime: "6 min read",
    image: imgRepetitiveTasks,
    imageAlt:
      "Repetitive document icons flowing into a single glowing green checkmark",
    content: [
      {
        heading: "Find the work nobody notices",
        paragraphs: [
          "Repetitive tasks hide in plain sight because each instance feels small. Copying form responses into a sheet. Renaming and filing invoices. Writing the same status update every Friday. Individually trivial; collectively they're often 20–30% of a knowledge worker's week.",
          "The reliable way to surface them: for one week, log every task you do that you've done before in the same shape. That list is your automation backlog, and it's usually longer than expected.",
        ],
      },
      {
        heading: "Prioritize by shape, not size",
        paragraphs: [
          "The best first candidates share a shape: frequent, rule-shaped, and tolerant of review. 'Every day, same steps, and I can check the output in ten seconds' is the ideal profile. Avoid starting with tasks that are rare, high-stakes, or require taste — those are phase three, not phase one.",
        ],
      },
      {
        heading: "Where AI earns its place",
        paragraphs: [
          "Classic automation handles structured handoffs. AI earns its keep at the unstructured seams: reading the inbound email, extracting the three fields that matter, classifying the request, drafting the reply in your voice. A useful mental model — use rules where the format is fixed, use AI where humans previously had to read.",
          "Keep a human gate on anything irreversible at first: the AI drafts, a person approves, the system sends. As trust and eval data accumulate, you can widen autonomy deliberately.",
        ],
      },
      {
        heading: "Measure it like an investment",
        paragraphs: [
          "Instrument every automation with three numbers: runs, failures, and minutes saved. The failures metric matters as much as the savings — an automation you can't trust gets quietly abandoned, and abandoned automations still consume maintenance. Review monthly, kill what underperforms, and reinvest in what compounds.",
        ],
      },
    ],
  },
  {
    slug: "building-ai-powered-web-applications",
    title: "Building AI-Powered Web Applications: A Practical Architecture",
    excerpt:
      "What separates a demo with an AI call from a real AI-powered product? The architecture around the model. Here's the pattern I use for production LLM features.",
    category: "Vibe Coding",
    tags: ["AI Development", "Web Apps", "Architecture"],
    date: "2026-05-08",
    readingTime: "8 min read",
    image: imgWebApps,
    imageAlt: "A browser window wireframe with a glowing AI core and API lines",
    content: [
      {
        heading: "The model is the easy part",
        paragraphs: [
          "Calling an LLM API takes an afternoon. Everything that makes the feature shippable happens around the call: input validation, prompt construction, output parsing, error handling, streaming UX, cost controls, and evaluation. Teams that budget only for the API call discover the other 80% in production.",
        ],
      },
      {
        heading: "A reference architecture",
        paragraphs: [
          "The pattern I keep returning to has five layers. A thin API route that authenticates and validates input. A prompt layer that assembles context — user data, retrieved documents, instructions — from versioned templates. A generation layer with structured outputs, timeouts, and retries. A validation layer that parses and checks the model's output against a schema before anything touches the UI or database. And an observability layer logging every request, response, latency, and token cost.",
          "Each layer is boring on its own. Together they turn a flaky demo into a feature you can put in front of customers.",
        ],
      },
      {
        heading: "Structured outputs or it didn't happen",
        paragraphs: [
          "The single highest-leverage decision: never let the model return freeform prose to your application code. Use JSON modes, tool calling, or schema-constrained decoding, and validate the result before use. This one discipline eliminates the entire class of 'the AI broke the page' bugs and makes every downstream step deterministic.",
        ],
      },
      {
        heading: "Design for the bad day",
        paragraphs: [
          "The provider will rate-limit you, the model will occasionally return nonsense, and users will paste a novel into your input box. Streaming with a graceful partial state, honest loading and error UX, input length limits, and per-user cost caps aren't polish — they're the difference between a feature and a liability. Build them in v1, not after the incident.",
        ],
      },
    ],
  },
  {
    slug: "ai-tools-every-modern-developer-should-know",
    title: "AI Tools Every Modern Developer Should Know",
    excerpt:
      "Beyond chatbots: the categories of AI tooling that actually change a developer's week — coding assistants, agent frameworks, automation platforms, and eval tooling.",
    category: "AI Tools",
    tags: ["AI Tools", "Developers", "Productivity"],
    date: "2026-04-20",
    readingTime: "6 min read",
    image: imgAiTools,
    imageAlt: "A floating developer terminal surrounded by orbiting AI tool icons",
    content: [
      {
        heading: "Coding assistants: the new baseline",
        paragraphs: [
          "AI pair programmers have crossed from novelty to baseline expectation. The skill isn't using one — it's using one well: giving it real context, reviewing its output like a junior's pull request, and knowing which tasks to keep fully human (security-sensitive paths, subtle business logic, anything you'd struggle to verify).",
        ],
      },
      {
        heading: "LLM APIs as a building material",
        paragraphs: [
          "Every modern developer should be fluent in at least one major model API — OpenAI, Claude, or Gemini. Not at the 'hello world' level, but at the level of structured outputs, tool calling, streaming, and token economics. These primitives are becoming as fundamental as HTTP and SQL for a growing class of products.",
        ],
      },
      {
        heading: "Automation platforms multiply you",
        paragraphs: [
          "Tools like n8n, Make, and Zapier let a single developer own integrations and workflows that used to require a team. Combined with LLM steps, they're the fastest path from 'this process annoys me' to 'this process no longer exists'. Every developer should have one in their back pocket.",
        ],
      },
      {
        heading: "The underrated category: evaluation",
        paragraphs: [
          "The tooling most developers skip is the tooling that matters most: evaluation. Prompt version control, eval sets, trace logging, and cost dashboards are what separate AI features that improve over time from ones that decay mysteriously. If you adopt one habit from this list, make it this: every AI feature ships with a way to know when it gets worse.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function relatedPosts(post: Post, count = 3) {
  const sameCategory = posts.filter(
    (p) => p.slug !== post.slug && p.category === post.category,
  );
  const others = posts.filter(
    (p) => p.slug !== post.slug && p.category !== post.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}
