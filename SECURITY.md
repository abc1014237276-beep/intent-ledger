# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in intent-ledger, please report it responsibly.

**Do not open a public GitHub issue for security vulnerabilities.**

Instead, please open a private security advisory on GitHub:
1. Go to the repository's **Security** tab
2. Click **Report a vulnerability**
3. Fill in the details

We will acknowledge your report within 48 hours and provide a timeline for a fix.

## Security Considerations

intent-ledger is a CLI tool that:

- Reads and writes files in the current working directory
- Does not make network requests
- Does not collect telemetry or analytics
- Does not transmit any data externally

The primary security consideration is that intent-ledger processes YAML files. If you load an intent from an untrusted source, be aware of YAML parsing risks. We use `js-yaml` with safe loading (no `!!js/function` support by default).

## Dependencies

We keep dependencies minimal and actively review them for known vulnerabilities. Run `npm audit` to check for issues in your installation.
