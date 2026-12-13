import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  PAGE_IDS,
  validatePortfolio,
} from "../lib/portfolio-contract.mjs";

function localized(value = "value") {
  return { zh: value, en: value };
}

function pageCopy() {
  return Object.fromEntries(
    ["zh", "en"].map((locale) => [
      locale,
      Object.fromEntries(PAGE_IDS.map((page) => [page, { title: `${locale}-${page}` }])),
    ]),
  );
}

function project(id = "alpha", order = 1) {
  return {
    id,
    order,
    tier: "core",
    featured: true,
    title: "Alpha",
    type: localized("System"),
    summary: localized("A short description"),
    question: localized("Question"),
    status: localized("Active"),
    tags: ["test"],
    built: localized("Built"),
    boundary: localized("Boundary"),
    links: [{ label: localized("Repository"), href: "https://example.com/alpha" }],
  };
}

function validPortfolio() {
  return {
    profile: {
      name: "Evan Ma",
      chineseName: "马龙驹",
      email: "adragon@example.com",
      portrait: "/portrait.jpg",
      portraitAlt: localized("Portrait"),
      introduction: { zh: ["Intro"], en: ["Intro"] },
    },
    navigation: PAGE_IDS.map((id) => ({ id, label: localized(id) })),
    publicLinks: [
      {
        id: "email",
        label: "Email",
        href: "mailto:adragon@example.com",
        external: false,
      },
    ],
    projects: [project()],
    researchQuestions: [
      {
        id: "question-one",
        order: 1,
        title: localized("Title"),
        hypothesis: localized("Hypothesis"),
        validation: localized("Validation"),
        openQuestion: localized("Open question"),
        relatedProjectIds: ["alpha"],
        relatedArticleSlugs: {
          zh: ["2026-07-24-test-article"],
          en: ["2026-07-24-test-article"],
        },
      },
    ],
    pageCopy: pageCopy(),
  };
}

const articleSlugs = {
  zh: new Set(["2026-07-24-test-article"]),
  en: new Set(["2026-07-24-test-article"]),
};

test("accepts a complete portfolio fixture", () => {
  assert.deepEqual(
    validatePortfolio(validPortfolio(), { articleSlugs }),
    [],
  );
});

test("requires a project summary in both languages", () => {
  const portfolio = validPortfolio();
  delete portfolio.projects[0].summary.en;

  const errors = validatePortfolio(portfolio, { articleSlugs });
  assert.ok(errors.some((error) => error.includes("projects[0].summary.en")));
});

test("rejects duplicate project IDs and order values", () => {
  const portfolio = validPortfolio();
  portfolio.projects.push(project("alpha", 1));

  const errors = validatePortfolio(portfolio, { articleSlugs });
  assert.ok(errors.some((error) => error.includes("projects[1].id: duplicates alpha")));
  assert.ok(errors.some((error) => error.includes("projects[1].order: duplicates 1")));
});

test("rejects dangling project references", () => {
  const portfolio = validPortfolio();
  portfolio.researchQuestions[0].relatedProjectIds = ["missing-project"];

  const errors = validatePortfolio(portfolio, { articleSlugs });
  assert.ok(errors.some((error) => error.includes("references unknown project missing-project")));
});

test("rejects missing article companions referenced by research", () => {
  const portfolio = validPortfolio();
  portfolio.researchQuestions[0].relatedArticleSlugs.zh = [
    "2026-07-24-not-in-inventory",
  ];

  const errors = validatePortfolio(portfolio, { articleSlugs });
  assert.ok(errors.some((error) => error.includes("references missing article 2026-07-24-not-in-inventory")));
});

test("the repository portfolio validator passes the live registry", () => {
  const output = execFileSync(process.execPath, ["scripts/validate-portfolio.mjs"], {
    cwd: process.cwd(),
    encoding: "utf8",
  });

  assert.match(output, /Portfolio contract: 0 errors\./);
});
