# Sensitive publication review — Phase 2

**Decision: publication blocked pending owner review and a successful Gitleaks scan.**

Reviewed on 2026-12-20 against local branch `phase-2-restructure` (before this report commit). No source finding was redacted, replaced, or removed. No push or deployment was performed. Values are intentionally omitted; counts refer to distinct pattern matches per file, not verified secrets.

## Scope and tooling

- 17 published Markdown sources plus tracked project documents, configuration, scripts, styles and static favicon (39 text files total). The lockfile was included.
- Generated HTML and redirects were verified by the export checker; the source review covers article text and configuration, not independently every generated JS/search-index byte.
- All 244 original assets are copied into the public export, including assets not linked by current pages. OCR was run on 238 PNGs; all commands succeeded (two yielded no recognized text). PNG text metadata was also checked.
- Six PDF attachments: text and metadata extracted successfully. The nearly textless ten-page PDF was additionally rasterized and OCR reviewed (10/10 pages processed). Other PDFs were text/metadata reviewed, not exhaustive raster OCR.
- The text/OCR screening uses email, IPv4, internal hostnames, common public domain suffixes, credential-like assignments, known owner identifiers and Philippine mobile-number patterns. It is a triage tool, not a guarantee of absence. It does not reliably recognize all names, IPv6, obfuscated secrets, faces, handwritten text, embedded objects, QR codes, or every possible domain suffix.
- Gitleaks was attempted with `gitleaks git --redact .`: **exit 127, executable not found**. Package lookup and `apt-get download gitleaks` failed: no candidate package. Network access is restricted. No equivalent scan is claimed; full repository/history secret scanning remains outstanding.

## Findings and decisions

| Priority | Finding | Owner review required |
|---|---|---|
| High | Credential-like literals occur in OS and lab documentation, screenshots and PDF reports. | Determine whether each is a lab-only example or real/reused secret. If real, revoke/rotate and approve remediation, including history review. |
| High | Screenshots and downloadable reports contain address, hostname, email and credential-like patterns. All assets are served publicly even when their original page is archived. | Confirm authorization and approve redaction or withholding if required. |
| Medium | Private/internal network address and hostname patterns appear across infrastructure and lab pages. | Confirm they are fictitious or lab-only and not identifying a live environment. |
| Medium | Two source pages contain email-shaped values, including an internal lab-style mailbox. | Confirm ownership and publication permission. |
| Medium | Owner identity and repository identity occur in public About/configuration and attachment metadata. | Confirm intended attribution; review other personal information visually. |
| Informational | All globally routable IPv4 matches in the Markdown sources were recognized as common public DNS resolver addresses. External provider/software links and repository/site URLs are expected. | Verify unclassified image/PDF addresses; no external probing was performed. |
| Informational | CI contains an OIDC id-token permission declaration; the credential-like regex flags this but it is not a literal credential. Registry links and example domains in tooling are also expected. | No change proposed. |

## Text findings (redacted inventory)

| File | Candidate categories and counts |
|---|---|
| `.github/workflows/pages.yml` | credential-like: 1 |
| `README.md` | domain-shaped: 2, known owner identifier: 1 |
| `SUMMARY.md` | known owner identifier: 1 |
| `astro.config.mjs` | domain-shaped: 2, known owner identifier: 2 |
| `package-lock.json` | domain-shaped: 7, known owner identifier: 1 |
| `package.json` | known owner identifier: 1 |
| `public/favicon.svg` | domain-shaped: 1 |
| `scripts/verify-export.mjs` | domain-shaped: 1, internal hostname: 1, known owner identifier: 1 |
| `scripts/verify-urls.mjs` | internal hostname: 1 |
| `src/content/docs/about.md` | domain-shaped: 1, known owner identifier: 1 |
| `src/content/docs/infrastructure/dns/authoritative-dns.md` | internal hostname: 3, non-global IPv4: 2 |
| `src/content/docs/infrastructure/dns/index.md` | internal hostname: 2 |
| `src/content/docs/infrastructure/dns/recursive-dns.md` | internal hostname: 2, global IPv4-shaped: 3, non-global IPv4: 3 |
| `src/content/docs/infrastructure/mail/postfix.md` | internal hostname: 3, non-global IPv4: 2 |
| `src/content/docs/infrastructure/operating-systems/alpine-linux.md` | credential-like: 2, global IPv4-shaped: 1, non-global IPv4: 1 |
| `src/content/docs/infrastructure/operating-systems/centos.md` | internal hostname: 1, non-global IPv4: 3 |
| `src/content/docs/infrastructure/virtualization/hyper-v.md` | non-global IPv4: 4 |
| `src/content/docs/infrastructure/virtualization/virtualbox.md` | domain-shaped: 2 |
| `src/content/docs/security-labs/metasploitable3/index.md` | non-global IPv4: 1 |
| `src/content/docs/security-labs/metasploitable3/intelligence-gathering.md` | domain-shaped: 2, non-global IPv4: 3 |
| `src/content/docs/security-labs/metasploitable3/proftpd-manual-shell-access-and-root-via-password-re-use.md` | domain-shaped: 3, email-shaped: 1, non-global IPv4: 2 |
| `src/content/docs/security-labs/metasploitable3/unreal-ircd-shell-access-via-metasploit-and-root-via-docker.md` | credential-like: 1, domain-shaped: 1, non-global IPv4: 3 |
| `src/content/docs/security-labs/security-awareness-project.md` | domain-shaped: 5, email-shaped: 1, internal hostname: 1, non-global IPv4: 2 |

