# Publication checklist

This file records the public release. Do not insert tokens, passwords, emails
or other credentials into it or into commit messages.

## Prepared and verified locally

- [x] Original internal delivery SHA256 verified and extracted.
- [x] Sensitive local paths and SIDs redacted from public evidence; raw
  reproduction inputs with local paths are not in the public tree.
- [x] README (bilingual), LICENSE, NOTICE, SECURITY, CHANGELOG, acceptance
  reports, threat model, upstream proposal, scripts and CI workflow prepared.
- [x] Portable Git and GitHub CLI installed in the private workshop outside the
  repository, from official releases checked by SHA256.
- [x] Public evidence/log files normalized to LF and the public archive rebuilt
  from the verified working tree by `scripts/package-release.ps1`.
- [x] Public-safety scan reports no findings. The private workshop, user
  profile, browser state and any operator credentials are not part of the
  release.
- [x] The original live DSH installation remains unchanged. UAC settings on
  the original host were not changed by the product implementation.
- [x] Native guard and launcher build from C# source in the public CI; the
  rebuilt files are checked for valid PE headers. CI does not have the private
  test signing keys and does not run the privileged end-to-end update test.

## Published on GitHub

- [x] The account owner authenticated the official GitHub CLI through the
  browser device flow and approved the CLI application. The token was kept in
  a private configuration directory outside this repository and was never
  written to the repository, archive, release notes or commit messages.
- [x] Public repository created: <https://github.com/cong-0033/dsh-next-uac>
  (`cong-0033`, visibility PUBLIC, default branch `main`).
- [x] Main, annotated tag `v2.0.31-next` and the public tree were pushed.
- [x] Experimental prerelease published:
  <https://github.com/cong-0033/dsh-next-uac/releases/tag/v2.0.31-next>.
  It is marked prerelease, not latest production release.
- [x] Release assets: public ZIP, adjacent `.zip.sha256` sidecar and
  `STATUS.md`. The ZIP hash is the one printed by
  `scripts/package-release.ps1` and recorded in the release sidecar; do not
  mistake the earlier private delivery for a public asset.
- [x] Upstream architecture proposal submitted to the community-maintained
  DSH Desktop project:
  <https://github.com/anywhere-labs/dsh-desktop/issues/1974>. It is open and
  awaiting maintainer triage. No acceptance, endorsement or production signing
  is claimed.

## Verification and troubleshooting record

- [x] The `public-verification` Windows workflow checks integrity, JSON/PNG/PE
  and audit evidence, public safety, JavaScript syntax, native C# rebuilds and
  the rebuilt PE files. Live results: <https://github.com/cong-0033/dsh-next-uac/actions>.
- The first remote runs exposed a GitHub-hosted Windows checkout issue: CRLF
  conversion changed bytes covered by `SHA256SUMS.txt`. `.gitattributes` now
  fixes text files to LF, the remaining BOM is preserved and the integrity
  manifest and release archive were regenerated. Subsequent `main` runs are
  green; earlier failed runs are retained in Actions history for audit.
- [x] The final public documentation and checksum manifest describe the actual
  published repository, prerelease and open upstream issue rather than local
  placeholders.

## Upstream follow-up (outside the contributor's control)

- [x] Confirm upstream issue channels before posting: package metadata's
  `anywhere-labs/deepseek-harness-desktop` redirects to the community project
  `anywhere-labs/dsh-desktop`; its Issues use bug report and feature request
  forms; no repository SECURITY.md was found at the checked locations. The
  proposal contains no exploit details or credentials and says the project is
  not an official DeepSeek product.
- [ ] Maintainer review, acceptance, possible conversion to a PR and official
  production signing remain pending. If maintainers ask for a PR or changes,
  attach the patch and update the issue without inventing approval.
- [ ] Clean-UAC-host manual validation of the first registration prompt,
  ordinary self-update prompt and unrelated-program protection remains required
  before any production claim.

## Operator hygiene

- Use `gh auth status`, repository visibility, Release assets and issue state to
  confirm actual remote results; never infer a successful publication from a
  local command alone.
- Temporary network-relay and system-proxy settings used in the contributor's
  workshop are not part of this repository or release and are restored after
  publication. Never paste tokens into a chat, tracked file or git remote URL.
