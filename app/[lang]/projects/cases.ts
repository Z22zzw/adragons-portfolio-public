import type { Locale } from "@/lib/dictionaries";
import { projects } from "@/lib/portfolio";
import type { Drawing } from "./Drawing";

type Copy = Record<Locale, string>;
type Step = [Drawing, Copy, Copy];
const t = (zh: string, en: string): Copy => ({ zh, en });

// The diagrams are illustrative walkthroughs, not screenshots or measured results.
export const diagrams: Record<string, [Step, Step, Step]> = {
  journease: [
    ["message", t("说出计划", "Describe the trip"), t("“我要去南京参加一个活动。”", "“I’m going to an event in Nanjing.”")],
    ["map", t("先查地图", "Look up places"), t("从高德获取地点、地址和路线。", "Get places, addresses and routes from Amap.")],
    ["itinerary", t("再安排日程", "Plan the day"), t("AI 从候选地点中编排行程，你可以再调整。", "AI arranges those places into a plan you can edit.")],
  ],
  "agent-flight-recorder": [
    ["message", t("完成声明", "Claim"), t("“我修好了登录问题。”", "“I fixed the login issue.”")],
    ["files", t("核对证据", "Evidence"), t("找到了改动记录，没看到测试结果。", "There’s a code change, but no test result.")],
    ["check", t("补上缺口", "Follow-up"), t("下一步，重跑登录测试并附上结果。", "Run the login test and attach the result.")],
  ],
  "ielts-assistant": [
    ["files", t("整理题目", "Collect"), t("用文字识别提取练习材料。", "Extract the text of a writing prompt with OCR.")],
    ["edit", t("修改作文", "Revise"), t("对照写作反馈，重写需要改进的句子。", "Use feedback to rewrite a sentence.")],
    ["repeat", t("回顾易错点", "Revisit"), t("下一次写作时，再检查同类错误。", "Check for the same mistake in the next draft.")],
  ],
  shadowbuyer: [
    ["compare", t("留存两份报价", "Capture offers"), t("保留不同地区看到的网页和截图。", "Save the page and screenshot for each region.")],
    ["currency", t("统一比较条件", "Align terms"), t("换算币种，再核对税费和预订条件。", "Convert currencies and check taxes and terms.")],
    ["files", t("回到原始页面", "Review sources"), t("对照截图检查差异出在哪里。", "Trace a difference back to the source image.")],
  ],
  sacp: [
    ["edit", t("说明改动", "Record the work"), t("写明已完成的部分和未处理的部分。", "Describe the changes and what’s still open.")],
    ["files", t("附上依据", "Attach evidence"), t("把改动文件与检查结果对应起来。", "Pair the changed files with their checks.")],
    ["handoff", t("交给下一位", "Hand it off"), t("指明谁来复核，还有哪些事要做。", "Name the reviewer and the remaining work.")],
  ],
  "token-prompt-compiler": [
    ["message", t("提出需求", "Request"), t("“让首页在手机上更好读。”", "“Make the homepage easier to read on mobile.”")],
    ["edit", t("限定范围", "Scope"), t("只调整排版，保留原有内容。", "Change the layout and keep the copy intact.")],
    ["check", t("约定验收", "Acceptance"), t("小屏没有横向滚动，文字完整可读。", "No horizontal scrolling or clipped text.")],
  ],
  "solo-ai-company-os": [
    ["roles", t("确定分工", "Choose a role"), t("让技术助手或学习教练接手。", "Choose a technical assistant or a study coach.")],
    ["files", t("读上次记录", "Load notes"), t("从 Markdown 文件中找回目标和决策。", "Read the goals and decisions in Markdown.")],
    ["handoff", t("写下下一步", "Leave a handoff"), t("结束前更新进度，给下一次对话用。", "Save progress for the next session.")],
  ],
};

export const portfolio = [...projects].sort((a, b) => a.order - b.order);
