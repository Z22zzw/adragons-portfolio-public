import type { Locale } from "@/lib/dictionaries";

export type PageId = "home" | "projects" | "articles" | "research";
type L = Record<Locale, string>;

export type Project = {
  id: string;
  order: number;
  tier: "core" | "other";
  featured: boolean;
  title: string;
  type: L;
  question: L;
  status: L;
  tags: string[];
  built: L;
  boundary: L;
  links: { label: L; href: string }[];
};

export type PublicLink = {
  id: "github" | "x" | "email" | "reddit";
  label: string;
  href: string;
  external: boolean;
  footerOnly?: boolean;
};

export type ResearchQuestion = {
  id: string;
  order: number;
  title: L;
  hypothesis: L;
  validation: L;
  openQuestion: L;
  relatedProjectIds: string[];
  relatedArticleSlugs: Partial<Record<Locale, string[]>>;
};

const l = (zh: string, en: string): L => ({ zh, en });

export const profile = {
  name: "Evan Ma",
  chineseName: "马龙驹",
  email: "adragon@alantern.com",
  portrait: "/assets/portfolio-mark.svg",
  portraitAlt: l("EM monogram", "EM monogram"),
  introduction: {
    zh: [
      "我喜欢从真实问题出发，把模糊的想法做成可以运行、检查并继续改进的东西。",
      "我正在探索人与 AI 的协同进化。",
      "现在，我主要把这种探索放进个人 AI 工作流、agent 协作、任务验收、handoff 与 memory 等具体问题里，并把过程中的判断和变化持续记录下来。",
    ],
    en: [
      "I like starting with real problems and turning ambiguous ideas into things that can run, be inspected, and keep improving.",
      "I am exploring how people and AI can evolve together.",
      "Today, I pursue that question through personal AI workflows, agent collaboration, task verification, handoff, memory, and a continuous record of how my judgment changes.",
    ],
  } satisfies Record<Locale, string[]>,
};

export const navigation: { id: PageId; label: L }[] = [
  { id: "home", label: l("首页", "Home") },
  { id: "projects", label: l("项目", "Projects") },
  { id: "articles", label: l("文章", "Writing") },
  { id: "research", label: l("研究问题", "Research") },
];

export const publicLinks: PublicLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/aDragon0707",
    external: true,
  },
  { id: "x", label: "X", href: "https://x.com/Adragon021", external: true },
  {
    id: "email",
    label: "Email",
    href: "mailto:adragon@alantern.com",
    external: false,
  },
  {
    id: "reddit",
    label: "Reddit",
    href: "https://www.reddit.com/user/Dazzling_Network_815",
    external: true,
    footerOnly: true,
  },
];

