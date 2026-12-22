# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.0.1] - 2026-12-21

### Added

- **Initial Grok Build & Cursor Plugin Scaffold (`v0.0.1`)**:
  - `.cursor-plugin/plugin.json` manifest (`email-toolkit` / **Email Toolkit**).
  - `mcp.json` and zero-dependency launcher `scripts/run-mcp.mjs` backed by `email-mcp-server.cjs` from [`mariozaizar/email-language-server`](https://github.com/mariozaizar/email-language-server).
  - `.lsp.json` and zero-dependency launcher `scripts/run-lsp.mjs` backed by `email-language-server.cjs`.
  - `skills/email-analysis/SKILL.md` agent workflow skill and `rules/email-files.mdc` glob-scoped file guidelines.
  - Project documentation, policies, and automated GitHub release workflow.

[Unreleased]: https://github.com/mariozaizar/grok-email/compare/v0.0.1...HEAD
[0.0.1]: https://github.com/mariozaizar/grok-email/releases/tag/v0.0.1
