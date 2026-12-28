# Markdown Preview

Right-click an `.md` tab or a Markdown file in the project tree and choose **Markdown Preview: Open preview**. You can also run the command from the palette for the active file.

Quack renders the page with its built-in Markdown renderer. The preview includes unsaved changes in loaded documents. For a closed file, it reads the saved copy without opening a new tab.

Switch between the file and its **Preview** tab. Each time you return to the preview, Quack refreshes it with the latest text and keeps your scroll position. **Open source** takes you to the file. Running the command again reuses the same preview tab.

Preview tabs last until you close them or leave the project. Older versions of Quack show the preview over the editor. On those versions, run the command again to refresh it.

## Install

Search for **Markdown Preview** in Quack’s Extensions settings. Alternatively, choose **Extensions: Install from Git** and enter `https://github.com/QuackEditor/quack-ext-markdown-preview`.

Requires Quack extension API 4 and a local project. On first use, allow read access to open documents and project files. The extension runs locally and makes no network requests.

## Preview limits

Quack accepts up to 256 KiB of Markdown per page. Images appear as alternative text and raw HTML is omitted.

## Development

With Quack’s extension tools on your path, run the following in the repository root.

```sh
bun install
quack-ext types .
quack-ext check . --json
quack-ext test . --json
```

Choose **Extensions: Load Folder** in Quack to try the checkout.
