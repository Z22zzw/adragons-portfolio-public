export const en = {
  archive: {
    all_path: "Archive",
    blog_path: "Tech Blog",
    thinking_path: "Thinking",
    all_title: "All writing",
    blog_title: "Technical blog",
    thinking_title: "Personal thinking",
    all_subtitle:
      "A shared archive for technical notes, build logs, and personal reflections.",
    blog_subtitle:
      "Engineering notes about AI agents, cost design, evidence objects, and workflow reliability.",
    thinking_subtitle:
      "Personal essays about learning, judgment, building, and becoming a more complete operator.",
    empty: "No public notes yet.",
    back: "Back to archive",
    featured: "Featured",
    channels: {
      tech: "Tech blog",
      thinking: "Thinking",
      build: "Build log",
    },
  },
  admin: {
    path: "Writing Desk",
    title: "New Note",
    subtitle:
      "Ctrl+Enter to save. Write in Chinese first, then the system can generate the English version.",
    login_title: "Owner sign in",
    login_subtitle:
      "Enter the private writing desk. The token is used only for this request and never placed in the URL.",
    login_label: "Owner token",
    login_placeholder: "Paste OWNER_MODE_TOKEN from your local environment",
    login_submit: "Open writing desk",
    login_submitting: "checking...",
    login_error: "Sign-in failed. Check the token and current environment.",
    login_back: "Back to home",
    label_title: "Title",
    label_content: "Content (Markdown)",
    placeholder_title: "Note: ...",
    placeholder_content: "## Context\n\n...",
    btn_save: "Save note",
    btn_saving: "saving...",
    btn_clear: "Clear",
    hint_prefix: "Drafts are saved privately under",
    hint_link: "drafts/{lang}",
    hint_suffix: "and must be reviewed before moving into posts.",
    error_required: "Title and content are both required.",
    success_zh_prefix: "saved drafts/zh ->",
    success_en_prefix: "saved drafts/en ->",
    btn_logout: "Sign out owner mode",
    logout_error: "Sign-out failed. Try again.",
    error_prefix: "error:",
  },
};

export type Dictionary = typeof en;
