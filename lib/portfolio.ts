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
  summary: L;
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
      "我用 AI 规划旅行、批改英文作文，",
      "也写工具检查 AI 到底做了什么。",
    ],
    en: [
      "I build tools for planning trips, practicing English and checking the work of AI agents."
    ],
  } satisfies Record<Locale, string[]>,
};

export const navigation: { id: PageId; label: L }[] = [
  { id: "home", label: l("首页", "Home") },
  { id: "projects", label: l("作品", "Projects") },
  { id: "articles", label: l("文章", "Writing") },
  { id: "research", label: l("思考", "Notes") },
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
    id: "journease",
    order: 1,
    tier: "other",
    featured: true,
    title: "Journease",
    type: l("AI 旅行规划", "AI trip planner"),
    summary: l(
      "我们三个人用 36 小时做了一个旅行助手。说出目的地，就能在地图上查看、修改和保存行程。",
      "Three of us built a trip planner in 36 hours. Describe a trip, then review, edit and save the itinerary on a map.",
    ),
    question: l("怎么防止 AI 编出一个不存在的地点？", "How do you keep AI from inventing a place?"),
    status: l("黑客松原型", "Hackathon prototype"),
    tags: ["problem framing", "delivery", "review"],
    built: l(
      "查路线、订住处、排日程，原来得在几个应用之间来回切换。我们把这些信息放进同一份行程，地点和路线优先查高德，AI 负责安排顺序。同行的人通过一个链接就能看到大家在改的那份计划。",
      "I kept switching apps to check a route, find a hotel and plan the day. We put the pieces in one itinerary. Amap supplies places and routes, AI arranges them, and a shared link gives everyone the same plan to work on.",
    ),
    boundary: l(
      "黑客松结束时，我们跑通了从一句出行计划到地图行程的流程。长期使用时是否稳定、团队能否持续维护，还需要时间检验。",
      "By the end of the hackathon we could turn a travel request into a working map itinerary. We haven’t tested its reliability or maintenance needs over a longer period.",
    ),
    links: [
      {
        label: l("阅读复盘", "Read the review"),
        href: "https://longju.alantern.com/zh/devlog/2026-06-08-if-land-journease-hackathon-review",
      },
    ],
  },
  {
    id: "agent-flight-recorder",
    order: 2,
    tier: "core",
    featured: true,
    title: "Agent Flight Recorder",
    type: l("AI 任务复查", "Agent run review"),
    summary: l(
      "给 AI 的每次任务留一份记录，方便复查它做了什么、拿出了哪些证据、还缺什么。",
      "A record of what an AI agent says it did, what evidence it left and what still needs checking.",
    ),
    question: l("AI 说修好了，测试结果在哪里？", "The agent says it’s fixed. Where are the tests?"),
    status: l("原型验证", "Prototype validation"),
    tags: ["skill", "audit", "receipt hash", "reflection loop"],
    built: l(
      "我把 SACP 交接单做成一个 AI 技能，让完成声明和支持它的证据放在一起。我也试过在公开网络上保存回执的数字指纹，方便以后检查记录有没有变动。",
      "I implemented the SACP handoff as an agent skill that pairs each claim with its evidence. I also experimented with publishing a fingerprint of the receipt so reviewers could detect later changes.",
    ),
    boundary: l(
      "记录没变过，也可能记错了。早期原型把记录、验证和修复都交给同一个技能，下一步要把三项工作拆开，单独检查。",
      "An unchanged record can still be wrong. The prototype combines recording, checking and repair in one skill. I want to separate them so each can be tested independently.",
    ),
    links: [
      {
        label: l("GitHub 源码", "View on GitHub"),
        href: "https://github.com/aDragon0707/opcskill",
      },
      {
        label: l("Mantle 示例", "Mantle demo"),
        href: "https://github.com/aDragon0707/agent-flight-recorder-mantle",
      },
    ],
  },
  {
    id: "ielts-assistant",
    order: 3,
    tier: "other",
    featured: true,
    title: "IELTS Assistant",
    type: l("语言学习助手", "Language learning assistant"),
    summary: l(
      "我把自己备考时反复做的三件事放在一起，整理材料、修改作文、回顾错题。",
      "A study tool I built to organize IELTS materials, revise essays and revisit mistakes.",
    ),
    question: l("上次作文改过的地方，下次还记得吗？", "Will I remember that correction in my next essay?"),
    status: l("在线产品", "Live product"),
    tags: ["OCR", "writing coach", "learning loop"],
    built: l(
      "备考时，一篇作文改完就翻篇，很难记住自己反复犯的错。我把材料整理、写作反馈和复习串起来，做成一个可以在线使用的学习助手。",
      "When I moved straight to the next essay, I lost track of repeated mistakes. I built a web app that connects my study materials, writing feedback and review routine.",
    ),
    boundary: l(
      "这是我用自己的备考习惯做的实验。不同基础的学习者用起来效果如何，还没有足够的数据。",
      "The app reflects my own study habits. I don’t yet have enough evidence to assess how well it works for learners at different levels.",
    ),
    links: [
      {
        label: l("打开产品", "Open product"),
        href: "https://ielts.alantern.com",
      },
    ],
  },
  {
    id: "shadowbuyer",
    order: 4,
    tier: "core",
    featured: false,
    title: "ShadowBuyer",
    type: l("酒店比价", "Hotel price comparison"),
    summary: l(
      "同一家酒店，换个地区看，报价可能就变了。我试着把税费、预订条件和原始网页放在一起对照。",
      "A prototype for comparing hotel offers across regions, including taxes, booking terms and the original pages.",
    ),
    question: l("两个报价，包含的东西一样吗？", "What’s included in each price?"),
    status: l("黑客松原型", "Hackathon prototype"),
    tags: ["multi-agent", "regional pricing", "HTML", "screenshots", "audit"],
    built: l(
      "最开始引起我注意的是亚马逊的地区价差。黑客松期间，ShadowBuyer 聚焦 Booking 的酒店报价，尝试同时收集不同地区的页面，在清洗和换算数据时保留原始证据。",
      "Regional price differences on Amazon sparked the idea. The hackathon prototype focused on hotel offers on Booking, collecting regional pages in parallel and retaining the sources while cleaning and converting prices.",
    ),
    boundary: l(
      "原型只能帮助核对差异。页面采集是否稳定、数据使用是否合规、报价条件能否对齐，都还需要验证。看到价格不同，也不能直接推断原因。",
      "The prototype helps inspect differences. Data collection, compliance and comparable pricing terms still need review. A price difference alone can’t tell us its cause.",
    ),
    links: [
      {
        label: l("GitHub", "GitHub"),
        href: "https://github.com/aDragon0707/shadowbuyer-hackathon",
      },
    ],
  },
  {
    id: "sacp",
    order: 5,
    tier: "core",
    featured: false,
    title: "SACP",
    type: l("Agent 交接协议", "Agent handoff protocol"),
    summary: l(
      "给接手 AI 任务的人留一张交接单，写清已完成的工作、证据和下一步由谁负责。",
      "A handoff protocol that tells the next person what changed, where to check it and who takes over.",
    ),
    question: l("换个人接手，需要从头翻聊天记录吗？", "Can someone pick up a task without reading the whole chat?"),
    status: l("持续研究", "Ongoing research"),
    tags: ["receipt", "evidence", "validator", "handoff"],
    built: l(
      "我借鉴 Git 的提交记录和 HTTP 的请求与响应，把一次交接写成一份可检查的回执。接手的人可以先看任务边界，再沿着证据回查每项改动。",
      "I borrowed ideas from Git commits and HTTP requests and responses. Each handoff becomes a receipt that defines the scope of work and points the next person to evidence for each change.",
    ),
    boundary: l(
      "规定了交接单怎么写，模型仍可能漏填。怎样独立验收，以及多个 AI 同时工作时如何划分责任，仍在研究中。",
      "An agent can still skip fields. I’m exploring independent checks and ways to assign responsibility when several agents work together.",
    ),
    links: [
      {
        label: l("GitHub", "GitHub"),
        href: "https://github.com/aDragon0707/sacp",
      },
    ],
  },
  {
    id: "token-prompt-compiler",
    order: 6,
    tier: "core",
    featured: false,
    title: "token-prompt-compiler",
    type: l("AI 任务规划", "Task planning"),
    summary: l(
      "把一句模糊的请求拆成具体任务，先约定可以改哪里、怎样检查、什么时候停。",
      "A tool for turning a vague request into a task with clear boundaries, acceptance checks and stopping rules.",
    ),
    question: l("“帮我优化一下首页”，怎样才算做完？", "What counts as “improve the homepage”?"),
    status: l("公开仓库", "Public repository"),
    tags: ["objective", "boundaries", "validator", "repair", "stop rule"],
    built: l(
      "我把常用的提示词、复盘步骤和 SACP 的交接要求整理成一套流程。执行前把目标写清，执行后能逐条检查，没通过的地方再按约定修正。",
      "I combined prompt templates, review steps and SACP handoffs into a repeatable workflow. The task specifies the goal before execution and defines how to check and repair the result.",
    ),
    boundary: l(
      "不同模型会不会同样遵守格式，还没有系统比较过。任务写清楚以后，最终结果是否真的改善，也需要单独验证。",
      "I haven’t systematically compared how different models follow the format or how often a clearer task leads to a better result.",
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
    order: 7,
    tier: "core",
    featured: false,
    title: "Solo AI Company OS",
    type: l("Markdown-first AI 工作流", "Markdown-first AI workflow"),
    summary: l(
      "用一组 Markdown 文件记下 AI 助手的分工、决策和未完成的任务，换个对话也能继续做。",
      "Markdown notes for AI roles, decisions and unfinished tasks, designed to carry work into the next conversation.",
    ),
    question: l("开一个新对话，为什么又得从头说起？", "Why start over with every new chat?"),
    status: l("探索中", "Exploring"),
    tags: ["roles", "context", "dashboard", "memory", "handoff"],
    built: l(
      "我把技术、销售、研究和学习教练等角色的启动说明、任务模板和工作记录放进 Markdown 文件。角色变了，交接时仍然有一份共同的记录可以查。",
      "I put role instructions, task templates and work logs in Markdown for technical work, sales, research and study. Different assistants can refer to the same notes when a task changes hands.",
    ),
    boundary: l(
      "工作方式还在变。长期使用后，哪些信息该保存、多个助手同时更新记录时怎么办，都需要在实际任务里继续试。",
      "The workflow is evolving. What to keep over time and how to handle several assistants updating records at once still need testing in real work.",
    ),
    links: [
      {
        label: l("GitHub", "GitHub"),
        href: "https://github.com/aDragon0707/Solo-AI-Company-OS",
      },
    ],
  },
];

