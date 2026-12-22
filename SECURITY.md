# Security Policy

The maintainers of `grok-email` take the security of this project seriously. This document outlines our supported versions, vulnerability scope, and coordinated disclosure process.

## Supported Versions

`grok-email` is currently in pre-1.0 development (`0.0.x`). Security fixes are applied to the latest release on `main`.

| Version | Supported |
| ------- | --------- |
| `0.0.x` (latest) | :white_check_mark: |
| Older pre-releases | :x: |

## Reporting a Vulnerability

**Please do not report security vulnerabilities via public GitHub issues, discussions, or pull requests.**

Please submit vulnerability reports confidentially through GitHub's [Private Vulnerability Reporting](https://github.com/mariozaizar/grok-email/security/advisories/new):

1. Navigate to the **Security** tab of the repository on GitHub.
2. Select **Advisories** from the left-hand menu.
3. Click **Report a vulnerability** to open a private disclosure draft.

## Scope

The following areas are in scope for security reports:

- **Launcher Scripts (`scripts/run-mcp.mjs`, `scripts/run-lsp.mjs`)**: Download integrity, SHA-256 verification, path handling, or command injection issues.
- **Plugin Manifests & Workflows (`.cursor-plugin/plugin.json`, `mcp.json`, `.lsp.json`, `.github/workflows/*`)**: Supply-chain or workflow vulnerabilities.
- **Underlying Server Runtime**: Security bugs in email parsing, HTML sanitization, ReDoS, or attachment extraction should be reported to [`mariozaizar/email-language-server`](https://github.com/mariozaizar/email-language-server/security/advisories/new).

## Response Process & Coordinated Disclosure

1. **Initial Acknowledgment**: Within **48 hours**.
2. **Investigation & Triage**: Within **5 business days**.
3. **Coordinated Disclosure**: Standard **90-day** coordinated disclosure window.
