# Release notes — v2.0.31-next (experimental security-architecture preview)

This is a **local-test-signed prototype and redacted evidence bundle** for
review. It is not an official DSH release or a production installer.

## Included

- Bilingual README, security policy, threat model, acceptance reports and the
  submitted upstream proposal.
- Modified DSH update/UI source and faithful asar rebuild helper.
- Restricted update guard and fixed-slot launcher C# sources and testing
  binaries.
- Sanitized audit logs, state snapshots, UI screenshots and test-result
  summaries.
- Build, verify, safety-scan and release-packaging scripts.

## Verified in isolation

- Signed local-feed update `2.0.30-next → 2.0.31-next` completed through the
  restricted guard; restarted slot A reported health and committed.
- Silent mode remained selected after restart; returning to ordinary UAC
  persisted correctly.
- An earlier real timeout caused automatic rollback to the stable slot.
- Guard 42/42, launcher 15/15, manager 22/22, delayed-ACK 2/2, signed-feed
  9/9, ACL 7/7.

## Not verified / not included

- No production signing keys or test private keys. Signatures in the evidence
  are by a local test certificate only.
- The test host had UAC disabled before testing; clean UAC-enabled manual
  validation of real prompts and unrelated-program protection is still needed.
- The original live DSH installation was not changed.
- Large local update artifact, isolated runtime folders, raw machine paths,
  account identifiers and private test keys are not redistributed.

## Public review links

- Repository: <https://github.com/cong-0033/dsh-next-uac>
- This prerelease: <https://github.com/cong-0033/dsh-next-uac/releases/tag/v2.0.31-next>
- Upstream architecture issue (open, awaiting maintainer review):
  <https://github.com/anywhere-labs/dsh-desktop/issues/1974>
- Verification workflow: <https://github.com/cong-0033/dsh-next-uac/actions>

The `public-verification` workflow passed on the Windows runner for this
prototype. Publication does not imply upstream acceptance, review of the threat
model by DSH maintainers, or production readiness.

Verify downloads with the adjacent `.sha256` file. Report security issues
privately as described in SECURITY.md.