export const researchQuestions: ResearchQuestion[] = [
  {
    id: "agent-handoff",
    order: 1,
    title: l(
      "AI 说「修好了」，我怎么验收？",
      "When AI says “fixed,” how do I check?",
    ),
    hypothesis: l(
      "有时 AI 改完代码就说问题解决了，测试却没跑。我想知道它改了哪里、跑了哪些测试，还有什么需要我接手。",
      "Sometimes AI declares a bug fixed before running a single test. I want to see what changed, which checks ran and what I still need to do.",
    ),
    validation: l(
      "我在 SACP 里设计了一份交接单，又在 Agent Flight Recorder 原型里试着把每个结论和对应的测试记录放在一起。这样，接手的人就能看出哪一步还缺证据。",
      "I designed a handoff record in SACP. In the Agent Flight Recorder prototype, I tried pairing each claim with its test results so the next person could spot gaps.",
    ),
    openQuestion: l(
      "如果记录也由 AI 自己填写，谁来独立检查它有没有漏掉失败的测试？",
      "If the same AI writes the record, how do we catch a failed test it left out?",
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
      "开个新对话，AI 该记住什么？",
      "What should AI remember in a new chat?",
    ),
    hypothesis: l(
      "每次开新对话都得重讲一遍项目背景，挺费劲。想接着上次的工作往下做，我得先知道当时为什么这样选、哪里有风险、下一步做什么。",
      "Repeating the project history in every chat gets old. To pick up where I left off, I need the reasons behind each decision, the risks and the next step.",
    ),
    validation: l(
      "我把长期不变的协作习惯写进个人 AGENTS.md，把项目命令放进各自的仓库。临时进展则记在工作日志里，换对话时再看还得补充哪些信息。",
      "I keep my working preferences in a personal AGENTS.md, project commands in each repository and progress in a work log. At the start of a new chat, I check what I still have to explain.",
    ),
    openQuestion: l(
      "什么样的经验值得从项目笔记写进长期规则？过时的规则又该什么时候删？",
      "Which lessons belong in my standing instructions? How do I know when to retire a rule?",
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
      "AI 让我做得更快，我的判断也变好了吗？",
      "AI makes me faster. Am I making better decisions?",
    ),
    hypothesis: l(
      "一天能做出多少功能很容易数。对我来说，更难的是看出哪个功能根本不该做，或者哪条看似可靠的建议还得再查一遍。",
      "I can count how many features I ship in a day. It’s harder to tell when to drop a feature or question a suggestion that sounds convincing.",
    ),
    validation: l(
      "做旅易思时，我们让 AI 编排行程，地点和路线则优先查高德。我把这个分工写进了复盘，提醒自己下次先想清楚哪些信息必须查证。",
      "For Journease, our team let AI arrange the itinerary and used Amap for places and routes. I wrote that decision down as a reminder to identify the facts we need to verify before the next project starts.",
    ),
    openQuestion: l(
      "换一个陌生的项目，我还能在动手之前发现同样的风险吗？",
      "On an unfamiliar project, would I spot the same risk before building anything?",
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
      title: "马龙驹 Evan Ma | AI 应用开发者",
      description: "马龙驹的作品、文章和研究笔记。从 AI 旅行助手到英语写作工具，再到 AI 任务复查。",
      greeting: "马龙驹",
      projectsTitle: "精选作品",
      projectsAction: "全部作品",
      articlesTitle: "最近的文章",
      articlesAction: "全部文章",
      researchTitle: "我还在想的问题",
      researchAction: "研究笔记",
    },
    projects: {
      title: "作品",
      description: "我做过的产品和原型，每个项目的做法和局限。",
    },
    articles: {
      title: "文章",
      description: "马龙驹的技术博客、构建记录与个人思考。",
      all: "全部",
      tech: "技术博客",
      build: "构建记录",
      thinking: "个人思考",
      empty: "当前分类还没有公开文章。",
    },
    research: {
      title: "研究笔记",
      description: "马龙驹正在持续探索的研究问题、当前判断与公开证据。",
      hypothesis: "我的想法",
      validation: "我试过的办法",
      openQuestion: "我还没想明白的",
      relatedProjects: "相关项目",
      relatedArticles: "相关文章",
    },
  },
  en: {
    home: {
      title: "Evan Ma | AI application developer",
      description: "My work on AI trip planning, English writing practice and checking the work of AI agents.",
      greeting: "Evan Ma",
      projectsTitle: "Selected work",
      projectsAction: "All projects",
      articlesTitle: "Recent writing",
      articlesAction: "All writing",
      researchTitle: "Open questions",
      researchAction: "Research notes",
    },
    projects: {
      title: "Projects",
      description:
        "Apps and prototypes by Evan Ma, how they work and what remains to be tested.",
    },
    articles: {
      title: "Writing",
      description:
        "Technical notes, build logs, and personal reflections from Evan Ma.",
      all: "All",
      tech: "Technical",
      build: "Build logs",
      thinking: "Reflections",
      empty: "No public writing in this category yet.",
    },
    research: {
      title: "Research notes",
      description:
        "Open research questions, current hypotheses, and public evidence from Evan Ma.",
      hypothesis: "My take",
      validation: "What I tried",
      openQuestion: "Still open",
      relatedProjects: "Related projects",
      relatedArticles: "Related writing",
    },
  },
} as const;

export const localized = (v: L, lang: Locale) => v[lang];
export const projectById = (id: string) => projects.find((p) => p.id === id);
