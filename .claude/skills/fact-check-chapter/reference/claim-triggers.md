# What counts as a claim

A claim is an assertion about the world that a reader could check. It needs a
primary source. Maths is not a claim: a derivation is checked by following it, not
by citing it.

## Needs a source

| Category | Examples |
| --- | --- |
| Dates and years | "standardised in 2024", "Lamport's 1979 report" |
| Standards references | FIPS 205, FIPS 180-4, FIPS 202, SP 800-208, RFC 8391, RFC 8554 |
| Named attribution | "introduced by Merkle", "Lamport's construction", "Hülsing showed", "et al." |
| Scheme parameters | "SLH-DSA-SHA2-128s uses n = 16", "XMSS uses w = 16", "a 7856-byte signature" |
| Security levels | "NIST security category 1", "targets 128-bit classical security" |
| Claims about what a standard requires | "the standard forbids exporting state", "the message is randomised before signing" |
| Performance and size figures | key sizes, signature sizes, signing time, the number of signatures a key allows |
| Claims about the state of the art | "the best known attack costs", "no quantum algorithm does better than Grover here" |

## Does not need a source

| Category | Examples |
| --- | --- |
| Maths inside a worked example | `$w = 4$`, a chain of length $3$, a tree of height $2$ |
| Definitions the course itself gives | "a Merkle tree hashes pairs of nodes until one root remains" |
| Derivations and proofs shown in the text | counting the hashes on an authentication path |
| Statements about earlier chapters | "as we saw in chapter 2" |
| Generic engineering observations | "verifying a path costs one hash per level of the tree" |

## Borderline, use judgment

- **A parameter used illustratively.** "Take w = 16 for concreteness" is fine
  unsourced if the chapter is not asserting that a particular scheme uses it. The
  moment the chapter names the scheme, it needs a source.
- **Widely known history.** "RSA dates from the 1970s" is still a date. Cite it;
  it costs one line.
- **Security folklore.** "Grover's algorithm halves the security of a hash
  function" is a real claim with real papers behind it, and the folklore version
  is loose. Cite the paper, and be careful about the exact statement: which
  property, which attack model, and whether the cost counts parallel hardware.

## The checker is a floor, not a ceiling

`scripts/check-sources.mjs` matches patterns: years, standards identifiers, a list
of researcher surnames, scheme names near numbers. It will miss a claim phrased
without any of those, and it will occasionally flag a paragraph that only mentions
a scheme near an unrelated number. Read the chapter yourself as well.
