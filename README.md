# grok-email

An **Email** agent plugin for [Grok Build](https://docs.grok.com/build/agents-window/plugins) providing RFC 5322, MIME, and MBOX email intelligence via MCP tools, LSP integration, agent skills, and file rules, created with ❤ by [@mariozaizar](https://www.mariozaizar.com/) in California, US.

![grok-email preview](.github/social.png)

## Features

- **MCP Email Tools (`mcp.json`)**: Structured email parsing (`parse_email`), `Received:` hop delivery reports with Mermaid diagrams (`delivery_report`), 2-pass PII anonymization (`anonymize_email`), RFC 2047 / Base64 / Quoted-Printable decoding (`decode_mime`), safe attachment inspection and non-clobbering extraction (`extract_attachment`), and sanitized HTML previews (`preview_email`).
- **LSP Support (`.lsp.json`)**: Wires [`email-language-server`](https://github.com/mariozaizar/email-language-server) for `.eml`, `.mbox`, `.mbx`, `.mboxz`, and `.msg` files in Grok Build.
- **Agent Skill (`skills/email-analysis/SKILL.md`)**: Guides AI agents through safe, structured email inspection and redaction workflows.
- **Scoped File Rules (`rules/email-files.mdc`)**: Automatic guardrails when working with `.eml` and `.mbox` files.
- **Editor UI Companion**: Pair with [`vscode-email`](https://open-vsx.org/extension/mariozaizar/email) on **Open VSX** for syntax highlighting, folding, hover tooltips, and live preview panes inside Grok Build IDE.

## Architecture

```text
grok-email  (this repository: thin Grok Build plugin)
  ├── .cursor-plugin/plugin.json
  ├── images/icon.png
  ├── mcp.json  ──▶ scripts/run-mcp.mjs ──▶ email-mcp-server.cjs
  ├── .lsp.json ──▶ scripts/run-lsp.mjs ──▶ email-language-server.cjs
  ├── skills/email-analysis/SKILL.md
  └── rules/email-files.mdc
```

All runtime parsing, decoding, sanitization, and anonymization live in the zero-dependency [`mariozaizar/email-language-server`](https://github.com/mariozaizar/email-language-server) repository.

## Installation

See **[INSTALL.md](INSTALL.md)** for Marketplace installation, local workspace setup (`.grok/plugins/`), and local development overrides (`EMAIL_MCP_SERVER_PATH` / `EMAIL_LANGUAGE_SERVER_PATH`).

## References

- **Website**: [mariozaizar.github.io/grok-email](https://mariozaizar.github.io/grok-email/)
- **Documentation**:
  - [INSTALL.md](INSTALL.md)
  - [CHANGELOG.md](CHANGELOG.md)
  - [AGENTS.md](AGENTS.md)
- **Community & Policies**:
  - [ACCESSIBILITY.md](ACCESSIBILITY.md)
  - [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
  - [LICENSE.md](LICENSE.md)
  - [SECURITY.md](SECURITY.md)
- **Sibling Packages**:
  - [email-language-server](https://github.com/mariozaizar/email-language-server) *(Shared zero-dependency LSP & MCP runtime)*
  - [antigravity-email](https://github.com/mariozaizar/antigravity-email) *(Google Antigravity Agent Marketplace plugin)*
  - [vscode-email](https://github.com/mariozaizar/vscode-email) *(Visual Studio Code & Open VSX: syntax highlighting & preview UI)*
  - [zed-email](https://github.com/mariozaizar/zed-email) *(Zed)*
  - [tree-sitter-email](https://github.com/mariozaizar/tree-sitter-email) *(Tree-sitter grammar & Wasm scanner)*
  - [email.sublime-syntax](https://github.com/mariozaizar/email.sublime-syntax) *(Sublime Text 4 & bat)*
  - [eml-tmLanguage](https://github.com/mariozaizar/eml-tmLanguage) *(Sublime Text 3 & TextMate 2)*
  - [language-eml](https://github.com/mariozaizar/language-eml) *(Pulsar & Atom)*
  - [emails](https://github.com/mariozaizar/emails) *(Shared test fixture corpus)*
