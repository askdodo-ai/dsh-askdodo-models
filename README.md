# AskDodo Models for DeepSeek Harness

English | [中文](README.zh.md)

Use AskDodo chat models from the existing DSH model picker for coding and copywriting. The plugin adds an independent AskDodo provider with its endpoint, protocol and model list. Use the same composer, conversation, tools and permission controls.

**0.2.2 is a private revision for DSH 0.4.0-rc.2**, with no npm publication or DSH directory listing. It corrects local guidance for upstream busy errors; see the [validation record](#validation-record) for the checked scope and prior-version evidence.

**No AskDodo CLI is needed.** Install this package, enter the key in DSH, choose a model and use DSH's existing input box.

## Install a local package

In DSH, open **Plugins → Add plugin**, enter the supplied `.tgz` file's **absolute path on the host running DSH**, review its source, version and compatibility, and install. Enable it if needed and follow the host's platform or restart prompts. A remote Web host needs the package on that host; a path on your own computer is not automatically available there. An administrator may restrict installation.

Use a separate profile to try it; Desktop and Web may use different profiles. Install into the profile you actually launch.

The CLI is an alternative. Use Node.js `^24.22.3 || >=26.13.1`, as required by this DSH version, and an installed DSH CLI.

For a new profile named `askdodo-lab`, replace the example absolute path below with the tarball's actual path on the DSH host. The first command initializes a Web profile; use it only when no profile with that name exists. If you have already created it, skip the first command:

```sh
dsh --profile askdodo-lab --from-default-profile web --dump-config > /dev/null
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-0.2.2.tgz
dsh --profile askdodo-lab
```

Enable the package in **Plugins** if needed. Restart only when DSH requests it.

To build a tarball from a trusted checkout of this repository with the required Node.js version:

```sh
npm run build
npm run check
npm pack --ignore-scripts
```

These commands use Node built-ins; a dependency install is not needed to build this package. For host integration development, `npm install --ignore-scripts` resolves the pinned SDK development peer separately. Then use the local installation command above. No registry installation by package name is available for this preview.

## Set up and choose a model

1. On first launch, **Get started → Add API Key** may open the official DeepSeek form. Choose **Configure later**. **Never enter an AskDodo key into that form.**
2. Sign in to [AskDodo API Keys](https://askdodo.com/askdodo-api/keys/) and create a dedicated key, or use your existing key.
3. Open the lower-left **Account menu → Settings → Models → AskDodo → Edit**. Enter the key in **API key**, then select **Apply**. You do not need to enter an endpoint, protocol or model IDs. You can later replace or clear the key through the same native controls.
4. Start an empty conversation for your first try. Open the model picker beside the composer and search **Abliterated**, **Full** or **Limited**, then choose an AskDodo model and send a task. You can also use DSH's native **`/model`** command. An **Abliterated** model can be your primary model for both coding and writing.

Before a key is configured, the picker may show **No models available**. Finish the AskDodo configuration above before choosing a model.

Write coding tasks and copy directly in the normal composer; no AskDodo-specific prompt syntax or second chat window is needed. Use the host's own send/newline controls. If completed multi-line copy is visually joined, use DSH's native “preserve single line breaks” option when the installed host exposes it, or ask for blank-line-separated paragraphs. The plugin does not rewrite input or Markdown.

The independent provider ID is `askdodo-models`; it also accepts `ASKDODO_MODELS_API_KEY` as a DSH-native environment fallback.

Keep keys out of prompts, project files and issue reports. DSH stores saved keys through its credential service; depending on the host's backend, this may be a plaintext file such as `.credentials.yaml`. Do not add the DSH configuration directory to version control, share credential files or display real keys. Use a trusted host and browser origin. A saved credential or a visible model list does not confirm inference; only an actual request returning a valid answer does. Installation and saving do not send a paid trial request or check your balance.

**Selecting a model also sets DSH's default for new conversations.** Existing conversations that have sent requests retain their recorded model. If you change the model in a conversation, its next request may send existing history, included files and tool results to AskDodo. Switch back afterward if you only intended a trial. Titles, translation, subtasks and automatic review follow DSH's own model settings and may use other providers.

## Understand the model list

The preview is restricted to seven selected chat IDs with catalog-declared tool support. These declarations do not establish successful tool turns or guarantee availability. Exact request IDs remain separate from display names.

| Model | Exact request ID | Packaged level / image input |
| --- | --- | --- |
| GLM 5.3 Flash Abliterated | `glm-5-3-flash-abliterated-u` | Full / yes |
| Kimi K3.1 Pro Abliterated | `kimi-k3-1-pro-abliterated-u` | Full / yes |
| Abliterated Large V2 | `abliterated-large-v2-u` | Full / no |
| GLM 5.3 Abliterated | `glm-5-3-abliterated-u` | Full / no |
| Hy4 Abliterated | `hy4-abliterated-u` | Full / yes |
| DeepSeek V4.1 Flash 1214 Uncensored | `deepseek-v4-1-flash-1214-u` | Full / yes |
| DeepSeek V4 Pro | `deepseek-v4-pro-u` | Limited / no |

- **Abliterated** appears only when it is part of the catalog model name. It is not inferred from an ID suffix.
- **Full**, **Limited** and **Unspecified** are separate content-level labels: Full and Limited reflect explicit catalog values; Unspecified means the catalog did not supply a recognized level. Neither a name nor a boolean fills in missing level data.
- Content levels do not guarantee every request will be accepted, zero retention or additional file access. DSH permissions still apply. Check a model's input capabilities before attaching images.

## Automatic catalog updates

The plugin refreshes public metadata at startup and every 30 minutes, without a key, account lookup or paid request. Only the seven reviewed IDs can enter the list. Display names stay fixed to their reviewed local identities; remote names and arbitrary fields are not trusted as UI. Valid Full/Limited levels, image support and capacities can update within reviewed capacity ceilings. Larger capacity changes or a new thinking contract require maintainer review; no newly discovered ID is added automatically.

Offline, malformed, empty or unsafe partial responses preserve the last accepted list in memory. A restarted host begins with the packaged list. Possible removals keep current choices until a second consistent changed-revision catalog confirms the same missing IDs at least five minutes later. Removal checks also require a plausibly complete catalog (at least 80% of the packaged catalog's total count); this conservative rule can defer removal when the service changes its catalog substantially. An empty replacement is rejected. Once absence is confirmed, that ID is no longer offered by this runtime. Drafts and historical names remain with DSH; choose another model explicitly. The plugin never substitutes another ID.

The native Models editor continues to show your configured model declarations. A custom model list, protocol or endpoint pauses automatic updates for that route; it is not overwritten. To use automatic metadata again, restore the packaged declarations deliberately. Changing a key does not require changing the list. Refreshes do not write profile patches, credentials or project files.

Optional local commands help when needed:

- **`/askdodo`** or **`/askdodo status`** shows refresh state, the last accepted timestamp and recovery guidance for this live session's latest AskDodo failure category.
- **`/askdodo refresh`** requests the same anonymous public catalog once. It does not test the key or send inference; cancellation aborts the fetch.
- **`/askdodo help`** shows the recovery reference. Never paste a key into these commands.

In Web and Desktop, these command results open a native status dialog, including from an empty New Session. The result stays visible until you close it; use **Close** or **Escape**. `/askdodo help` shows the longer recovery reference in the same scrollable dialog. This does not start a model conversation. Other command interfaces use DSH's own result display.

If interrupted text disappears from the normal chat, open `/askdodo` in the same conversation and choose **View interrupted text**. This explicitly reads the latest verifiable failed AskDodo attempt already in that conversation's loaded native event window. It shows only ordinary text, with its turn, step and time; reasoning and tool data are excluded. The view is incomplete, limited to 65,536 characters and cleared on close or conversation change. It does not submit to a model, write a copy or add content to the command result log. If the attempt or its provider header is outside the loaded contiguous window, it reports that no text could be verified; it does not open older history or another conversation.

Commands are optional and need no extra setup. Automatic diagnostics retain only a finite error category and time in memory per live Agent; this plugin does not capture response streams or keys. Explicitly viewed interrupted text stays only in the open dialog. DSH's existing session log and normal command outcome events remain under the host's control. If another plugin owns the command name, use this guide; the optional diagnostic command is not required for models to work.

Upgrading from 0.1.0 or 0.2.0 preserves provider `askdodo-models`, row `askdodo-models-provider` and credential reference `ASKDODO_MODELS_API_KEY`. Install the new local package in the same profile. Existing explicit model/endpoint/protocol overrides remain in force. Model refresh notifications reload the host's native picker; they do not clear your overrides or choose a replacement.

Current availability and prices are available in the [AskDodo text-model catalog](https://gateway.askdodo.com/v1/api-models?type=text). This preview does not display prices or balances. Usage is metered in AskDodo Credits; input, output and any cache charges follow the selected model's current terms. A tool loop can make several inference requests. Stopping a response may still incur charges. Review [Usage](https://askdodo.com/askdodo-api/usage/) when needed. The plugin adds no paid confirmation layer; sending a task uses DSH's normal request and permission flow.

## Try a practical task

Choose a tool-capable Abliterated model and keep your normal DSH project and permissions:

> Read the export logic and existing checks. Explain why an empty list fails. Wait for my approval before editing. Then run the relevant existing checks and show the diff.

For text alone, start with:

> Write three distinct Chinese poster headlines for a late-night coffee shop. Use at most 12 Chinese characters per headline. Return only the headlines. Do not access files.

Then continue in the same conversation:

> Keep the tone of option two and write two launch paragraphs here. Do not change any files.

Ask to save only when ready, for example: “Save a separate campaign-v2.md; ask before overwriting an existing file.” Read the resulting diff and the actual check results. Denied tool access does not grant permission to retry another way.

## Read these instructions inside DSH

Open **Plugins → Installed → AskDodo → Overview** to read the instructions included in the installed package, in the current interface language where available. It reads local package documents, not the repository's latest README. If loading fails, use **Retry** or read the README shipped with the tarball.

## Recover or remove

| Symptom | Next step |
| --- | --- |
| AskDodo is missing | Check that the package is enabled in the profile you launched and that the DSH version matches. Keep other providers available. |
| Key is missing, rejected, revoked or expired | Account menu → Settings → Models → AskDodo → Edit → API key → Apply. Check account/model access separately from DSH tool permissions. |
| Credits or key spending limit | Review both [Usage](https://askdodo.com/askdodo-api/usage/) and [API Keys](https://askdodo.com/askdodo-api/keys/). A generic quota code cannot establish which limit was reached. Adjust the relevant limit or balance, then resume manually. |
| Upstream busy or unavailable (structured 503 / `upstream_busy`) | Wait, inspect existing output and files, then continue manually only. Do not replay tools or assume a personal rate limit. |
| Request throttled (structured 429) | Follow the host's wait guidance; inspect existing output and files before continuing manually. Do not replay tools. |
| Generic `RATE_LIMIT`, without a specific status/code | The host may mean throttling or temporary upstream load. The plugin keeps this distinction open; wait and inspect prior effects before continuing manually. |
| Model retired or input unsupported | Keep your draft; remove an attachment, shorten the input or choose another model explicitly. |
| Stream stopped, timed out or interrupted; tool result uncertain | Inspect partial output, files, the diff and usage before continuing. Do not blindly replay writes or tools; the request may already have incurred a charge. |

After a native error, run `/askdodo` in the same live conversation for local category-based guidance. If structured details do not distinguish account Credits from key limits, it shows both checks. It does not inspect error text, query the balance, dismiss the native error, resend a prompt, replay tools or switch providers. DSH's own retry policy still applies. If you already configured AskDodo manually, keep that setup; the plugin uses `askdodo-models` as its own provider identity. Do not reuse an occupied identity or copy credentials automatically.

To remove the preview, first select another model, then disable or uninstall AskDodo in **Plugins**. After closing the trial instance, the CLI equivalent is:

```sh
dsh plugin --profile askdodo-lab remove dsh-askdodo
```

Clearing a saved key, uninstalling the package and revoking the key on AskDodo are separate actions. Remove or revoke only the credential you intend to retire; other features may share it. Existing providers and conversation history remain under DSH's control.

## Validation record

The 0.2.2 revision was verified locally on 2026-12-31 by reviewing the official DSH structured-error path, examining only the existing failure's `code=RATE_LIMIT` and `status=503`, and checking the production classifier's result. Build, generated-content, syntax and local packaging checks were run. No new inference request or end-to-end 503 replay was sent for this revision. The plugin never parses, stores or displays the original error message, headers or body.

The 0.2.1 direct compatibility run covered **all seven models in 14 streaming requests**: each requested `read_note`, received the actual file result, then returned Chinese copy and its matching verification code. This establishes the sampled protocol/tool round trips; it does not validate promotional promises or every model's project-editing behavior.

An isolated macOS Desktop running DSH 0.4.0-rc.2 also completed real tasks with **DeepSeek V4.1 Flash 1214 Uncensored**. The key used the official host-environment fallback; no real key was entered in the UI. The model independently read the small invoice project, repaired the subtotal's zero initial value and ran its existing demo; an independent rerun confirmed success and the single-line source change. Copywriting and a manually simplified continuation also completed. After an upstream 503 interrupted the coding summary, the user manually continued and received the summary. This used temporary acceptance-only request/output limits; it does not imply that 0.2.2 has undergone the same real-request run. Scope, truncation history and code-related copy risks are recorded in the [compatibility and Desktop record](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/compatibility.md).

## Repository material

The private repository contains a [compatibility and Desktop record](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/compatibility.md), [demo walkthrough](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/demo.md), [security review](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/security-review.md), [local packaging notes](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/packaging.md) and [marketplace submission draft](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/marketplace.md). These repository documents may require access and are not prerequisites for using the installed package. No draft is a publication or listing. Read [SECURITY.md](SECURITY.md) for credential boundaries, dependency-review limits and private reporting.