export const projects: Project[] = [
  {
    id: "sacp",
    order: 1,
    tier: "core",
    featured: true,
    title: "SACP",
    type: l("Agent 交接协议", "Agent handoff protocol"),
    question: l(
      "当 agent 宣称任务完成时，怎样留下一个能被下一位操作者验收、判断和继续执行的交接单？",
      "When an agent claims completion, how can it leave a handoff another operator can inspect, judge, and continue?",
    ),
    status: l("持续研究", "Ongoing research"),
    tags: ["receipt", "evidence", "validator", "handoff"],
    built: l(
      "参考 Git 和 HTTP 的设计思路，整理任务回执、证据、责任边界和下一负责人之间的关系。",
      "A protocol connecting task receipts, evidence, responsibility boundaries, and the next owner.",
    ),
    boundary: l(
      "协议对模型的约束仍不够硬，独立验收标准和多 agent 协同模式还没有解决。",
      "Hard model constraints, independent acceptance criteria, and multi-agent coordination remain unresolved.",
    ),
    links: [
      {
        label: l("GitHub", "GitHub"),
        href: "https://github.com/aDragon0707/sacp",
      },
    ],
  },
  {
    id: "agent-flight-recorder",
    order: 2,
    tier: "core",
    featured: true,
    title: "Agent Flight Recorder",
    type: l("可检查执行记录", "Inspectable execution record"),
    question: l(
      "一次 agent 运行结束后，能不能把声明、证据、缺口和修复建议组织成外部可以检查的记录？",
      "Can claims, evidence, gaps, and repairs from an agent run become an externally inspectable record?",
    ),
    status: l("原型验证", "Prototype validation"),
    tags: ["skill", "audit", "receipt hash", "reflection loop"],
    built: l(
      "把 SACP 的回执思想集成进 skill，并尝试将 receipt hash 锚定到公开网络，形成可复查的执行证据。",
      "Integrated SACP-style receipts into a skill and experimented with public receipt-hash anchoring.",
    ),
    boundary: l(
      "早期 skill 承担的职责太多，下一步需要拆成更小的记录、验证和修复接口。",
      "The early skill carries too many responsibilities and needs smaller recording, validation, and repair interfaces.",
    ),
    links: [
      {
        label: l("Skill", "Skill"),
        href: "https://github.com/aDragon0707/opcskill",
      },
      {
        label: l("Mantle demo", "Mantle demo"),
        href: "https://github.com/aDragon0707/agent-flight-recorder-mantle",
      },
    ],
  },
  {
    id: "token-prompt-compiler",
    order: 3,
    tier: "core",
    featured: false,
    title: "token-prompt-compiler",
    type: l("任务合同编译器", "Task contract compiler"),
    question: l(
      "怎样把一个模糊请求整理成目标、边界、验证、修复和停止条件明确的任务合同？",
      "How can an ambiguous request become a task contract with explicit goals, boundaries, validation, repair, and stopping rules?",
    ),
    status: l("公开仓库", "Public repository"),
    tags: ["objective", "boundaries", "validator", "repair", "stop rule"],
    built: l(
      "结合 prompt 学习、reflection 机制和 SACP，把常见任务结构整理成可复用的编译与检查流程。",
      "Combines prompt study, reflection, and SACP into a reusable compilation and review flow.",
    ),
    boundary: l(
      "不同模型对格式的响应差异还缺少系统 benchmark，任务合同与最终结果之间也需要更强闭环。",
      "Cross-model format differences still need benchmarks and a tighter outcome loop.",
    ),
    links: [
      {
        label: l("GitHub", "GitHub"),
        href: "https://github.com/aDragon0707/token-prompt-compiler",
      },
    ],
  },
  {
    id: "solo-ai-company-os",
    order: 4,
    tier: "core",
    featured: false,
    title: "Solo AI Company OS",
    type: l("Markdown-first AI 工作流", "Markdown-first AI workflow"),
    question: l(
      "怎样固定常用 AI 角色、任务模板、工作记录和上下文，让重复协作不必每次从零开始？",
      "How can reusable AI roles, task templates, records, and context stop collaboration from restarting at zero?",
    ),
    status: l("探索中", "Exploring"),
    tags: ["roles", "context", "dashboard", "memory", "handoff"],
    built: l(
      "把总控、技术、销售、研究和学习教练等 AI 角色，以及启动词、上下文和交接方式组织成 Markdown 工作系统。",
      "Organizes AI roles, prompts, context, and handoffs into a Markdown working system.",
    ),
    boundary: l(
      "架构仍在变化，真实长期运行数据、状态存储和多 agent 并行协作还需要继续验证。",
      "The architecture still needs long-running evidence for state, storage, and parallel agent collaboration.",
    ),
    links: [
      {
        label: l("GitHub", "GitHub"),
        href: "https://github.com/aDragon0707/Solo-AI-Company-OS",
      },
    ],
  },
  {
    id: "shadowbuyer",
    order: 5,
    tier: "core",
    featured: true,
    title: "ShadowBuyer",
    type: l("网页证据 Agent", "Web evidence agent"),
    question: l(
      "不同地区看到的价格、税费和条件不一致时，能不能留下可复查证据，帮助酒店理解渠道差异？",
      "Can inspectable evidence help hotels understand regional differences in prices, taxes, and terms?",
    ),
    status: l("Hackathon 原型", "Hackathon prototype"),
    tags: ["multi-agent", "regional pricing", "HTML", "screenshots", "audit"],
    built: l(
      "从 Amazon 的地区价格差异出发，转向 Booking 酒店数据，尝试并发采集、清洗、换算并组织网页证据。",
      "Moved from Amazon price differences to Booking hotel data, collection, cleaning, conversion, and evidence packaging.",
    ),
    boundary: l(
      "采集稳定性、反爬、数据合规和价格口径仍需继续验证，当前结果只代表原型阶段。",
      "Collection stability, anti-bot systems, compliance, and pricing definitions still need validation.",
    ),
    links: [
      {
        label: l("GitHub", "GitHub"),
        href: "https://github.com/aDragon0707/shadowbuyer-hackathon",
      },
    ],
  },
  {
    id: "ielts-assistant",
    order: 6,
    tier: "other",
    featured: false,
    title: "IELTS Assistant",
    type: l("语言学习助手", "Language learning assistant"),
    question: l(
      "怎样把材料处理、写作反馈和复习流程连接成一个可以持续使用的语言学习助手？",
      "How can materials, writing feedback, and review become a sustainable language-learning assistant?",
    ),
    status: l("在线产品", "Live product"),
    tags: ["OCR", "writing coach", "learning loop"],
    built: l(
      "把个人语言学习痛点做成线上助手，连接材料处理、写作反馈和复习流程。",
      "Turned personal learning friction into an online assistant connecting materials, feedback, and review.",
    ),
    boundary: l(
      "当前展示的是个人学习系统实验，不宣称为成熟教育产品。",
      "This is a personal learning-system experiment, not a mature education product.",
    ),
    links: [
      {
        label: l("打开产品", "Open product"),
        href: "https://ielts.alantern.com",
      },
    ],
  },
  {
    id: "journease",
    order: 7,
    tier: "other",
    featured: false,
    title: "Journease",
    type: l("36 小时 Hackathon 交付", "36-hour hackathon delivery"),
    question: l(
      "怎样在极短时间里把一个模糊 idea 推进到可以运行和展示的产品？",
      "How can an ambiguous idea become a working product under severe time pressure?",
    ),
    status: l("交付复盘", "Delivery review"),
    tags: ["problem framing", "delivery", "review"],
    built: l(
      "在 36 小时内完成问题定义、协作、实现和展示，并记录时间压力暴露出的工程短板。",
      "Completed framing, collaboration, implementation, and presentation in 36 hours, then reviewed the engineering gaps.",
    ),
    boundary: l(
      "这是一次短周期交付证据，不能替代对长期维护和工程质量的验证。",
      "Short-cycle delivery does not prove long-term maintenance or engineering quality.",
    ),
    links: [
      {
        label: l("阅读复盘", "Read the review"),
        href: "https://longju.alantern.com/zh/devlog/2026-06-08-if-land-journease-hackathon-review",
      },
    ],
  },
];

