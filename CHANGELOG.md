# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.0.2] - 2026-12-21

### Added

- Added `images/icon.png` (matching sister Email repositories) and configured `logo` in `.cursor-plugin/plugin.json`.
- **GitHub Pages Site (`docs/`)**: Added a zero-dependency promotional landing page (`https://mariozaizar.github.io/grok-email/`) with light/dark theme toggle, plugin MCP/LSP capabilities overview, 8-card feature grid, and ecosystem section.
- **Social Preview Banner (`.github/social.png`)**: Added a `1280×640` Gmail Red social banner matching `email-language-server` (also wired into `README.md` and `docs/images/social.png`).

### Changed

- Renamed plugin identity and MCP server from `email-toolkit` / **Email Toolkit** to `email` / **Email** across `.cursor-plugin/plugin.json`, `mcp.json`, launchers, rules, skills, and documentation.
- Updated documentation, issue templates, and manifest description to refer exclusively to **Grok Build** (retaining technical manifest path `.cursor-plugin/plugin.json` and `${CURSOR_PLUGIN_ROOT}` required by Grok Build).
- Updated `homepage` and `README.md` website link to `https://mariozaizar.github.io/grok-email/`, and updated author URL to `https://www.mariozaizar.com/`.

## [0.0.1] - 2026-12-21

### Added

- **Initial Grok Build & Cursor Plugin Scaffold (`v0.0.1`)**:
  - `.cursor-plugin/plugin.json` manifest (`email-toolkit` / **Email Toolkit**).
  - `mcp.json` and zero-dependency launcher `scripts/run-mcp.mjs` backed by `email-mcp-server.cjs` from [`mariozaizar/email-language-server`](https://github.com/mariozaizar/email-language-server).
  - `.lsp.json` and zero-dependency launcher `scripts/run-lsp.mjs` backed by `email-language-server.cjs`.
  - `skills/email-analysis/SKILL.md` agent workflow skill and `rules/email-files.mdc` glob-scoped file guidelines.
  - Project documentation, policies, and automated GitHub release workflow.

[Unreleased]: https://github.com/mariozaizar/grok-email/compare/v0.0.2...HEAD
[0.0.2]: https://github.com/mariozaizar/grok-email/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/mariozaizar/grok-email/releases/tag/v0.0.1
