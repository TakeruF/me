# Token Meter Privacy Policy

Last updated: December 1, 2026

Token Meter is an app for reviewing your Claude Code, Codex and Copilot CLI usage on your own Mac.

## Data handled

- Usage-related fields inside `~/.claude/projects`, `~/.codex/sessions` and `~/.copilot/session-state`
- The OAuth access token Claude Code stores in the macOS Keychain (only when you explicitly enable the Claude integration)
- Token counts, timestamps, model names, usage rates and reset times

Prompt text and response text are not stored. The OAuth access token and raw Keychain data are never written to logs,
UserDefaults, SQLite, analytics, crash reports or plain-text files.

## What leaves your device

When the Claude integration is enabled, the OAuth access token is used solely to authenticate against Anthropic's
usage endpoint. No data is sent to a Token Meter server, an advertising provider or an analytics provider.

When update checks are enabled on macOS, the app connects to an update feed on GitHub, and to GitHub Releases when downloading an update. Prompts, responses, token usage and OAuth access tokens are not included in update checks. Automatic update checks can be turned off in Settings > Updates.

## Local storage

On macOS, aggregated data is stored in the Application Support area and in the App Group container used by the widgets.
The OAuth access token is not among the stored data.

## Your control

The Claude integration can be disabled in Settings at any time. Settings also includes an action for deleting local history. To remove the related macOS data after uninstalling the app, delete Token Meter's Application Support directory and App Group container.

## Contact

For bugs or privacy questions, get in touch through
[GitHub Issues](https://github.com/TakeruF/token_meter/issues).