export const researchQuestions: ResearchQuestion[] = [
  {
    id: "agent-handoff",
    order: 1,
    title: l(
      "Agent 完成任务后，怎样留下可验收、可交接的结果？",
      "How should an agent leave work that can be accepted and handed off?",
    ),
    hypothesis: l(
      "完成声明需要和可检查证据、责任边界、验证结果及下一负责人一起交付。",
      "A completion claim should travel with evidence, boundaries, validation, and a next owner.",
    ),
    validation: l(
      "通过 SACP、Agent Flight Recorder 和真实执行回执验证协议形状与审查流程。",
      "Test the protocol through SACP, Agent Flight Recorder, and real execution receipts.",
    ),
    openQuestion: l(
      "怎样建立不依赖 agent 自我诚实的独立验收机制？",
      "How can acceptance become independent of an agent's own honesty?",
    ),
    relatedProjectIds: ["sacp", "agent-flight-recorder"],
    relatedArticleSlugs: {
      zh: ["2026-05-13-botlearn-vibe-coding-day-37"],
      en: ["2026-05-13-botlearn-vibe-coding-day-37"],
    },
  },
  {
    id: "context-memory",
    order: 2,
    title: l(
      "Context 被压缩或窗口切换后，什么应该被长期保存？",
      "What should survive context compression and window changes?",
    ),
    hypothesis: l(
      "长期保存对象应优先包含决策、事实、证据、风险和下一步，而非完整对话。",
      "Long-term memory should prioritize decisions, facts, evidence, risks, and next actions.",
    ),
    validation: l(
      "通过 handoff、compact、worklog 和 Solo AI Company OS 的持续使用观察信息损失。",
      "Observe information loss through handoffs, compaction, worklogs, and Solo AI Company OS.",
    ),
    openQuestion: l(
      "怎样判断一条信息应进入短期上下文、项目记忆还是长期知识？",
      "How should information be routed among context, project memory, and long-term knowledge?",
    ),
    relatedProjectIds: ["solo-ai-company-os", "token-prompt-compiler"],
    relatedArticleSlugs: {
      zh: [
        "2026-07-24-build-your-own-agents-md",
        "2026-05-15-token-agent-cost-design",
      ],
      en: [
        "2026-07-24-build-your-own-agents-md",
        "2026-05-15-token-agent-cost-design",
      ],
    },
  },
  {
    id: "human-ai-loop",
    order: 3,
    title: l(
      "人和 AI 如何共同积累判断，而不只是提高任务吞吐量？",
      "How can people and AI compound judgment, not only task throughput?",
    ),
    hypothesis: l(
      "人的目标、品味、复盘和私有 evaluation 决定 AI 能力能否转化为长期复利。",
      "Human goals, taste, reflection, and private evaluation determine whether AI becomes compounding learning.",
    ),
    validation: l(
      "通过项目交付、文章、工作流复盘和学习系统记录判断如何变化。",
      "Track changes in judgment through delivery, writing, workflow reviews, and learning systems.",
    ),
    openQuestion: l(
      "怎样证明人的判断真的变好，而不是只让 AI 完成了更多任务？",
      "How can we show human judgment improved instead of merely increasing AI output?",
    ),
    relatedProjectIds: ["solo-ai-company-os", "journease"],
    relatedArticleSlugs: {
      zh: [
        "2026-07-24-build-your-own-agents-md",
        "2026-06-08-if-land-journease-hackathon-review",
        "2026-05-08-from-beneficiary-to-builder",
      ],
      en: [
        "2026-07-24-build-your-own-agents-md",
        "2026-05-08-from-beneficiary-to-builder",
      ],
    },
  },
];

