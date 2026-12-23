# Notices and provenance

This repository is an independent, experimental patch proposal. It is not
published by, endorsed by, code-signed by, or operated by the DSH NEXT /
DeepSeek maintainers or the community DSH Desktop project.

The package metadata names `anywhere-labs/deepseek-harness-desktop` as its
upstream repository; GitHub redirects that name to the current community
project [anywhere-labs/dsh-desktop](https://github.com/anywhere-labs/dsh-desktop).
That project is not a DeepSeek official product. This repository is an
independent proposal directed to its maintainers.

- `source/lib/main.js` and `source/lib/client.js` are modified copies of files
  extracted from a DSH NEXT 2.0.29-next desktop installation for compatibility
  research. Their upstream license metadata is retained in
  `source/package.json` and in the included source where present. The
  modifications are limited to the update-UAC preference, IPC, trusted update
  presentation, health handoff and launcher integration described in
  [docs/upstream-proposal.md](docs/upstream-proposal.md).
- `source/desktop-runtime.json` is upstream runtime metadata used to describe
  the test target; no upstream dependency tree is vendored here.
- `guard/` and `launcher/` are original patch components. All binaries in this
  repository were built for isolated testing. They are not Authenticode-signed
  production releases. The release-source signatures in `evidence/` were
  produced with a throwaway local test certificate whose private key and
  password file are deliberately excluded.
- `evidence/` is a sanitized derivative of the original local evidence:
  machine-specific user paths and local account identifiers were replaced with
  placeholders. No screenshot was edited. Raw private workshop artifacts are
  not part of this repository.

If you are an upstream rights holder and believe an included patch or excerpt
needs adjustment, please open an issue or private security advisory so it can
be resolved before distribution.
