# Contributing

Thank you for considering contributing to `grok-email`!

## Development Setup

1. Clone the repository and create a feature branch from `main`:
   ```bash
   git clone https://github.com/mariozaizar/grok-email.git
   cd grok-email
   git checkout -b feat/your-change
   ```
2. Validate JSON manifests and launcher syntax before opening a pull request:
   ```bash
   node -e "for (const f of ['.cursor-plugin/plugin.json','mcp.json','.lsp.json']) JSON.parse(require('node:fs').readFileSync(f,'utf8'));"
   node --check scripts/run-mcp.mjs scripts/run-lsp.mjs
   ```

## Upstream Server

The runtime MCP and LSP servers live in [`mariozaizar/email-language-server`](https://github.com/mariozaizar/email-language-server). Contribute email parsing, decoding, delivery report, LSP, and MCP tool changes upstream there.

## AI Contribution Policy

AI-assisted contributions are welcome when backed by human review, local verification, and human communication; unattended automated pull requests are not permitted. See [AI_POLICY.md](AI_POLICY.md) and [AGENTS.md](AGENTS.md) for details.

## Security Vulnerabilities

If you discover a potential security vulnerability, please do not open a public issue. Refer to [SECURITY.md](SECURITY.md) for confidential disclosure instructions.

## Submitting Pull Requests

1. Create a feature branch from `main`.
2. Keep PRs focused on a single change or fix.
3. Keep launcher scripts zero-dependency (Node.js 20+ built-ins only).
4. Fill out the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md).
