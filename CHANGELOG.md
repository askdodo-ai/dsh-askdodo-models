# Changelog

No version is represented here as a published npm package or marketplace release.

## 0.3.0 — Unreleased

- Rename the active repository and package to `dsh-askdodo-models`. Generate provider-module and browser/overlay package identity from the manifest while retaining the AskDodo Models brand, provider, row, credential reference and command.
- Require removal of the former `dsh-askdodo` package before installing the renamed package. Keep rollback artifacts and recheck the same profile; no unconditional automatic migration is claimed.
- Adopt the MIT License with project contributor attribution.
- Prepare source/local-tarball onboarding, contribution and private security-reporting guidance.
- Register the package icon through DSH's supported manifest field and include its PNG in the local package.
- Prepare repository social-preview artwork and a maintainer release checklist. Uploading that image and publishing artifacts remain separate actions.
- Keep `private: true` to prevent accidental npm publication. No runtime routing, credential, model-selection or permission behavior is changed by this preparation.

## 0.2.2 — 2026-12-31

Historical `dsh-askdodo` artifact, local diagnostic revision:

- Give structured HTTP 503 and `upstream_busy` failures upstream-busy guidance instead of treating them as a personal rate limit.
- Keep HTTP 429 distinct and use neutral guidance for generic `RATE_LIMIT` without a specific status.
- Verify the existing structured failure locally, build and package checks, and installation into a fresh profile. No new paid fault replay was used for that correction.
- Improve bilingual native onboarding and include the model-picker screenshot in the package.

## 0.2.1 — 2026-12-31

Historical `dsh-askdodo` artifact, validation baseline:

- Integrate seven reviewed chat models through the native DSH provider, credential form and model picker, with guarded anonymous catalog refresh.
- Provide optional local diagnostics and explicit viewing of verifiable interrupted ordinary text from the current session.
- Record seven-model read-only tool round trips and Chinese output, plus separate macOS Desktop coding and manually continued writing tasks. Scope and limitations are in [docs/compatibility.md](docs/compatibility.md).
