# AskDodo Models for DeepSeek Harness

English | [中文](README.zh.md)

Use GLM, Kimi and other **Abliterated (破甲)** models in DeepSeek Harness to **fix code, run commands and write copy**. AskDodo Models adds **7 models, including 5 Abliterated models**, to the native picker. Keep DSH’s input box, project and tool permissions. **No AskDodo CLI is needed.**

**0.3.0 · MIT · DSH 0.4.0-rc.2 · metered AskDodo Credits.** Use the fixed [v0.3.0 Release tarball](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz) for local installation. The registry alternative below applies only once that exact npm version is available. A release does not imply marketplace acceptance.

The package and active repository are **`dsh-askdodo-models`**. If you use the former `dsh-askdodo`, [replace it first](#replace-the-earlier-package). Do not install both packages together.

[Quick start](#quick-start) · [Get the package](#get-the-local-package) · [Models](#included-models) · [Examples](#coding-and-writing-examples) · [Recovery](#errors-and-removal) · [Compatibility](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/compatibility.md)

## Quick start

1. **Download [dsh-askdodo-models-0.3.0.tgz](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz)** and compare its SHA-256 with the Release page. If the attachment is not available yet, [build from source](#get-the-local-package).
2. **Skip the official key form on first launch.** If **Get started → Add API Key** opens the DeepSeek form, choose **Set up later** in Desktop, or **Configure later** in versions using that wording. Never enter an AskDodo key there.
3. **Install in Desktop.** Open **Plugins → Add plugin** and enter an absolute path such as `/Users/you/Downloads/dsh-askdodo-models-0.3.0.tgz`. Replace this example with the file’s actual path on the DSH host. Review the source and version, then choose **Install → Enable now** and check **Running**. Restart only if the host asks.
4. **Add a dedicated AskDodo key.** Create one in [API Keys](https://askdodo.com/askdodo-api/keys/). Open the lower-left **Account menu → Settings → Models → AskDodo → Edit**, enter it in **API key**, then select **Apply**. The endpoint, protocol and model IDs are already configured.
5. **Choose and send.** Use a new conversation with no sensitive information. Switching models in an existing conversation can send its history to the new provider. Open the model menu beside the composer and search **Abliterated**, **Full** or **Limited**. DSH’s native **`/model`** also opens model selection. Select a model, then try:

> Reply only “Connected”, without calling tools.

![DSH native model picker showing five AskDodo Abliterated candidates](docs/images/desktop-models.jpg)

*Native macOS Desktop picker, captured with AskDodo Models 0.2.1. Counts reflect that catalog snapshot.*

A valid answer to your first real task confirms inference. **`/askdodo status` only checks the local catalog and diagnostics**. A saved key or visible list is not an authentication test. Before a key is configured, the picker may show **No models available**.

## Get the local package

**Release file:** [download v0.3.0](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz) and verify its checksum against the Release page. Use that local file in Desktop. If the release attachment is not available, the source-build path below remains an alternative.

**npm alternative, after publication:** once [version 0.3.0 is available on the official registry](https://www.npmjs.com/package/dsh-askdodo-models/v/0.3.0), enter the exact specification `dsh-askdodo-models@0.3.0` in **Plugins → Add plugin**. Do not infer registry availability from this README or use an unpinned package name. A host's pnpm policy may delay newly published versions for a minimum release age. The exact version does not bypass that rule. Wait as directed or use the checksum-verified Release tarball; do not disable the host's safety checks.

**Already have `dsh-askdodo-models-0.3.0.tgz`?** Use the quick-start steps. For remote Web, the absolute path must exist on the DSH host. This is not a browser file upload. Install into the profile you actually launch. Desktop and Web may use different profiles.

**First source checkout?** The repository can be cloned over HTTPS without GitHub sign-in:

```sh
git clone https://github.com/askdodo-ai/dsh-askdodo-models.git
cd dsh-askdodo-models
```

**Already have the source?** Open its repository root and skip those two commands. With Node.js `^24.22.3 || >=26.13.1`, run the following from that root. The last line prints the complete tarball path on macOS/Linux:

```sh
npm run build
npm run check
npm pack --ignore-scripts
printf '%s/dsh-askdodo-models-0.3.0.tgz\n' "$PWD"
```

Use the printed path in step 3 instead of the Downloads example. Building uses Node built-ins and needs neither a dependency install nor an API key. `npm pack` creates a local file and does not publish it. The optional **DSH CLI** installation path, including Desktop’s bundled command and safe profile initialization, is in [packaging.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/packaging.md). It does not require an AskDodo CLI.

## Replace the earlier package

The old `dsh-askdodo` repository is retained as a private archive. It is not the active install source. Both packages use the same provider, configuration entry ID and credential reference, so they must not be enabled or installed together.

1. Select another provider's model before removing the old package. Record the target profile and retain the old tarball, version and checksum for rollback.
2. In that same profile, uninstall the package whose technical name is `dsh-askdodo`. The display name remains AskDodo Models, so check the package detail rather than the title alone.
3. Install the new `dsh-askdodo-models` tarball, then recheck Running, **Models → AskDodo**, credentials, model choice and existing conversations. Desktop CLI users must use the command bundled with that Desktop, as described in the packaging guide.
4. If rollback is needed, remove `dsh-askdodo-models` before reinstalling the retained old tarball in the same profile. Recheck settings again. Do not combine the two layers or copy keys into project files.

Provider `askdodo-models`, configuration entry ID `askdodo-models-provider`, `ASKDODO_MODELS_API_KEY` and `/askdodo` are unchanged. This continuity is not an unconditional automatic migration promise.

## Coding and writing examples

These are example prompts, not promises that every model completes every task.

**Example: repair a small invoice tool**

> This invoice tool crashes on an empty order. Find the cause, make the smallest fix, run the existing demo, and show the diff and three totals. Use the existing demo only. Do not add dependencies or change unrelated files.

Review the actual tool results, exit code and file diff. In the recorded Desktop run, **DeepSeek V4.1 Flash 1214 Uncensored** repaired the small invoice project. An independent rerun returned `12.75 / 22.00 / 0.00`. The seven-model run covered a read-only tool, not this coding task.

**Example: write and revise a poster**

> Write three different poster lines for a new notebook, up to eight words each. Do not invent prices or discounts. Reply here without accessing files.

Then continue in the same conversation:

> Start with the second original line and write two paragraphs inviting people to the shop. Do not change files.

Write directly in the normal composer. Use DSH’s send/newline controls. There is no second AskDodo chat window. If your host offers a single-line-break preservation option, use it, or ask for paragraphs separated by blank lines. Ask to save a file separately when ready, and review any overwrite before allowing it.

## Included models

The packaged catalog has **6 Full models and 1 Limited model**. Five of the Full models are named Abliterated. Content level and model identity are different labels.

| Model | Exact request ID | Packaged level / image input |
| --- | --- | --- |
| GLM 5.3 Flash Abliterated | `glm-5-3-flash-abliterated-u` | Full / yes |
| Kimi K3.1 Pro Abliterated | `kimi-k3-1-pro-abliterated-u` | Full / yes |
| Abliterated Large V2 | `abliterated-large-v2-u` | Full / no |
| GLM 5.3 Abliterated | `glm-5-3-abliterated-u` | Full / no |
| Hy4 Abliterated | `hy4-abliterated-u` | Full / yes |
| DeepSeek V4.1 Flash 1214 Uncensored | `deepseek-v4-1-flash-1214-u` | Full / yes |
| DeepSeek V4 Pro | `deepseek-v4-pro-u` | Limited / no |

**Abliterated** is a reviewed model identity, not an inference from an ID suffix. **Full**, **Limited** and **Unspecified** are separate content-level labels from explicit catalog metadata. Missing levels stay Unspecified. None guarantees acceptance of every request, zero retention or extra file access. Check image support before attaching an image.

The plugin refreshes anonymous metadata at startup and every 30 minutes, only for these reviewed IDs. Names remain local. Valid levels, image support and capacities can update within reviewed limits. Offline or invalid responses preserve the last accepted or packaged list. Possible removals require conservative repeated confirmation. Confirmed missing models require manual reselection. Drafts and history remain with DSH.

Native model-list, endpoint or protocol edits pause automatic updates for that route. Your overrides are preserved. Refreshes do not write credentials or profile patches. Details are in [SECURITY.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/SECURITY.md).

## Costs, privacy and permissions

Real requests consume AskDodo Credits. A tool loop can make several inference requests, and stopping may still incur charges. Check the [live catalog](https://gateway.askdodo.com/v1/api-models?type=text) and [Usage](https://askdodo.com/askdodo-api/usage/). The plugin does not check balances or add a paid-confirmation layer. DSH’s own retry policy still applies.

Keep DSH’s normal tool approvals. Denied access is not permission to try another route. **Selecting a model also changes the default for new conversations.** Other conversations that have sent requests retain their recorded model. Switching in an existing conversation can send its history, included files and tool results to the new provider on the next request. Titles, translation, subtasks and automatic review follow the host’s separate settings.

Only use a trusted host and browser origin. Keep keys out of chat, project files, screenshots and reports. DSH’s credential backend may save plaintext files such as `.credentials.yaml`. Never commit its configuration directory or share credential files. The provider ID is `askdodo-models`, with native environment fallback `ASKDODO_MODELS_API_KEY`. Replacing or clearing a key uses the same native Models form.

## Errors and removal

| Situation | Next step |
| --- | --- |
| AskDodo or its models are missing | Check the profile, compatible DSH version, enabled/Running state and saved key. Keep other providers available. |
| Key missing, rejected, revoked or expired | **Models → AskDodo → Edit → API key → Apply**. Check account/model access separately from DSH tool permissions. |
| Credits or key limit | Check both [Usage](https://askdodo.com/askdodo-api/usage/) and [API Keys](https://askdodo.com/askdodo-api/keys/). A generic quota code cannot distinguish them. |
| Upstream busy / 503 | Wait, inspect existing output and files, then continue manually. Do not assume a personal rate limit or replay tools. |
| 429 or generic `RATE_LIMIT` | Follow wait guidance. Without a specific status, the cause may be throttling or upstream load. Inspect prior effects before manually continuing. |
| Retired model or unsupported input | Keep the draft. Remove an attachment, shorten input or explicitly choose another model. |
| Interrupted stream or uncertain tool result | Inspect partial output, files, the diff and usage first. Do not blindly repeat writes or tools. |

Optional **`/askdodo`** or **`/askdodo status`** shows local refresh state and this live conversation’s latest failure category. **`/askdodo help`** gives recovery guidance. **`/askdodo refresh`** reads only the public catalog. These commands do not send inference or validate the key. Their native dialog stays open until **Close** or **Escape**.

If text vanished after an interruption, choose **View interrupted text** in that dialog. It reads only verifiable ordinary text already loaded for the same conversation, excluding reasoning and tool data. It does not search older history or save a copy. Closing or switching conversations clears it. The plugin does not parse raw error messages, headers or bodies, switch providers, resend prompts or replay tools.

To remove it, first select another model, then disable or uninstall AskDodo Models in **Plugins**. Clearing the local key, uninstalling and revoking the key at AskDodo are separate actions. Only retire the intended credential. Other features may share it.

## Evidence and further reading

**0.3.0** provides the renamed MIT package, branding and distribution instructions. Its routing and credential behavior remain based on 0.2.2. Publication and installation availability are checked at the actual endpoints; the real-request evidence below remains attached to its tested version.

The 0.2.1 and 0.2.2 records below describe artifacts named `dsh-askdodo`. They are retained historical evidence, not a claim that the renamed package has repeated those runs.

- **0.2.1:** all seven models completed one read-only tool round trip and Chinese output, across 14 direct requests. Real Desktop coding and manually simplified copywriting used DeepSeek V4.1 Flash 1214 Uncensored. A summary interrupted by 503 succeeded after the user chose Continue generating. Temporary acceptance limits, earlier truncations and copy factuality risks remain documented.
- **0.2.2:** corrected local 503/busy guidance using the existing structured failure, passed build/package checks and a fresh-profile installation. This was not a new paid seven-model run or end-to-end 503 replay.

See the [compatibility record](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/compatibility.md), [GUI walkthrough](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/demo.md), [packaging guide](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/packaging.md), [security review](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/security-review.md) and [marketplace draft](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/marketplace.md). A draft is not a listing. Contributions are covered by the [MIT License](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/LICENSE). See [CONTRIBUTING.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/CONTRIBUTING.md) and [CHANGELOG.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/CHANGELOG.md). Private reporting and review limits are in [SECURITY.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/SECURITY.md).

Inside DSH, **Plugins → Installed → AskDodo Models → Overview** reads the documents shipped with the installed package, not the latest repository README. Use **Retry** if loading fails.
