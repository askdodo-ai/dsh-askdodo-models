# Security and private reporting

This is a private, unpublished preview for DSH `0.4.0-rc.2`. `private: true` and `UNLICENSED` are intentional. There is no automatic publishing or install script.

## Credentials and destinations

Enter the AskDodo key only in DSH's native **Settings → Models → AskDodo** form. The plugin names `ASKDODO_MODELS_API_KEY`; it does not read the credential store, copy keys, validate accounts or query balances. The configured inference destination is `https://gateway.askdodo.com/api/v1`, using the host's pi-ai provider. Editing the native endpoint can change where that host sends credentials and conversation context; only use a destination you trust.

Anonymous metadata fetches go only to `https://gateway.askdodo.com/v1/api-models?type=text`, without a key. They reject redirects, time out after 15 seconds and stop after 2 MiB. Only seven reviewed IDs are admitted. Local names and capacity ceilings are authoritative; remote names, links and arbitrary fields do not become UI or configuration. Offline or invalid data preserves the previous list. Removal uses conservative repeated observations, not a paid availability probe. A compromised catalog can still supply plausible but incorrect allowed metadata; the safeguards cannot prove upstream truth.

## Sessions and permissions

The plugin does not alter host permissions, select a replacement model, resend prompts, replay tools or add inference retries. DSH owns its native retries, credentials, request logs and model defaults. Model requests can include history, files and tool results; metered charges can remain after stopping.

Diagnostics keep only a failure category, step attribution and time in process memory. Results are shown only for the foreground session and binding generation. An explicit **View interrupted text** action reads ordinary text from that session's already-loaded, contiguous failed-attempt records. It excludes reasoning and tool payloads, does not page history or write a copy, and clears on close or session change. The host's existing session log is unchanged. Trust the DSH host and its browser origin before entering a key or opening private work.

## Dependencies and review limits

The package has no ordinary runtime dependency; the host supplies the exact `@deepseek-ai/dsh-llm-pi-ai@0.4.0-rc.2` peer and its shared browser modules. Generated client code contains this plugin's source, not a bundled SDK. Build and checks use Node built-ins. Development SDK resolution is separate from host installation.

On 2026-12-31, an isolated, script-disabled lock resolution of this package's development/peer graph covered 106 packages and `npm audit` reported zero known findings. That is a dated advisory check, not proof of safety. A separate audit of the existing DSH+Node installation lock covered 744 packages and reported four affected packages (two high, two moderate): MCP client/server, `fflate` and `tar`. Those are host-owned dependencies and were not silently replaced. Consult the [MCP client advisory](https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-6prh-2h8m-c8cw), [MCP server advisory](https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-jm63-cq47-j5jp), [fflate release](https://github.com/101arrowz/fflate/releases/tag/v0.8.3) and [tar advisory](https://github.com/isaacs/node-tar/security/advisories/GHSA-25mm-r35j-6hgm). Host owners should assess and update the host through its supported process.

## Report privately

Contact the maintainers of the private `askdodo-ai/dsh-askdodo` repository through your established private team channel. Do not post a public issue or include keys, `.env`, raw sessions, prompts, responses, signed links, personal paths or unredacted logs. Provide the plugin/DSH versions, platform, an error category, and a small fictional reproduction. No public security inbox or response-time commitment is currently declared.

请私下联系仓库维护者；不要发送真实 Key、会话或原始日志。先提供版本、平台、故障分类和虚构复现即可。
