import fs from "node:fs";
import path from "node:path";

const LOCALES = ["zh", "en"];
const PAGE_IDS = ["home", "projects", "articles", "research"];
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ARTICLE_SLUG_PATTERN = /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function add(errors, path, message) {
  errors.push(`${path}: ${message}`);
}

function validateLocalizedText(value, path, errors) {
  if (!isRecord(value)) {
    add(errors, path, "must provide zh and en values");
    return;
  }

  for (const locale of LOCALES) {
    if (typeof value[locale] !== "string" || !value[locale].trim()) {
      add(errors, `${path}.${locale}`, "must be a non-empty string");
    }
  }
}

function validateLocalizedArray(value, path, errors) {
  if (!isRecord(value)) {
    add(errors, path, "must provide zh and en arrays");
    return;
  }

  for (const locale of LOCALES) {
    if (
      !Array.isArray(value[locale]) ||
      value[locale].some(
        (item) => typeof item !== "string" || !item.trim(),
      ) ||
      value[locale].length === 0
    ) {
      add(errors, `${path}.${locale}`, "must be a non-empty string array");
    }
  }
}

function validateHttpUrl(value, path, errors) {
  if (typeof value !== "string" || !value.trim()) {
    add(errors, path, "must be a non-empty URL");
    return;
  }

  let url;
  try {
    url = new URL(value);
  } catch {
    add(errors, path, "must be an absolute URL");
    return;
  }

  if (url.protocol !== "https:") {
    add(errors, path, "must use https");
  }

  if (
    url.hostname === "localhost" ||
    url.hostname === "127.0.0.1" ||
    url.hostname === "[::1]" ||
    value.includes("\\")
  ) {
    add(errors, path, "must not point to a local or Windows path");
  }
}

function validatePublicLink(link, path, errors) {
  if (!isRecord(link)) {
    add(errors, path, "must be an object");
    return;
  }

  if (typeof link.id !== "string" || !ID_PATTERN.test(link.id)) {
    add(errors, `${path}.id`, "must be a lowercase kebab-case id");
  }
  if (typeof link.label !== "string" || !link.label.trim()) {
    add(errors, `${path}.label`, "must be a non-empty string");
  }
  if (typeof link.external !== "boolean") {
    add(errors, `${path}.external`, "must be boolean");
  }
  if (link.footerOnly !== undefined && typeof link.footerOnly !== "boolean") {
    add(errors, `${path}.footerOnly`, "must be boolean when present");
  }

  if (typeof link.href !== "string" || !link.href.trim()) {
    add(errors, `${path}.href`, "must be a non-empty URL");
    return;
  }

  if (link.external) {
    validateHttpUrl(link.href, `${path}.href`, errors);
  } else if (!link.href.startsWith("mailto:")) {
    add(errors, `${path}.href`, "non-external public links must use mailto:");
  }
}

function validateProject(project, path, errors, projectIds) {
  if (!isRecord(project)) {
    add(errors, path, "must be an object");
    return;
  }

  if (typeof project.id !== "string" || !ID_PATTERN.test(project.id)) {
    add(errors, `${path}.id`, "must be a lowercase kebab-case id");
  } else if (projectIds.has(project.id)) {
    add(errors, `${path}.id`, `duplicates ${project.id}`);
  } else {
    projectIds.add(project.id);
  }

  if (!Number.isInteger(project.order) || project.order < 1) {
    add(errors, `${path}.order`, "must be a positive integer");
  }
  if (project.tier !== "core" && project.tier !== "other") {
    add(errors, `${path}.tier`, "must be core or other");
  }
  if (typeof project.featured !== "boolean") {
    add(errors, `${path}.featured`, "must be boolean");
  }

  if (typeof project.title !== "string" || !project.title.trim()) {
    add(errors, `${path}.title`, "must be a non-empty string");
  }

  for (const field of ["type", "summary", "question", "status", "built", "boundary"]) {
    validateLocalizedText(project[field], `${path}.${field}`, errors);
  }

  if (
    !Array.isArray(project.tags) ||
    project.tags.length === 0 ||
    project.tags.some((tag) => typeof tag !== "string" || !tag.trim())
  ) {
    add(errors, `${path}.tags`, "must be a non-empty string array");
  }

  if (!Array.isArray(project.links) || project.links.length === 0) {
    add(errors, `${path}.links`, "must contain at least one link");
    return;
  }

  project.links.forEach((link, index) => {
    const linkPath = `${path}.links[${index}]`;
    if (!isRecord(link)) {
      add(errors, linkPath, "must be an object");
      return;
    }
    validateLocalizedText(link.label, `${linkPath}.label`, errors);
    validateHttpUrl(link.href, `${linkPath}.href`, errors);
  });
}