## Asset findings (redacted inventory)

| Scan surface | Files with matches |
|---|---:|
| PNG OCR | 110 |
| PDF extracted text | 5 |
| PNG/PDF metadata | 5 |

OCR global IPv4-shaped matches are unclassified and may include OCR errors or version numbers. Text patterns are not proof of real-world ownership, routability, or secret validity. No values were copied into this report.

| Asset | OCR or text candidates | Metadata candidates |
|---|---|---|
| `.gitbook/assets/My Basic Network Scan_d10nsy.pdf` | domain-shaped: 27, email-shaped: 18, non-global IPv4: 3 | — |
| `.gitbook/assets/NMAP vulnscan.pdf` | — | known owner identifier: 1 |
| `.gitbook/assets/Penetration Testing Report - Metasploitable3.pdf` | global IPv4-shaped: 1, non-global IPv4: 1, known owner identifier: 2 | known owner identifier: 1 |
| `.gitbook/assets/Test.png` | internal hostname: 1, non-global IPv4: 7 | domain-shaped: 1, internal hostname: 1 |
| `.gitbook/assets/Test200.png` | domain-shaped: 1, email-shaped: 4, internal hostname: 1 | — |
| `.gitbook/assets/Untitled Diagram.drawio (1).png` | internal hostname: 1, non-global IPv4: 8 | domain-shaped: 1, internal hostname: 1 |
| `.gitbook/assets/ZAP by Checkmarx Scanning Report (1).pdf` | credential-like: 1, domain-shaped: 27 | — |
| `.gitbook/assets/ZAP by Checkmarx Scanning Report (2).pdf` | credential-like: 1, domain-shaped: 27 | — |
| `.gitbook/assets/ZAP by Checkmarx Scanning Report.pdf` | credential-like: 1, domain-shaped: 27 | — |
| `.gitbook/assets/drawio.drawio (2).png` | non-global IPv4: 6 | domain-shaped: 1, internal hostname: 1 |
| `.gitbook/assets/image (1).png` | non-global IPv4: 2 | — |
| `.gitbook/assets/image (100).png` | email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (101).png` | email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (102).png` | email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (103).png` | email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (107).png` | email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (11).png` | internal hostname: 1 | — |
| `.gitbook/assets/image (112).png` | email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (113).png` | email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (114).png` | global IPv4-shaped: 1 | — |
| `.gitbook/assets/image (115).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (117).png` | domain-shaped: 1, email-shaped: 1 | — |
| `.gitbook/assets/image (118).png` | domain-shaped: 1, email-shaped: 2, internal hostname: 1 | — |
| `.gitbook/assets/image (119).png` | domain-shaped: 1, email-shaped: 1 | — |
| `.gitbook/assets/image (120).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (129).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (130).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (131).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (132).png` | internal hostname: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (133).png` | global IPv4-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (134).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (135).png` | global IPv4-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (136).png` | global IPv4-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (137).png` | internal hostname: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (138).png` | internal hostname: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (139).png` | internal hostname: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (140).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (141).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (142).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (143).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (144).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (145).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (146).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (147).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (148).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (149).png` | global IPv4-shaped: 1 | — |
| `.gitbook/assets/image (152).png` | domain-shaped: 1, global IPv4-shaped: 1 | — |
| `.gitbook/assets/image (153).png` | global IPv4-shaped: 1 | — |
| `.gitbook/assets/image (158).png` | domain-shaped: 1, non-global IPv4: 2 | — |
| `.gitbook/assets/image (159).png` | non-global IPv4: 2 | — |
| `.gitbook/assets/image (16).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (160).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (161).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (165).png` | credential-like: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (167).png` | credential-like: 3, non-global IPv4: 1 | — |
| `.gitbook/assets/image (168).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (169).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (17).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (170).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (171).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (172).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (173).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (174).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (175).png` | global IPv4-shaped: 1, non-global IPv4: 4 | — |
| `.gitbook/assets/image (177).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (178).png` | global IPv4-shaped: 1 | — |
| `.gitbook/assets/image (180).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (181).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (182).png` | credential-like: 1 | — |
| `.gitbook/assets/image (183).png` | credential-like: 1 | — |
| `.gitbook/assets/image (185).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (191).png` | credential-like: 1 | — |
| `.gitbook/assets/image (194).png` | credential-like: 2, domain-shaped: 2, email-shaped: 1, non-global IPv4: 2 | — |
| `.gitbook/assets/image (196).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (2).png` | non-global IPv4: 2 | — |
| `.gitbook/assets/image (20).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (203).png` | global IPv4-shaped: 1 | — |
| `.gitbook/assets/image (204).png` | global IPv4-shaped: 1 | — |
| `.gitbook/assets/image (205).png` | credential-like: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (216).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (217).png` | internal hostname: 1 | — |
| `.gitbook/assets/image (218).png` | credential-like: 1, email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (219).png` | credential-like: 1, email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (220).png` | credential-like: 1, email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (23).png` | internal hostname: 1 | — |
| `.gitbook/assets/image (230).png` | domain-shaped: 1 | — |
| `.gitbook/assets/image (231).png` | domain-shaped: 1 | — |
| `.gitbook/assets/image (24).png` | domain-shaped: 1 | — |
| `.gitbook/assets/image (25).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (26).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (27).png` | non-global IPv4: 2 | — |
| `.gitbook/assets/image (28).png` | non-global IPv4: 2 | — |
| `.gitbook/assets/image (3).png` | non-global IPv4: 2 | — |
| `.gitbook/assets/image (32).png` | credential-like: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (34).png` | credential-like: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (38).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (4).png` | non-global IPv4: 2 | — |
| `.gitbook/assets/image (5).png` | internal hostname: 1 | — |
| `.gitbook/assets/image (52).png` | non-global IPv4: 4 | — |
| `.gitbook/assets/image (53).png` | non-global IPv4: 3 | — |
| `.gitbook/assets/image (54).png` | non-global IPv4: 3 | — |
| `.gitbook/assets/image (57).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (58).png` | domain-shaped: 1, non-global IPv4: 1 | — |
| `.gitbook/assets/image (6).png` | global IPv4-shaped: 2, non-global IPv4: 3 | — |
| `.gitbook/assets/image (67).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (68).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (69).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (7).png` | global IPv4-shaped: 2, non-global IPv4: 3 | — |
| `.gitbook/assets/image (70).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (8).png` | credential-like: 1, email-shaped: 1, internal hostname: 1 | — |
| `.gitbook/assets/image (95).png` | internal hostname: 1, non-global IPv4: 8 | — |
| `.gitbook/assets/image (96).png` | global IPv4-shaped: 3, non-global IPv4: 1 | — |
| `.gitbook/assets/image (97).png` | global IPv4-shaped: 3, non-global IPv4: 1 | — |
| `.gitbook/assets/image (98).png` | non-global IPv4: 1 | — |
| `.gitbook/assets/image (99).png` | credential-like: 1, email-shaped: 1, internal hostname: 2 | — |
| `.gitbook/assets/test300.png` | domain-shaped: 1, email-shaped: 1 | — |

### Additional raster PDF OCR

The ten-page image-based report was checked separately. Each page produced pattern matches. Page-level categories:

| Page | Candidates |
|---|---|
| page-01 | domain-shaped: 1, non-global IPv4: 1, known owner identifier: 1 |
| page-02 | domain-shaped: 1, known owner identifier: 1 |
| page-03 | known owner identifier: 1 |
| page-04 | domain-shaped: 1, known owner identifier: 1 |
| page-05 | domain-shaped: 1, known owner identifier: 1 |
| page-06 | domain-shaped: 2, known owner identifier: 1 |
| page-07 | domain-shaped: 1, known owner identifier: 1 |
| page-08 | domain-shaped: 3, known owner identifier: 1 |
| page-09 | domain-shaped: 3, non-global IPv4: 1, known owner identifier: 1 |
| page-10 | known owner identifier: 1 |

## Outstanding publication gates

- Install an approved Gitleaks binary in an environment with access; run a redacted Git history scan and review results.
- Manually inspect the candidate images and PDFs at full resolution, particularly credential-like candidates, personal identifiers, and unclassified domains/IPs. OCR is not an exhaustive visual or privacy review.
- Confirm whether the two OCR-empty assets contain identifying non-text visual material.
- Obtain explicit owner decisions on findings. Keep all originals intact until remediation is approved. If material is real or confidential, rotate/revoke as appropriate before considering publication.
- Fetch the authoritative remote main commit and rebase/cherry-pick the phase commits onto it; the local snapshot has the same verified tree but a different commit ID.

No publication approval is implied by a green build.
