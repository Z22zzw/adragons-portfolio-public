import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import matter from "gray-matter";
import {
  validateImageAlt,
  validatePostContract,
  validatePostImageTarget,
} from "../lib/content-contract.mjs";

const ROOT = process.cwd();
const LOCALES = ["zh", "en"];
const errors = [];
const warnings = [];
const inventories = new Map();

function report(target, file, message) {
  target.push(`${path.relative(ROOT, file)}: ${message}`);
}

function imageTargets(markdown) {
  const targets = [];
  const pattern = /!\[([^\]]*)\]\((?:<([^>]+)>|([^\s)]+))(?:\s+["'][^"']*["'])?\)/g;

  for (const match of markdown.matchAll(pattern)) {
    targets.push({ alt: match[1], target: match[2] ?? match[3] });
  }

  return targets;
}

function validateImage(file, { alt, target }) {
  for (const message of validateImageAlt(alt)) {
    report(errors, file, message);
  }

  const targetErrors = validatePostImageTarget(target);
  for (const message of targetErrors) {
    report(errors, file, message);
  }

  if (targetErrors.length > 0) {
    return;
  }

  const withoutQuery = target.split(/[?#]/, 1)[0];
  let decoded;

  try {
    decoded = decodeURIComponent(withoutQuery);
  } catch {
    report(errors, file, `image path is not valid URI encoding: ${target}`);
    return;
  }

  const imagePath = decoded.startsWith("/")
    ? path.join(ROOT, "public", decoded.slice(1))
    : path.resolve(path.dirname(file), decoded);

  if (!fs.existsSync(imagePath)) {
    report(errors, file, `referenced image does not exist: ${target}`);
  }
}

function validatePost(locale, file) {
  const filename = path.basename(file);

  let parsed;
  try {
    parsed = matter(fs.readFileSync(file, "utf8"));
  } catch (error) {
    report(
      errors,
      file,
      `frontmatter could not be parsed: ${error instanceof Error ? error.message : String(error)}`,
    );
    return null;
  }

  const { data, content } = parsed;
  for (const message of validatePostContract({ filename, data, content })) {
    report(errors, file, message);
  }

  for (const target of imageTargets(content)) {
    validateImage(file, target);
  }

  return {
    locale,
    filename,
    slug: filename.replace(/\.md$/, ""),
  };
}

for (const locale of LOCALES) {
  const directory = path.join(ROOT, "posts", locale);

  if (!fs.existsSync(directory)) {
    report(errors, directory, "locale directory does not exist");
    inventories.set(locale, []);
    continue;
  }

  const files = fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => path.join(directory, entry.name))
    .sort();

  const posts = files.map((file) => validatePost(locale, file)).filter(Boolean);
  const seen = new Set();

  for (const post of posts) {
    if (seen.has(post.slug)) {
      report(errors, path.join(directory, post.filename), `duplicate slug: ${post.slug}`);
    }
    seen.add(post.slug);
  }

  inventories.set(locale, posts);
}

for (const locale of LOCALES) {
  const otherLocale = locale === "zh" ? "en" : "zh";
  const otherSlugs = new Set(
    (inventories.get(otherLocale) ?? []).map((post) => post.slug),
  );

  for (const post of inventories.get(locale) ?? []) {
    if (!otherSlugs.has(post.slug)) {
      report(
        warnings,
        path.join(ROOT, "posts", locale, post.filename),
        `no ${otherLocale} companion with the same slug`,
      );
    }
  }
}

for (const warning of warnings) {
  console.warn(`WARN  ${warning}`);
}

for (const error of errors) {
  console.error(`ERROR ${error}`);
}

const total = [...inventories.values()].reduce(
  (count, posts) => count + posts.length,
  0,
);

console.log(
  `Content check: ${total} files, ${errors.length} ${errors.length === 1 ? "error" : "errors"}, ${warnings.length} ${warnings.length === 1 ? "warning" : "warnings"}.`,
);

if (errors.length > 0) {
  process.exitCode = 1;
}
