import type { Locale } from "@/lib/dictionaries";
import styles from "./diagram.module.css";

type Step = [label: string, detail: string];

function Decision({ question, outcomes }: { question: string; outcomes: [Step, Step] }) {
  return (
    <figure className={styles.diagram}>
      <figcaption>{question}</figcaption>
      <svg aria-hidden="true" viewBox="0 0 200 44" preserveAspectRatio="none" className={styles.fork}>
        <path d="M100 0V20H8Q1 20 1 27V43M100 20H192Q199 20 199 27V43" />
      </svg>
      <div className={styles.outcomes}>
        {outcomes.map(([label, detail]) => (
          <div key={label}>
            <strong>{label}</strong>
            {detail}
          </div>
        ))}
      </div>
    </figure>
  );
}

function Flow({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <figure className={styles.diagram}>
      <figcaption>{title}</figcaption>
      <ol className={styles.flow}>
        {steps.map(([label, detail]) => (
          <li key={label}>
            <strong>{label}</strong>
            {detail}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function TokenBill({ zh }: { zh: boolean }) {
  // Costs in thousandths of a dollar, as calculated in section 4.
  const rows = [
    { label: zh ? "无缓存" : "Uncached", input: 50, cached: 0, output: 60 },
    { label: zh ? "缓存命中 80%" : "80% cached", input: 10, cached: 4, output: 60 },
  ];
  const fields = ["input", "cached", "output"] as const;
  const labels = {
    input: zh ? "普通输入" : "Uncached input",
    cached: zh ? "缓存输入" : "Cached input",
    output: zh ? "输出与推理" : "Output & reasoning",
  };
  const money = (n: number) => `$${(n / 1000).toFixed(3)}`;
  return (
    <figure className={styles.diagram}>
      <figcaption>{zh ? "同一笔请求，缓存能省多少钱？" : "How much does caching save on this request?"}</figcaption>
      <div className={styles.bars}>
        {rows.map((row) => (
          <div key={row.label}>
            <p>
              {row.label}
              <strong>{money(row.input + row.cached + row.output)}</strong>
            </p>
            <div className={styles.track}>
              {fields.map((field) => (
                <span key={field} style={{ width: `${row[field] / 110 * 100}%` }}>
                  <span className="sr-only">{labels[field]} {money(row[field])}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.key}>
        {fields.map((field) => <span key={field}>{labels[field]}</span>)}
      </div>
      <p className={styles.note}>{zh
        ? "按文中示例计算，输入 10,000 个 token，输出与推理合计 2,000 个。缓存只降低了输入成本。"
        : "The example uses 10,000 input tokens and 2,000 output and reasoning tokens. Caching only reduces the input cost."}</p>
    </figure>
  );
}

export function ArticleDiagram({ slug, lang }: { slug: string; lang: Locale }) {
  const zh = lang === "zh";
  switch (slug) {
    case "2026-08-28-skill-explicit-decision-process":
      return <Decision
        question={zh ? "辅导数学时，学生能用自己的话复述题目吗？" : "Can the student restate the math problem in their own words?"}
        outcomes={zh ? [
          ["还说不清", "先问哪些量是已知的，再问它们之间有什么关系。"],
          ["已经说清楚了", "请学生画图或列表，找出两种解法，再比较哪种更直接。"],
        ] : [
          ["Not yet", "Ask which quantities they know and how those quantities are related."],
          ["Yes", "Have them sketch the problem or make a table, then compare two approaches."],
        ]}
      />;
    case "2026-07-24-build-your-own-agents-md":
      return <Decision
        question={zh ? "代码改完了，有新的验证结果吗？" : "The code has changed. Is there fresh evidence that it works?"}
        outcomes={zh ? [
          ["没有", "先运行相关测试。跑不了就说明原因，标出还没验证的部分。"],
          ["有", "检查结果是否通过。失败就修复再测，通过后附上结果。"],
        ] : [
          ["No", "Run the relevant checks. If blocked, explain what you couldn’t verify and why."],
          ["Yes", "Inspect the results. Fix failures and rerun the checks. Include the passing results."],
        ]}
      />;
    case "2026-06-08-if-land-journease-hackathon-review":
      return <Flow title="「我要去南京参加一个活动」" steps={[
        ["高德查地点", "给出真实地址、坐标和可选路线"],
        ["AI 排行程", "根据出行需要安排目的地和时间"],
        ["用户做决定", "在地图上查看行程，修改后保存"],
      ]} />;
    case "2026-05-15-token-agent-cost-design":
      return <TokenBill zh={zh} />;
    case "2026-05-13-botlearn-vibe-coding-day-37":
      return <Flow title={zh ? "AI 说「完成了」以后" : "After an agent says “done”"} steps={zh ? [
        ["留下证据", "实际做了什么？"],
        ["检查过程", "哪一步需要核查？"],
        ["复盘错误", "问题出在哪里？"],
        ["改进下一次", "该换哪种做法？"],
      ] : [
        ["Collect evidence", "What did it do?"],
        ["Audit the run", "Which step needs a check?"],
        ["Review mistakes", "What went wrong?"],
        ["Adjust", "What should change next time?"],
      ]} />;
    case "2026-05-08-from-beneficiary-to-builder":
      return <Flow title={zh ? "六个工具，各自帮我做什么？" : "What do the six tools help me do?"} steps={[
        [zh ? "练习和提问" : "Learn", "Socrates Focus · IELTS Assistant"],
        [zh ? "记录和组织" : "Organize", "Reading Reflection OS · Solo AI Company OS"],
        [zh ? "核对证据" : "Verify", "ShadowBuyer · SACP / AgentOps Doctor"],
      ]} />;
    default:
      return null;
  }
}
