# Security policy

## Project status

This is an **experimental, independently developed security-architecture
prototype** for DSH NEXT self-updates. It is not an official DSH component and
is not production-hardened. The binaries and test update signatures in this
repository must not be treated as a production trust root.

## Reporting a vulnerability

Please **do not** open a public issue containing exploit details, credentials,
private keys, access tokens, personal paths, or a working UAC bypass. After
the repository is published, use GitHub’s **Report a vulnerability / Security
advisory** feature for the repository if private reporting is enabled. If it
is not yet enabled, contact the repository owner privately through their
GitHub profile and ask for a private channel. Do not send secrets in a public
comment.

Include the affected version/commit, a minimal description, reproduction
preconditions (Windows version, UAC state, account type, installation type),
impact, and any suggested mitigation. Allow time for triage before disclosure.
This is a volunteer prototype; no response-time SLA is promised.

## Scope and trust assumptions

In scope:

- bypassing the caller binding, slot pinning, signature/SHA256/ABI checks,
  staging confinement, transaction/replay handling or health/rollback state
  machine of the restricted guard;
- causing the trusted update path to execute or install an unverified payload,
  escape the DSH slot directories, or serve arbitrary external programs;
- manipulating the preference so a failed trusted path unexpectedly performs
  an interactive elevation when silent mode was chosen;
- leaking signing material or audit integrity.

Out of scope as vulnerabilities in *this patch*:

- Windows UAC itself being disabled by the machine owner, malware already
  running as administrator/SYSTEM, compromised upstream signing keys, or a
  compromised DSH desktop installation;
- the known fact that the test certificate is not an upstream production
  signature.

## Required production review before deployment

The upstream maintainers should own the publisher identity, signing service,
update feed, certificate rotation/revocation, update metadata rollback
protection, service hardening and release pipeline. The test service used
`LocalSystem`; least-privilege service-account hardening and independent
review are expected before production use. The first-registration prompt and
ordinary-UAC path still need manual validation on a clean UAC-enabled Windows
machine. See [docs/threat-model.md](docs/threat-model.md) and the unresolved
items in [docs/acceptance-report.en.md](docs/acceptance-report.en.md).

## No secrets in reports or commits

Never include OAuth tokens, PATs, passwords, private keys, PFX files or raw
local credential files in issues, pull requests, logs or commits. The public
evidence in this repository is a redacted derivative; the raw workshop bundle
is not intended for publication.
