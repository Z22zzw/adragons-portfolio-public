const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const FILE_PATTERN = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;
const GENERIC_IMAGE_ALTS = new Set([
  "image",
  "screenshot",
  "photo",
  "picture",
  "图片",
  "截图",
  "图像",
]);
const WINDOWS_ABSOLUTE_PATH_PATTERN =
  /(?:^|[\s("'`])(?:[A-Za-z]:[\\/]|\\\\[^\\/\s]+[\\/])/;
const UNIX_PRIVATE_PATH_PATTERN =
  /(?:^|[\s("'`])\/(?:Users|home|private|tmp|var\/tmp|mnt|media)(?:\/|$)/i;

export const POST_CHANNELS = Object.freeze(["tech", "build", "thinking"]);

export function containsPrivateLocalPath(value) {
  if (typeof value !== "string") {
    return false;
  }

  return (
    WINDOWS_ABSOLUTE_PATH_PATTERN.test(value) ||
    UNIX_PRIVATE_PATH_PATTERN.test(value)
  );
}

export function validateImageAlt(alt) {
  const normalized = typeof alt === "string" ? alt.trim().toLowerCase() : "";

  if (!normalized) {
    return ["image alt text must be a non-empty description"];
  }

  if (GENERIC_IMAGE_ALTS.has(normalized)) {
    return ["image alt text must describe the image, not use a generic label"];
  }

  return [];
}

export function validatePostImageTarget(target) {
  const errors = [];

  if (typeof target !== "string" || !target.trim()) {
    return ["image target must be a non-empty public asset path"];
  }

  const value = target.trim();

  if (/^(?:https?:|data:)/i.test(value)) {
    errors.push("image target must not use a remote or data URL");
  }
  if (value.startsWith("#")) {
    errors.push("image target must not be an anchor");
  }
  if (value.includes("\\")) {
    errors.push("image target must not contain backslashes or local paths");
  }

  let decoded;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    errors.push("image target is not valid URI encoding");
    return errors;
  }

  if (decoded.includes("\\")) {
    errors.push("image target must not contain backslashes or local paths");
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(decoded)) {
    errors.push("image target must be a site asset path, not a URI scheme");
  }

  const assetPath = decoded.split(/[?#]/, 1)[0];
  if (!assetPath.startsWith("/assets/posts/")) {
    errors.push("image target must start with /assets/posts/");
  }

  const segments = assetPath.split("/");
  if (segments.includes("..") || segments.includes(".")) {
    errors.push("image target must not contain traversal path segments");
  }
  if (assetPath.includes("\0")) {
    errors.push("image target must not contain null bytes");
  }

  return [...new Set(errors)];
}

function isValidDate(value) {
  if (typeof value !== "string" || !DATE_PATTERN.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export function validatePostContract({ filename, data, content }) {
  const errors = [];
  const fileMatch = filename.match(FILE_PATTERN);

  if (!fileMatch) {
    errors.push(
      "filename must match YYYY-MM-DD-readable-slug.md using lowercase ASCII",
    );
  }

  if (typeof data.title !== "string" || !data.title.trim()) {
    errors.push("title must be a non-empty string");
  }

  if (!isValidDate(data.date)) {
    errors.push("date must be a real calendar date in YYYY-MM-DD format");
  } else if (fileMatch && data.date !== fileMatch[1]) {
    errors.push(`date ${data.date} does not match the filename prefix`);
  }

  if (!POST_CHANNELS.includes(data.channel)) {
    errors.push("channel must be one of: tech, build, thinking");
  }

  if (typeof data.featured !== "boolean") {
    errors.push("featured must be a boolean");
  }

  if (typeof data.summary !== "string" || !data.summary.trim()) {
    errors.push("summary must be a non-empty string");
  }

  if (
    !Array.isArray(data.tags) ||
    data.tags.some((tag) => typeof tag !== "string" || !tag.trim())
  ) {
    errors.push("tags must be an array of non-empty strings");
  }

  if (typeof content !== "string" || !content.trim()) {
    errors.push("article body must not be empty");
  }

  if (containsPrivateLocalPath(content)) {
    errors.push(
      "article body contains a private local path; use a portable placeholder",
    );
  }

  return errors;
}

export function buildFrontmatter({ title, date, summary, channel = "thinking", tags = ["draft"], featured = false }) {
  return [
    "---",
    `title: ${JSON.stringify(title)}`,
    `date: ${JSON.stringify(date)}`,
    `channel: ${JSON.stringify(channel)}`,
    `featured: ${featured}`,
    `summary: ${JSON.stringify(summary)}`,
    `tags: ${JSON.stringify(tags)}`,
    "---",
    "",
  ].join("\n");
}

export function deriveDraftSummary(markdown, fallback = "Draft pending editorial review.") {
  const candidate = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\n\s*\n/)
    .map((block) =>
      block
        .replace(/^\s*#{1,6}\s+/gm, "")
        .replace(/^\s*[-*+]\s+/gm, "")
        .replace(/[>*_`]/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .find(Boolean);

  const summary = candidate || fallback;
  return summary.length > 180 ? `${summary.slice(0, 177).trim()}...` : summary;
}
