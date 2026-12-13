import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import ts from "typescript";
import {
  validatePortfolio,
  LOCALES,
  PAGE_IDS,
} from "../lib/portfolio-contract.mjs";

const ROOT = process.cwd();
const EXPECTED_SITE_URL = "https://longju.alantern.com";

async function loadTypeScriptModule(relativePath) {
  const filename = path.join(ROOT, relativePath);
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: filename,
  }).outputText;

  return import(`data:text/javascript;base64,${Buffer.from(output).toString("base64")}`);
}

function articleInventory() {
  const inventory = {};

  for (const locale of LOCALES) {
    const directory = path.join(ROOT, "posts", locale);
    const files = fs.existsSync(directory)
      ? fs.readdirSync(directory).filter((file) => file.endsWith(".md"))
      : [];
    inventory[locale] = new Set(files.map((file) => file.replace(/\.md$/, "")));
  }

  return inventory;
}

const portfolio = await loadTypeScriptModule("lib/portfolio.ts");
const metadata = await loadTypeScriptModule("lib/site-metadata.ts");
const errors = validatePortfolio(portfolio, {
  articleSlugs: articleInventory(),
  publicRoot: path.join(ROOT, "public"),
});

if (metadata.SITE_URL !== EXPECTED_SITE_URL) {
  errors.push(
    `lib/site-metadata.ts: SITE_URL must remain ${EXPECTED_SITE_URL}`,
  );
}

for (const locale of LOCALES) {
  for (const pageId of PAGE_IDS) {
    const page = metadata.pageMetadata(
      locale,
      pageId,
      "Contract test",
      "Contract test description",
    );
    const expectedUrl = `${EXPECTED_SITE_URL}/${locale}${pageId === "home" ? "" : `/${pageId}`}`;
    if (page.alternates?.canonical !== expectedUrl) {
      errors.push(
        `metadata ${locale}/${pageId}: canonical must be ${expectedUrl}`,
      );
    }
    if (page.alternates?.languages?.["zh-CN"] !== `${EXPECTED_SITE_URL}/zh${pageId === "home" ? "" : `/${pageId}`}`) {
      errors.push(`metadata ${locale}/${pageId}: zh-CN hreflang mismatch`);
    }
    if (page.alternates?.languages?.en !== `${EXPECTED_SITE_URL}/en${pageId === "home" ? "" : `/${pageId}`}`) {
      errors.push(`metadata ${locale}/${pageId}: en hreflang mismatch`);
    }
  }
}

for (const error of errors) {
  console.error(`ERROR ${error}`);
}

console.log(
  `Portfolio contract: ${errors.length} ${errors.length === 1 ? "error" : "errors"}.`,
);

if (errors.length > 0) {
  process.exitCode = 1;
}