function validateResearchQuestion(
  question,
  path,
  errors,
  projectIds,
  articleSlugs,
) {
  if (!isRecord(question)) {
    add(errors, path, "must be an object");
    return;
  }

  if (typeof question.id !== "string" || !ID_PATTERN.test(question.id)) {
    add(errors, `${path}.id`, "must be a lowercase kebab-case id");
  }
  if (!Number.isInteger(question.order) || question.order < 1) {
    add(errors, `${path}.order`, "must be a positive integer");
  }
  for (const field of ["title", "hypothesis", "validation", "openQuestion"]) {
    validateLocalizedText(question[field], `${path}.${field}`, errors);
  }

  if (
    !Array.isArray(question.relatedProjectIds) ||
    question.relatedProjectIds.length === 0
  ) {
    add(errors, `${path}.relatedProjectIds`, "must be a non-empty array");
  } else {
    const seen = new Set();
    for (const projectId of question.relatedProjectIds) {
      if (typeof projectId !== "string" || !projectIds.has(projectId)) {
        add(
          errors,
          `${path}.relatedProjectIds`,
          `references unknown project ${String(projectId)}`,
        );
      }
      if (seen.has(projectId)) {
        add(errors, `${path}.relatedProjectIds`, `duplicates ${projectId}`);
      }
      seen.add(projectId);
    }
  }

  if (!isRecord(question.relatedArticleSlugs)) {
    add(errors, `${path}.relatedArticleSlugs`, "must be an object");
    return;
  }

  for (const locale of LOCALES) {
    const slugs = question.relatedArticleSlugs[locale];
    if (slugs === undefined) continue;
    if (!Array.isArray(slugs)) {
      add(errors, `${path}.relatedArticleSlugs.${locale}`, "must be an array");
      continue;
    }

    const seen = new Set();
    for (const slug of slugs) {
      if (typeof slug !== "string" || !ARTICLE_SLUG_PATTERN.test(slug)) {
        add(
          errors,
          `${path}.relatedArticleSlugs.${locale}`,
          `invalid article slug ${String(slug)}`,
        );
      } else if (articleSlugs && !articleSlugs[locale]?.has(slug)) {
        add(
          errors,
          `${path}.relatedArticleSlugs.${locale}`,
          `references missing article ${slug}`,
        );
      }
      if (seen.has(slug)) {
        add(errors, `${path}.relatedArticleSlugs.${locale}`, `duplicates ${slug}`);
      }
      seen.add(slug);
    }
  }
}

