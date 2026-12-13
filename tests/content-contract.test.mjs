import test from "node:test";
import assert from "node:assert/strict";
import {
  buildFrontmatter,
  containsPrivateLocalPath,
  validateImageAlt,
  validatePostContract,
  validatePostImageTarget,
} from "../lib/content-contract.mjs";

test("accepts a public post image target", () => {
  assert.deepEqual(
    validatePostImageTarget(
      "/assets/posts/journease-if-land-2026/readme-overview.png",
    ),
    [],
  );
});

test("rejects remote, anchor, traversal, and local image targets", () => {
  const invalidTargets = [
    "https://example.com/image.png",
    "data:image/png;base64,abc",
    "#image",
    "/assets/posts/../private.png",
    "/assets/posts/%2e%2e/private.png",
    "C:\\Users\\Evan\\Desktop\\image.png",
  ];

  for (const target of invalidTargets) {
    assert.notDeepEqual(validatePostImageTarget(target), []);
  }
});

test("rejects malformed URI encoding and non-public asset roots", () => {
  assert.match(
    validatePostImageTarget("/assets/posts/%E0%A4%A/image.png").join(" "),
    /URI encoding/i,
  );
  assert.match(
    validatePostImageTarget("/assets/other/image.png").join(" "),
    /assets\/posts/i,
  );
});

test("requires descriptive image alt text", () => {
  assert.deepEqual(validateImageAlt("A product screenshot showing the flow"), []);
  assert.notDeepEqual(validateImageAlt("screenshot"), []);
  assert.notDeepEqual(validateImageAlt(""), []);
});

test("detects Windows, UNC, and private Unix paths", () => {
  assert.equal(containsPrivateLocalPath("F:\\longju\\notes\\draft.md"), true);
  assert.equal(containsPrivateLocalPath("C:/Users/Evan/notes/draft.md"), true);
  assert.equal(containsPrivateLocalPath("\\\\server\\share\\draft.md"), true);
  assert.equal(containsPrivateLocalPath("/home/evan/notes/draft.md"), true);
  assert.equal(containsPrivateLocalPath("/assets/posts/public.png"), false);
  assert.equal(containsPrivateLocalPath("https://example.com/image.png"), false);
});

test("builds a contract-compatible frontmatter block", () => {
  const filename = "2026-07-24-contract-test.md";
  const data = {
    title: "Contract test",
    date: "2026-07-24",
    channel: "thinking",
    featured: false,
    summary: "A valid summary.",
    tags: ["test"],
  };
  const content = "A body with enough meaning to review.";

  assert.deepEqual(validatePostContract({ filename, data, content }), []);
  assert.match(buildFrontmatter(data), /title: "Contract test"/);
});
