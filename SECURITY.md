# Security and private reporting

AskDodo Models `0.3.0` targets DSH `0.4.0-rc.2` and is licensed under [MIT](LICENSE). The package targets the official public npm registry and has no install or publish lifecycle script or automatic release workflow. Use a versioned source or tarball and verify its checksum. Historical compatibility and security checks do not constitute a security warranty.

This policy and its reporting link apply to the active `dsh-askdodo-models` package and repository.

## Credentials and destinations

Use DSH's native **Settings → Models → AskDodo** form or its `ASKDODO_MODELS_API_KEY` environment fallback. The plugin names that credential reference; it does not read the credential store, copy keys, validate accounts or query balances. The native credential backend may store plaintext files such as `.credentials.yaml`. Keep its configuration directory out of version control and use a host you trust. The configured inference destination is `https://gateway.askdodo.com/api/v1`, using the host's pi-ai provider. Editing the native endpoint can change where that host sends credentials and conversation context.

Anonymous metadata fetches go only to `https://gateway.askdodo.com/v1/api-models?type=text`, without a key. They reject redirects, time out after 15 seconds and stop after 2 MiB. Only seven reviewed IDs are admitted. Local names and capacity ceilings are authoritative; remote names, links and arbitrary fields do not become UI or configuration. Offline or invalid data preserves the previous list. Removal uses conservative repeated observations, not a paid availability probe. A compromised catalog can still supply plausible but incorrect allowed metadata; the safeguards cannot prove upstream truth.

## Sessions and permissions

The plugin does not alter host permissions, select a replacement model, resend prompts, replay tools or add inference retries. DSH owns its native retries, credentials, request logs and model defaults. Model requests can include history, files and tool results; metered charges can remain after stopping.

Diagnostics keep only a failure category, step attribution and time in process memory. Results are shown only for the foreground session and binding generation. An explicit **View interrupted text** action reads ordinary text from that session's already-loaded, contiguous failed-attempt records. It excludes reasoning and tool payloads, does not page history or write a copy, and clears on close or session change. The host's existing session log is unchanged. Trust the DSH host and its browser origin before entering a key or opening private work.

## Dependencies and review limits

The package has no ordinary runtime dependency; the host supplies the exact `@deepseek-ai/dsh-llm-pi-ai@0.4.0-rc.2` peer and its shared browser modules. Generated client code contains this plugin's source, not a bundled SDK. Build and checks use Node built-ins. Development SDK resolution is separate from host installation.

On 2026-12-31, an isolated, script-disabled lock resolution of the historical `dsh-askdodo` development/peer graph covered 106 packages and `npm audit` reported zero known findings. Renaming the package does not turn that record into a new audit. That is a dated advisory check, not proof of safety. A separate audit of the existing DSH+Node installation lock covered 744 packages and reported four affected packages (two high, two moderate): MCP client/server, `fflate` and `tar`. Those are host-owned dependencies and were not silently replaced. Consult the [MCP client advisory](https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-6prh-2h8m-c8cw), [MCP server advisory](https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-jm63-cq47-j5jp), [fflate release](https://github.com/101arrowz/fflate/releases/tag/v0.8.3) and [tar advisory](https://github.com/isaacs/node-tar/security/advisories/GHSA-25mm-r35j-6hgm). Host owners should assess and update the host through its supported process.

## Report privately

Use [GitHub private vulnerability reporting](https://github.com/askdodo-ai/dsh-askdodo-models/security/advisories/new) **if it is enabled for this repository**. GitHub only accepts this route when the repository feature is available, as described in its [reporting guide](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/report-privately). If it is unavailable, contact the repository owner through a private channel you already trust. This document does not claim that the GitHub entry is enabled, that a dedicated email address exists, or that a response-time guarantee is offered.

Do not post vulnerability details in a public issue. Include the affected source commit, plugin/DSH versions, platform, expected behavior, impact and a small fictional reproduction. Exclude keys, `.env`, raw sessions, prompts, responses, signed links, personal paths and unredacted logs. If a key was exposed, revoke or rotate it with its issuer; deleting the latest file does not erase Git history.

请在仓库已启用时使用 GitHub 私下漏洞报告；不可用时，通过已信任的私下渠道联系仓库所有者。不要在公开问题中披露漏洞细节、真实 Key、会话或原始日志。这里只承诺处理方式，不声称已开通报告入口、邮箱或响应时限。
