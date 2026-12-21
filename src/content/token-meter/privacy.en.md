# Token Meter Privacy Policy

Last updated: December 21, 2026

Token Meter is an app for reviewing your Claude Code, Codex, Copilot CLI, Antigravity CLI, Kimi Code CLI and ZCode usage on your own Mac.

## Data handled

- Usage-related fields inside `~/.claude/projects`, `~/.codex/sessions`, `~/.copilot/session-state`,
  `~/.gemini/antigravity-cli/conversations`, `~/.kimi-code/sessions` and `~/.zcode/cli/db/db.sqlite`
  (Copilot CLI, Antigravity CLI, Kimi Code CLI and ZCode only when you enable them)
- The OAuth access token Claude Code stores in the macOS Keychain (only when you explicitly enable the Claude integration)
- Usage rates and reset times reported by `agy usage` (when Antigravity CLI is enabled; the quota check is on by default and can be turned off in Settings)
- Token counts, timestamps, model names, usage rates and reset times

Prompt text and response text are not stored. The OAuth access token and raw Keychain data are never written to logs,
UserDefaults, SQLite, analytics, crash reports or plain-text files.
To reduce Keychain prompts, a copy of only the access token (with its expiry, never the refresh token) and the
two fields used for the plan label (`subscriptionType`, `rateLimitTier`) is kept in a Keychain item that belongs
to Token Meter. It is deleted when you turn the Claude integration off.

## What leaves your device

When the Claude integration is enabled, the OAuth access token is used solely to authenticate against Anthropic's
usage endpoint. No data is sent to a Token Meter server, an advertising provider or an analytics provider.

When the Antigravity quota check is on (the default once Antigravity CLI is enabled), Token Meter runs the `agy usage`
command on your Mac. agy asks Google for your limits with its own sign-in; Token Meter never reads that sign-in.
Only the returned usage rates and reset times are used for display.

When update checks are enabled on macOS, the app connects to an update feed on GitHub, and to GitHub Releases when downloading an update. Prompts, responses, token usage and OAuth access tokens are not included in update checks. Automatic update checks can be turned off in Settings > Updates.

## Local storage

On macOS, aggregated data is stored in the Application Support area and in the App Group container used by the widgets.
Neither contains the OAuth access token. The copy of the access token is kept only in Token Meter's own Keychain item
(`com.tokenmeter.app.claude-access-token`) and is never passed to the widgets.

## Your control

The Claude integration and the Antigravity quota check can be disabled in Settings at any time. Disabling the Claude integration also deletes the access token copy from the Keychain. Settings also includes an action for deleting local history. To remove the related macOS data after uninstalling the app, delete Token Meter's Application Support directory, its App Group container and the `com.tokenmeter.app.claude-access-token` Keychain item.

## Contact

For bugs or privacy questions, get in touch through
[GitHub Issues](https://github.com/TakeruF/token_meter/issues).