export const pageCopy = {
  zh: {
    home: {
      title: "Evan Ma | 探索人与 AI 的协同进化",
      description: "马龙驹的个人项目、文章与研究问题，探索人与 AI 的协同进化。",
      greeting: "你好，我是马龙驹",
      projectsLabel: "01 / 项目",
      projectsTitle: "从问题出发的系统",
      projectsAction: "查看项目",
      articlesLabel: "02 / 文章",
      articlesTitle: "思考如何变成判断",
      articlesAction: "进入文章",
      researchLabel: "03 / 研究问题",
      researchTitle: "目前真正想弄清楚的事",
      researchAction: "研究问题",
    },
    projects: {
      title: "项目",
      description: "马龙驹的项目案例、公开证据与当前边界。",
      kicker: "Projects / Case Index",
      coreLabel: "01 / 主线项目",
      coreTitle: "人与 AI 协作中的具体问题",
      otherLabel: "02 / 其他项目",
      otherTitle: "产品与短周期交付",
      built: "已经做了",
      boundary: "仍在解决",
      related: "相关问题",
    },
    articles: {
      title: "文章",
      description: "马龙驹的技术博客、构建记录与个人思考。",
      kicker: "Writing / Archive",
      all: "全部",
      tech: "技术博客",
      build: "构建记录",
      thinking: "个人思考",
      empty: "当前分类还没有公开文章。",
    },
    research: {
      title: "研究问题",
      description: "马龙驹正在持续探索的研究问题、当前判断与公开证据。",
      kicker: "Research / Open Questions",
      hypothesis: "当前假设",
      validation: "验证方式",
      openQuestion: "仍未解决",
      relatedProjects: "相关项目",
      relatedArticles: "相关文章",
    },
  },
  en: {
    home: {
      title: "Evan Ma | Exploring Human-AI Co-evolution",
      description:
        "Projects, writing, and open questions from Evan Ma on how people and AI can evolve together.",
      greeting: "Hello, I’m Evan Ma",
      projectsLabel: "01 / Projects",
      projectsTitle: "Systems that begin with a question",
      projectsAction: "View projects",
      articlesLabel: "02 / Writing",
      articlesTitle: "How reflection becomes judgment",
      articlesAction: "Read writing",
      researchLabel: "03 / Research",
      researchTitle: "Questions I am still trying to understand",
      researchAction: "View questions",
    },
    projects: {
      title: "Projects",
      description:
        "Project cases, public evidence, and current boundaries from Evan Ma.",
      kicker: "Projects / Case Index",
      coreLabel: "01 / Core systems",
      coreTitle: "Concrete problems in human-AI collaboration",
      otherLabel: "02 / Other work",
      otherTitle: "Products and short-cycle delivery",
      built: "Built",
      boundary: "Still resolving",
      related: "Related question",
    },
    articles: {
      title: "Writing",
      description:
        "Technical notes, build logs, and personal reflections from Evan Ma.",
      kicker: "Writing / Archive",
      all: "All",
      tech: "Technical",
      build: "Build logs",
      thinking: "Reflections",
      empty: "No public writing in this category yet.",
    },
    research: {
      title: "Research Questions",
      description:
        "Open research questions, current hypotheses, and public evidence from Evan Ma.",
      kicker: "Research / Open Questions",
      hypothesis: "Current hypothesis",
      validation: "How I am testing it",
      openQuestion: "Still unresolved",
      relatedProjects: "Related projects",
      relatedArticles: "Related writing",
    },
  },
} as const;

export const localized = (v: L, lang: Locale) => v[lang];
export const projectById = (id: string) => projects.find((p) => p.id === id);
