# Which source is authoritative

Pre-approved in `.claude/settings.json`, so fetching these does not stall on a
permission prompt.

## Standards

| Subject | Primary source |
| --- | --- |
| SLH-DSA | FIPS 205, `https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf` |
| LMS, HSS, XMSS, XMSS^MT as approved by NIST | SP 800-208, `https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-208.pdf` |
| XMSS, XMSS^MT | RFC 8391, `https://www.rfc-editor.org/rfc/rfc8391.txt` |
| LMS, HSS, LM-OTS | RFC 8554, `https://www.rfc-editor.org/rfc/rfc8554.txt` |
| SHA-2 (SHA-256, SHA-512) | FIPS 180-4, `https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf` |
| SHA-3, SHAKE | FIPS 202, `https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.202.pdf` |
| ML-DSA, ML-KEM, when compared against | FIPS 204, FIPS 203, on `nvlpubs.nist.gov` |
| NIST PQC process, selection rationale, security categories | `https://csrc.nist.gov/projects/post-quantum-cryptography` and the NISTIR round reports |
| Protocol integration | `https://datatracker.ietf.org/` for drafts, `https://www.rfc-editor.org/rfc/rfcNNNN.txt` for published RFCs |

A draft is not an RFC. If you cite `draft-ietf-...`, say in the prose that it is a
draft, and cite the specific version.

SP 800-208 approves a subset of the parameter sets in RFC 8391 and RFC 8554 and
adds requirements of its own, such as on state management. Say which document a
statement about LMS or XMSS comes from.

## Research

| Subject | Primary source |
| --- | --- |
| Original papers, security proofs, attacks | IACR ePrint, `https://eprint.iacr.org/YYYY/NNN` |
| Anything with a DOI | `https://doi.org/...` |
| Preprints outside IACR | `https://arxiv.org/abs/...` |

ePrint papers get revised. Cite the version you read, and prefer the published
version when one exists.

Some foundational work predates ePrint: Lamport's one-time signatures and Merkle's
tree signatures, for example. Find the original report, thesis or proceedings
paper, through `doi.org` where it has a DOI, and cite that. A later paper that
summarises it tells you where to look; it is not the source.

## Scheme teams

| Subject | Primary source |
| --- | --- |
| SPHINCS+ submission documents and reference code | `https://sphincs.org/` |
| Keccak, SHAKE internals | `https://keccak.team/` |

Where a scheme team's document and the NIST standard disagree, the standard wins
for anything about the standardised scheme. Say which one you are describing:
SPHINCS+ and SLH-DSA are not the same thing, and the course should not blur them.

## Not primary sources

Wikipedia, blog posts, conference talks, vendor documentation, LLM output, and
your own memory. Any of these is fine for finding the right document. None of them
is evidence.
