# AGENTS.md

This document provides operational context, technical constraints, testing protocols, and contribution rules for AI coding agents working in `grok-email`.

## Project Overview

`grok-email` is a thin [Grok Build](https://docs.grok.com/build/agents-window/plugins) agent plugin providing RFC 5322, MIME, and MBOX email intelligence via MCP tools, LSP integration, skills, and file rules.

The runtime MCP and LSP servers live in their own standalone repository:
- **[`mariozaizar/email-language-server`](https://github.com/mariozaizar/email-language-server)**: Zero-runtime-dependency TypeScript/Node.js LSP (`email-language-server.cjs`) and MCP (`email-mcp-server.cjs`) bundles.

### Key Components

- `.cursor-plugin/plugin.json`: Plugin manifest (`name: "email"`, `displayName: "Email"`, `logo: "images/icon.png"`).
- `images/icon.png`: Square Email plugin icon.
- `mcp.json` & `scripts/run-mcp.mjs`: Zero-dependency MCP stdio launcher (checks `EMAIL_MCP_SERVER_PATH`, `PATH`, then SHA-256-verified GitHub Release cache).
- `.lsp.json` & `scripts/run-lsp.mjs`: Zero-dependency LSP stdio launcher for Grok Build.
- `skills/email-analysis/SKILL.md`: Portable agent skill for structured email analysis.
- `rules/email-files.mdc`: Glob-scoped rules for `.eml`, `.mbox`, `.mbx`, `.mboxz`, and `.msg` files.
- `docs/`: Zero-dependency GitHub Pages promotional landing page (`https://mariozaizar.github.io/grok-email/`).

### Technical Constraints & Verification

- Keep launcher scripts zero-dependency (Node.js 20+ built-ins only) and verify SHA-256 checksums when downloading release assets.
- Validate JSON manifests and launcher syntax before opening a PR:
  ```bash
  node -e "for (const f of ['.cursor-plugin/plugin.json','mcp.json','.lsp.json']) JSON.parse(require('node:fs').readFileSync(f,'utf8'));"
  node --check scripts/run-mcp.mjs scripts/run-lsp.mjs
  ```

## Pull Request & Contribution Rules

- **AI Contribution Policy**: All AI-assisted contributions must follow [AI_POLICY.md](AI_POLICY.md) (human accountability, local verification, human communication, and no unattended bot submissions).
- **Branch Protection & Direct Pushes**: AI agents must **never** push commits directly to the default branch (`main`). All work must be developed on a dedicated feature or topic branch and submitted via a Pull Request.
- **No Self-Merging**: AI agents must **never** merge Pull Requests into `main`. Merging is reserved for human maintainers, as merging to `main` automatically triggers `.github/workflows/release.yml`.
- **Focused Scope**: Keep changes focused on a single feature, fix, or enhancement.
- **Changelog & Full Release Preparation**:
  - Propose the appropriate [Semantic Versioning](https://semver.org/) bump in `.cursor-plugin/plugin.json` and `CHANGELOG.md` (with today's date in `YYYY-MM-DD` and updated comparison links).
- **Security**: Never file public issues or PRs for security vulnerabilities. Refer to `SECURITY.md` for private disclosure via GitHub Security Advisories.
