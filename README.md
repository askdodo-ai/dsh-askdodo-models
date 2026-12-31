# AskDodo Models for DeepSeek Harness

English | [中文](README.zh.md)

Use AskDodo chat models from the existing DSH model picker for coding and copywriting. The plugin adds an independent AskDodo provider with its endpoint, protocol and model list. Use the same composer, conversation, tools and permission controls.

Delivered as a local preview package for **DSH 0.4.0-rc.2**, with no npm publication or DSH directory listing. Installation, saving a sample credential and switching models in the native picker have been checked in Web. Each model's actual performance depends on its service, account access and the task. Desktop and high-risk automation have not been tested.

## Install a local package

In DSH, open **Plugins → Add plugin**, enter the supplied `.tgz` file's **absolute path on the host running DSH**, review its source, version and compatibility, and install. Enable it if needed and follow the host's platform or restart prompts. A remote Web host needs the package on that host; a path on your own computer is not automatically available there. An administrator may restrict installation.

Use a separate profile to try it; Desktop and Web may use different profiles. Install into the profile you actually launch.

The CLI is an alternative. Use Node.js `^24.22.3 || >=26.13.1`, as required by this DSH version, and an installed DSH CLI.

For a new profile named `askdodo-lab`, replace the example absolute path below with the tarball's actual path on the DSH host. The first command initializes a Web profile; use it only when no profile with that name exists. If you have already created it, skip the first command:

```sh
dsh --profile askdodo-lab --from-default-profile web --dump-config > /dev/null
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-0.1.0.tgz
dsh --profile askdodo-lab
```

Enable the package in **Plugins** if needed. Restart only when DSH requests it.

To build a tarball from a trusted checkout of this repository:

```sh
npm run build
npm pack
```

Then use the local installation command above. No registry installation by package name is available for this preview.

## Set up and choose a model

1. On first launch, **Get started → Add API Key** may open the official DeepSeek form. Choose **Configure later**. **Never enter an AskDodo key into that form.**
2. Sign in to [AskDodo API Keys](https://askdodo.com/askdodo-api/keys/) and create a dedicated key, or use your existing key.
3. Open the lower-left **Account menu → Settings → Models → AskDodo → Edit**. Enter the key in **API key**, then select **Apply**. You do not need to enter an endpoint, protocol or model IDs. You can later replace or clear the key through the same native controls.
4. Start an empty conversation for your first try. Open the model picker beside the composer and search **Abliterated**, **Full** or **Limited**, then choose an AskDodo model and send a task. You can also use DSH's native **`/model`** command. An **Abliterated** model can be your primary model for both coding and writing.

Before a key is configured, the picker may show **No models available**. Finish the AskDodo configuration above before choosing a model.

The independent provider ID is `askdodo-models`; it also accepts `ASKDODO_MODELS_API_KEY` as a DSH-native environment fallback.

Keep keys out of prompts, project files and issue reports. DSH stores saved keys through its credential service. Only enter a key into a Web host you trust. A saved credential or a visible model list does not confirm inference; only an actual request returning a valid answer does. Installation and saving do not send a paid trial request or check your balance.

**Selecting a model also sets DSH's default for new conversations.** Existing conversations that have sent requests retain their recorded model. If you change the model in a conversation, its next request may send existing history, included files and tool results to AskDodo. Switch back afterward if you only intended a trial. Titles, translation, subtasks and automatic review follow DSH's own model settings and may use other providers.

## Understand the model list

The preview includes seven selected chat models with catalog-declared tool support. These declarations are not evidence that real tool turns have passed acceptance. The list is shipped with this version; it is not a live availability guarantee. Exact request IDs remain separate from display names.

- **Abliterated** appears only when it is part of the catalog model name. It is not inferred from an ID suffix.
- **Full**, **Limited** and **Unspecified** are separate content-level labels: Full and Limited reflect explicit catalog values; Unspecified means the catalog did not supply a recognized level. Neither a name nor a boolean fills in missing level data.
- Content levels do not guarantee every request will be accepted, zero retention or additional file access. DSH permissions still apply. Check a model's input capabilities before attaching images.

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
| Key is missing, rejected or expired | Replace it in Models. Check account access separately from DSH tool permissions. |
| Credits, key spending limit or rate limit | Review usage and key limits, or wait as directed; resume manually. |
| Model retired or input unsupported | Keep your draft; remove an attachment, shorten the input or choose another model explicitly. |
| Stream interrupted or a tool result is uncertain | Inspect partial output, files and usage before continuing. Do not blindly replay writes. |

The plugin does not switch providers on failure. DSH's own retry policy still applies. If you already configured AskDodo manually, keep that setup; the plugin uses `askdodo-models` as its own provider identity. Do not reuse an occupied identity or copy credentials automatically.

To remove the preview, first select another model, then disable or uninstall AskDodo in **Plugins**. After closing the trial instance, the CLI equivalent is:

```sh
dsh plugin --profile askdodo-lab remove dsh-askdodo
```

Clearing a saved key, uninstalling the package and revoking the key on AskDodo are separate actions. Remove or revoke only the credential you intend to retire; other features may share it. Existing providers and conversation history remain under DSH's control.
