import type { Locale } from "@/lib/dictionaries";
import type { PostMeta } from "@/lib/posts";

const intros: Record<string, Record<Locale, string>> = {
  "2026-08-28-skill-explicit-decision-process": {
    zh: "教 AI 辅导数学，是给它一张公式表，还是教它判断学生卡在哪一步？用两种写法，看看 AI 会怎样引导学生。",
    en: "Should an AI tutor know more formulas or ask better questions? Two ways to write a skill for the same math lesson.",
  },
  "2026-07-24-build-your-own-agents-md": {
    zh: "代码改完了，测试还没跑，AI 却说问题已经解决。我把这类反复出现的麻烦写进了 AGENTS.md。",
    en: "The agent said the bug was fixed. It hadn’t run a single test. Here’s how I turn recurring problems like this into rules I can check.",
  },
  "2026-06-08-if-land-journease-hackathon-review": {
    zh: "三个人，36 小时。我们把一次去南京的出行需求，做成了能在地图上修改行程的旅行助手「旅易思」。",
    en: "How three teammates turned a trip to Nanjing into a working travel planner in 36 hours.",
  },
  "2026-05-15-token-agent-cost-design": {
    zh: "同样一次请求，为什么有缓存时花 0.074 美元，没缓存时要花 0.110 美元？拆开一张账单，看看钱花在了哪里。",
    en: "Why would the same request cost $0.074 with caching and $0.110 without it? A line-by-line look at the bill.",
  },
  "2026-05-13-botlearn-vibe-coding-day-37": {
    zh: "在 BotLearn，我需要向陌生人解释一个想法。AI 说「做完了」，你能从它留下的记录里看出到底做了什么吗？",
    en: "At BotLearn I had to explain my idea to strangers. When an agent says it’s done, how do you check its work?",
  },
  "2026-05-08-from-beneficiary-to-builder": {
    zh: "最初，我只想给自己的学习加一个复盘环节。一个多月后，我做了六个工具，从雅思写作反馈一直做到 AI 任务交接。",
    en: "I started with a way to review my own study sessions. A little over a month later I had six tools, from an IELTS coach to an agent handoff protocol.",
  },
};

export function articleIntro(post: PostMeta, lang: Locale) {
  return intros[post.slug]?.[lang] ?? post.summary;
}
