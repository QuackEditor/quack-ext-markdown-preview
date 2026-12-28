import { commands, documents, project, QuackError, ui } from "quack"

async function readMarkdown(path: string, signal: AbortSignal): Promise<string> {
  try {
    return (await documents.read(path, { signal })).text
  } catch (error) {
    if (!(error instanceof QuackError && error.code === "NotFound")) throw error
    return project.readFile(path, { signal })
  }
}

export function activate(): void {
  commands.register("preview", {
    async run({ target, signal, showPage }) {
      try {
        const path = target?.path ?? (await documents.active())?.path
        if (!path?.toLowerCase().endsWith(".md")) {
          await ui.notify("Choose a Markdown (.md) file to preview.", "warning")
          return
        }
        const markdown = await readMarkdown(path, signal)
        await showPage({
          title: path,
          tab: { path, refresh: "preview" },
          markdown,
          actions: [{ label: "Open source", path }],
        })
      } catch (error) {
        if (!(error instanceof QuackError && error.code === "TooLarge")) throw error
        await ui.notify("Markdown previews are limited to 256 KiB.", "warning")
      }
    },
  })
}
