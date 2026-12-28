import { assert, editor, run, test } from "quack/test"

test("previews the clicked tab even when another document is active", async () => {
  const path = "docs/Plan.MD"
  editor.setDocument("other.md", "Other")
  editor.setDocument(path, "# Draft", { active: false })
  await run("preview", { kind: "tab", path })
  assert.equal(editor.pages[0]?.title, path)
  assert.equal(editor.pages[0]?.tab?.path, path)
  assert.equal(editor.pages[0]?.tab?.refresh, "preview")
  assert.equal(editor.pages[0]?.markdown, "# Draft")
})

test("reads a closed file from the tree and links back to its source", async () => {
  const path = "notes/Day one.md"
  const markdown = "# Notes\n\n**Hello**\n"
  editor.setFile(path, markdown)
  await run("preview", { kind: "file", path })
  assert.equal(editor.pages[0]?.markdown, markdown)
  const action = editor.pages[0]?.actions?.[0]
  assert.equal(action && "path" in action && action.path, path)
})

test("prefers an unsaved draft from the tree", async () => {
  editor.setFile("README.md", "Saved")
  editor.setDocument("README.md", "Draft")
  await run("preview", { kind: "file", path: "README.md" })
  assert.equal(editor.pages[0]?.markdown, "Draft")
})

test("uses the active file from the command palette", async () => {
  editor.setDocument("notes.md", "# Notes")
  await run("preview")
  assert.equal(editor.pages[0]?.markdown, "# Notes")
})

test("warns outside Markdown files", async () => {
  editor.setDocument("notes.txt", "Text")
  await run("preview")
  assert.equal(editor.pages.length, 0)
  assert.equal(editor.notices[0]?.level, "warning")
})

test("warns instead of truncating an oversized preview", async () => {
  editor.setDocument("long.md", "x".repeat(256 * 1024 + 1))
  await run("preview")
  assert.equal(editor.pages.length, 0)
  assert.equal(editor.notices[0]?.text, "Markdown previews are limited to 256 KiB.")
})

test("refreshes the same preview with the latest unsaved text", async () => {
  const path = "notes.md"
  editor.setFile(path, "Saved")
  await run("preview", { kind: "file", path })
  editor.setDocument(path, "New draft")
  await run("preview", { kind: "tab", path })
  assert.equal(editor.pages[0]?.tab?.path, path)
  assert.equal(editor.pages[1]?.tab?.path, path)
  assert.equal(editor.pages[1]?.markdown, "New draft")
})
