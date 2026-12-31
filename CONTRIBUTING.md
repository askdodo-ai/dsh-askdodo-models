# Contributing

AskDodo Models adds chat models to DeepSeek Harness's native picker. Contributions should preserve the existing composer, session model choices, credential service and tool permissions. The current target is DSH `0.4.0-rc.2`.

The active package and repository are `dsh-askdodo-models`. The former `dsh-askdodo` is a private archive. Keep active links and generated module IDs aligned with `package.json`; the build derives package identity from that manifest. Follow the README replacement steps instead of co-installing the old and new packages.

## Propose a change

For a bug, include the plugin and DSH versions, platform, expected behavior and a small fictional reproduction. Keep API keys, account data, prompts, responses, signed URLs, personal paths and raw session logs out of issues and pull requests. Use [SECURITY.md](SECURITY.md) for vulnerabilities.

Use a focused branch or worktree. Keep one change reviewable, explain its effect on users, and link the relevant compatibility evidence. Do not change model IDs, content levels, credential references or native defaults without explaining the migration and validation plan.

## Build and verify

Use Node.js `^24.22.3 || >=26.13.1`:

```sh
npm run build
npm run check
npm pack --dry-run --ignore-scripts
```

The build uses Node built-ins. A dependency install is not required for these commands. Host integration development may separately use `npm install --ignore-scripts` to resolve the exact SDK development peer. Do not modify an installed DSH SDK or a user's normal configuration to make a change work.

`build` regenerates `cordis.patch.yml` and `lib/client.js`; commit generated changes together with their sources. `check` checks that relationship. These checks do not establish model availability or end-to-end behavior. Report exactly which existing checks and manual steps ran, with any remaining limitations. New paid requests require the credential owner's explicit approval and an agreed limit.

## Catalog and documentation

`npm run catalog:refresh` reads only the anonymous public catalog. Review its diff before building. It cannot qualify a new model or prove a key works. Keep the reviewed allowlist, canonical names and capability ceilings deliberate. Preserve explicit user overrides and never silently substitute a model when one disappears.

Update both READMEs for user-facing changes. Keep screenshots redacted and label their actual version. Keep historical evidence in [docs/compatibility.md](docs/compatibility.md) attached to the version that was tested. Do not describe a staged package as published or a draft listing as accepted.

## Releases and license

Changes are contributed under the [MIT License](LICENSE). The `0.3.0` changelog is dated 2026-12-31. Record new work separately until a maintainer assigns its release. The manifest explicitly targets the official public registry, but publication is a maintainer action, not a contribution hook. A maintainer must authorize any tag, Release, npm publication or marketplace submission. Follow the [release checklist](docs/packaging.md#发布前清单). Do not add automatic publishing or publish lifecycle scripts.
