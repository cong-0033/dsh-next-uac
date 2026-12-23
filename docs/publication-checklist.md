# Publication checklist

This file is maintained for the release operator. Do not insert tokens or
credentials into it or into commit messages.

## Automated / already prepared

- [x] Original internal delivery SHA256 verified and extracted.
- [x] Sensitive local paths and SID redacted from public evidence; raw `repro`
  scripts with local paths moved out of the public tree.
- [x] README (bilingual), LICENSE, NOTICE, SECURITY, CHANGELOG, acceptance
  reports, threat model, upstream proposal, scripts and CI workflow prepared.
- [x] Local repository commit and annotated release tag prepared with portable
  Git in the private workshop; the public tree is on `main`.
- [x] Public release archive generated with a new sanitized SHA256 — created
  from the verified working tree by `scripts/package-release.ps1`.
- [x] Credential prerequisites checked without printing secrets: portable
  GitHub CLI `2.108.0` and Git `2.56.1.windows.2` were installed in the private
  `_publish_tools` workshop from official releases verified by SHA256.
  `gh auth status` reported **not logged into any GitHub host**; there is no
  existing `gh` configuration and no `GH_TOKEN`/`GITHUB_TOKEN` environment
  variable. No token is stored in the repository. Remote publication is paused
  for the account owner to authenticate.

## Requires GitHub authentication (interactive browser or user-provided token)

`gh auth login` will display a one-time code and open a browser. Only the
account owner should sign in, approve the device, or supply a PAT through the
official CLI prompt. Never paste tokens into this chat, a file, or a git
remote URL.

After authentication:

```powershell
gh auth status
gh auth setup-git
gh repo create dsh-next-uac --public --source=. --remote=origin --push
git push origin v2.0.31-next
gh release create v2.0.31-next dist/DSH-Next-UAC-2.0.31-next-public.zip dist/DSH-Next-UAC-2.0.31-next-public.zip.sha256 STATUS.md --repo <owner>/dsh-next-uac --title "DSH NEXT UAC update toggle — experimental security prototype" --notes-file docs/release-notes.md
gh repo edit <owner>/dsh-next-uac --add-topic dsh-plugin --add-topic dsh --add-topic uac --add-topic windows
```

## Upstream

- [x] Confirm the upstream repository and its public issue channels on
  2026-12-24 (Asia/Shanghai): package metadata's
  `anywhere-labs/deepseek-harness-desktop` redirects to the community-maintained
  [`anywhere-labs/dsh-desktop`](https://github.com/anywhere-labs/dsh-desktop),
  default branch `master`; public Issues use `bug_report.yml` and
  `feature_request.yml`; no repository `SECURITY.md` was found at the checked
  root or `.github`. The project describes itself as not a DeepSeek official
  product. Prepare this as a public architecture/feature proposal with no
  exploit details or credentials; if maintainers provide a private channel,
  use it for any sensitive follow-up.
- [ ] Post the prepared architecture issue/proposal with the repository and
  Release links; request review and official production signing — not signing
  of the local test bundle.
- [ ] Check CI result after pushing.
- [ ] If maintainers prefer a PR, attach the patch and update links; upstream
  acceptance is outside this repository operator's control.

Do not report a repository URL, Release URL, issue number or green CI status
until the corresponding remote action has actually succeeded.
