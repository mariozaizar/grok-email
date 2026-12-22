# Installation

## Requirements

- **Node.js 20+** on `PATH` (used to run the zero-dependency `email-mcp-server.cjs` and `email-language-server.cjs` bundles).
- **Recommended IDE Companion**: Install **Email Toolkit** (`mariozaizar.email`) from [Open VSX](https://open-vsx.org/extension/mariozaizar/email) for syntax highlighting, outlines, folding, and preview panes in Grok Build IDE and Cursor.

## 1. Install from Marketplace

Search for **Email Toolkit** (`email-toolkit`) in the **Grok Build Marketplace** or **Cursor Marketplace** and install at the user or project level.

## 2. Install Manually (Local / Project)

Clone this repository into your global or workspace plugins directory:

```bash
# Global Grok Build plugins directory
git clone https://github.com/mariozaizar/grok-email.git ~/.grok/plugins/email-toolkit

# Or project-scoped
git clone https://github.com/mariozaizar/grok-email.git .grok/plugins/email-toolkit
```

On first launch, `scripts/run-mcp.mjs` and `scripts/run-lsp.mjs` automatically download and SHA-256-verify the pinned release bundles from [`mariozaizar/email-language-server`](https://github.com/mariozaizar/email-language-server/releases) into `~/.cache/email-language-server/`.

## 3. Local Development Overrides

To test against a local checkout of `email-language-server`, set:

```bash
export EMAIL_MCP_SERVER_PATH="/path/to/email-language-server/dist/email-mcp-server.cjs"
export EMAIL_LANGUAGE_SERVER_PATH="/path/to/email-language-server/dist/email-language-server.cjs"
```

Or pin a specific release tag via `EMAIL_LS_VERSION=v0.1.0`.
