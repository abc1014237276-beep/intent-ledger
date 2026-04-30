# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial CLI with `init`, `new`, `check`, `status`, `archive`, `promote`, `doctor` commands
- Default templates for `intent.yml`, `spec.md`, `plan.md`, `tasks.md`, `acceptance.md`, `decisions.md`, `tests.md`
- Zod schema validation for intent files
- Sequential ID generation
- Slug generation from title
- GitHub PR template and CI workflow
- `AGENTS.md` for AI agent instructions
- Philosophy, AI agents, and spec lifecycle documentation

## [0.1.0] - 2024-01-01

### Added
- Initial release of intent-ledger
- Core CLI commands: `init`, `new`, `check`, `status`, `archive`, `promote`, `doctor`
- Default templates for all intent document types
- JSON output support for `status` command
- Non-zero exit codes for validation failures
- Cross-platform support (macOS, Linux, Windows)