export function validatePortfolio(
  { profile, navigation, publicLinks, projects, researchQuestions, pageCopy },
  { articleSlugs, publicRoot } = {},
) {
  const errors = [];

  if (!isRecord(profile)) {
    add(errors, "profile", "must be an object");
  } else {
    for (const field of ["name", "chineseName", "email", "portrait"]) {
      if (typeof profile[field] !== "string" || !profile[field].trim()) {
        add(errors, `profile.${field}`, "must be a non-empty string");
      }
    }
    if (!/^\S+@\S+\.\S+$/.test(profile.email ?? "")) {
      add(errors, "profile.email", "must be an email address");
    }
    if (typeof profile.portrait === "string") {
      if (!profile.portrait.startsWith("/") || profile.portrait.includes("..")) {
        add(errors, "profile.portrait", "must be a safe public-root path");
      } else if (publicRoot) {
        const fsPath = path.join(publicRoot, profile.portrait.slice(1));
        if (!fs.existsSync(fsPath)) {
          add(errors, "profile.portrait", `file does not exist: ${profile.portrait}`);
        }
      }
    }
    validateLocalizedText(profile.portraitAlt, "profile.portraitAlt", errors);
    validateLocalizedArray(profile.introduction, "profile.introduction", errors);
  }

  if (!Array.isArray(navigation)) {
    add(errors, "navigation", "must be an array");
  } else {
    const navigationIds = new Set();
    for (const [index, item] of navigation.entries()) {
      const path = `navigation[${index}]`;
      if (!isRecord(item)) {
        add(errors, path, "must be an object");
        continue;
      }
      if (!PAGE_IDS.includes(item.id)) {
        add(errors, `${path}.id`, `unknown page id ${String(item.id)}`);
      }
      if (navigationIds.has(item.id)) {
        add(errors, `${path}.id`, `duplicates ${item.id}`);
      }
      navigationIds.add(item.id);
      validateLocalizedText(item.label, `${path}.label`, errors);
    }
    for (const pageId of PAGE_IDS) {
      if (!navigationIds.has(pageId)) {
        add(errors, "navigation", `missing page id ${pageId}`);
      }
    }
  }

  if (!Array.isArray(publicLinks)) {
    add(errors, "publicLinks", "must be an array");
  } else {
    const linkIds = new Set();
    for (const [index, link] of publicLinks.entries()) {
      const path = `publicLinks[${index}]`;
      validatePublicLink(link, path, errors);
      if (isRecord(link) && linkIds.has(link.id)) {
        add(errors, `${path}.id`, `duplicates ${link.id}`);
      }
      if (isRecord(link)) linkIds.add(link.id);
    }
    const emailLink = publicLinks.find((link) => link?.id === "email");
    if (profile?.email && emailLink?.href !== `mailto:${profile.email}`) {
      add(errors, "publicLinks.email", "must match profile.email");
    }
  }

  const projectIds = new Set();
  if (!Array.isArray(projects) || projects.length === 0) {
    add(errors, "projects", "must contain at least one project");
  } else {
    const orders = new Set();
    projects.forEach((project, index) => {
      validateProject(project, `projects[${index}]`, errors, projectIds);
      if (isRecord(project)) {
        if (orders.has(project.order)) {
          add(errors, `projects[${index}].order`, `duplicates ${project.order}`);
        }
        orders.add(project.order);
      }
    });
  }

  if (!Array.isArray(researchQuestions)) {
    add(errors, "researchQuestions", "must be an array");
  } else {
    const researchIds = new Set();
    const orders = new Set();
    researchQuestions.forEach((question, index) => {
      const path = `researchQuestions[${index}]`;
      validateResearchQuestion(
        question,
        path,
        errors,
        projectIds,
        articleSlugs,
      );
      if (isRecord(question)) {
        if (researchIds.has(question.id)) {
          add(errors, `${path}.id`, `duplicates ${question.id}`);
        }
        if (orders.has(question.order)) {
          add(errors, `${path}.order`, `duplicates ${question.order}`);
        }
        researchIds.add(question.id);
        orders.add(question.order);
      }
    });
  }

  if (!isRecord(pageCopy)) {
    add(errors, "pageCopy", "must be an object");
  } else {
    for (const locale of LOCALES) {
      if (!isRecord(pageCopy[locale])) {
        add(errors, `pageCopy.${locale}`, "must be an object");
        continue;
      }
      for (const pageId of PAGE_IDS) {
        const copy = pageCopy[locale][pageId];
        if (!isRecord(copy)) {
          add(errors, `pageCopy.${locale}.${pageId}`, "must be an object");
          continue;
        }
        for (const [key, value] of Object.entries(copy)) {
          if (typeof value !== "string" || !value.trim()) {
            add(errors, `pageCopy.${locale}.${pageId}.${key}`, "must be non-empty");
          }
        }
      }
    }
  }

  const serialized = JSON.stringify({ profile, navigation, publicLinks, projects, researchQuestions, pageCopy });
  if (/[A-Za-z]:\\|(?:^|["'])\/Users\/|OWNER_MODE_TOKEN|sk-[A-Za-z0-9]{12,}/.test(serialized)) {
    add(errors, "portfolio", "contains a private path or credential-like value");
  }

  return errors;
}

export { ARTICLE_SLUG_PATTERN, ID_PATTERN, LOCALES, PAGE_IDS };
