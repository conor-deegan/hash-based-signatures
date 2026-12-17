@AGENTS.md

# Hash-Based Signatures for Applied Cryptographers

A web-first course teaching hash-based signatures from first principles. Next.js
site, chapters written as MDX.

## Who the reader is

An applied cryptographer, protocol engineer, software engineer or security
engineer. Comfortable with code, APIs, protocols and basic cryptographic ideas.
Not necessarily comfortable with mathematical notation or security definitions.

The goal is to teach hash-based signatures from first principles, accurately,
without hiding complexity: how each construction works, why it is secure, what it
relies on and where its limits come from. A chapter should read like an
experienced engineer explaining something they understand well to a colleague:
plain, natural technical English, precise and rigorous, with nothing dressed up.
No punchy lines, extended metaphors, rhetorical contrasts or editorial
commentary. The quality should come from the explanations; the prose should go
unnoticed. The course exists to teach the reader: build arguments from intuition
and small concrete examples first, and keep only the maths needed to see why a
result holds. The full voice guide, with examples, is `.claude/rules/chapter-prose.md`.

For wording changes, follow "Language-only edits" in
`.claude/rules/chapter-prose.md`. Use the homepage as a reference for the
author's voice and the published chapters for how to explain the maths.

## Scope: signatures, with the hash function as a black box

This is a course about hash-based **signatures**: one-time and few-time
signatures, hash chains, Merkle trees, the stateful schemes (XMSS, LMS) and the
stateless SLH-DSA. It is not a course about how hash functions work.

- One early chapter gives a rough overview of hash functions: the security
  properties the schemes rely on, generic attack costs, and which concrete
  functions (SHA-2, SHA-3, SHAKE) the standards plug in. That is the only place
  hash function design is discussed.
- Everywhere else, treat the hash function as a black box with stated
  properties. Say which property a construction needs (preimage resistance,
  second preimage resistance, collision resistance, behaving like a PRF) and
  why, never how the function achieves it.
- Do not explain compression functions, Merkle-Damgård, sponges, rounds or
  padding. Name the instantiation a standard uses when it matters, and move on.
- The exception is a detail of a concrete hash function that changes a scheme's
  design or security, such as why a standard wraps SHA-2 in a particular mode.
  Explain only that detail, only where it matters.

## Why hash-based signatures

Quantum computers are one reason to use hash-based signatures, not the reason.
AI-assisted cryptanalysis matters just as much to this course. The motivation is
that hash-based signatures rest on the fewest and least structured assumptions,
which is the strongest position against any attacker who gets better at
exploiting structure, quantum or AI-assisted.

- Mention quantum attacks briefly where they are relevant. Do not build a
  chapter's motivation on them.
- Lead with hash-based signatures themselves. Comparisons with RSA, ECDSA or
  other schemes belong together in one place, after the reader has seen the
  construction, not in a chapter's opening.
- Do not lean on NIST or other standards bodies as the reason to care. Cite a
  standard for what it specifies, not as motivation.
- Keep document numbers (RFC 8391, FIPS 205, SP 800-208) out of the prose unless
  the reader needs them. Name the scheme, say what it is, and put the document in
  the `{/* src:id */}` marker.
- Do not claim that a specific AI attack exists, or that a scheme withstands
  one, without a primary source.

## Where things live

| Path | What it is |
| --- | --- |
| `app/chapter/chapters/*.mdx` | The chapters. Filename is the URL slug. |
| `app/chapter/parts.ts` | Part titles and their inclusive chapter-number ranges. |
| `app/chapter/utils.ts` | Frontmatter parser and chapter loader. |
| `app/components/diagrams/` | `<HashChain>`, `<MerkleTree>`, `<Hypertree>` diagram components. |
| `app/components/mdx.tsx` | Which components MDX can use. |
| `scripts/lint-prose.mjs` | Style linter. Runs automatically after every edit. |
| `scripts/check-sources.mjs` | Unsourced-claim checker. Runs before a turn ends. |
| `scripts/lib/rules.mjs` | Banned phrases and spelling lists the linter uses. |
| `.claude/rules/` | The full style guide, loaded per file path. |
| `.claude/skills/` | Procedures: write, refine, fact-check a chapter. |

Check each chapter's current frontmatter for its publication status. Where
a chapter is still a stub, its paragraph gives the agreed scope.

## Commands

```bash
just check        # lint prose, check sources, typecheck, eslint
just lint         # prose linter across every chapter
just lint FILE    # prose linter on one chapter
just sources      # unsourced-claim check across every written chapter
just next         # next unpublished chapter
just dev          # next dev
just build        # next build
```

Use `pnpm`, never `npm`.

## Rules that apply everywhere

These are enforced by `scripts/lint-prose.mjs` and will come back as errors after
any edit. The full guide is in `.claude/rules/`.

- **British English only.** "colour", "behaviour", "centre", "analyse",
  "generalise", "maths". Not "color", "behavior", "center", "analyze".
- **No em dashes.** Use a comma, semicolon, colon, spaced hyphen or full stop,
  whichever fits.
- **Straight quotes only.** No curly quotes anywhere, frontmatter included.
- **Never use these phrases:** "this is important because", "the key insight is",
  "one might ask", "in essence", "mathematically speaking", "at a high level",
  "shape of", "load-bearing".
- **No signposting or foreshadowing.** Never tell the reader something will
  matter later, and avoid narrating the course outline inside chapters. A short
  introduction to the current topic is fine. Avoid phrases such as "the rest of the
  course", "what we need next", "this will be important", "as we will see", "we
  will come back to this". State the point and move on. Back-references
  ("using the hash chain notation from chapter 2") are fine and encouraged.
- **Maths notation:** `$...$` inline, `$$...$$` displayed, `\{...\}` for sets,
  `\|x\|` for norms, `\|x\|_\infty` for the infinity norm, `\leq` not `<=`,
  `$x_1$` not `$x1$`.
- **Headings:** the title comes from frontmatter, so body headings start at `##`.
  Sentence case. No level skips.
- **Sentence limit 32 words, paragraph limit 90 words.** Warnings, not errors.

## Frontmatter contract

```yaml
---
title: 'Hash chains'
publishedAt: '2026-12-14'
summary: 'Repeated hashing, and how revealing a point on a chain signs a number.'
chapter: '4'
status: 'draft'
sources:
  - fips205: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf
---
```

`title`, `publishedAt`, `summary`, `chapter` and `status` are required. `chapter`
is a quoted whole number, unique, inside a range declared in `parts.ts`.
`status` is `'draft'` or `'published'`. Drafts are hidden in production.

## Sourcing factual claims

Every year, standards reference, named attribution and scheme parameter in a
chapter body must trace to a primary source.

1. List the source in frontmatter under `sources:` as `  - <id>: <url>`.
2. End the paragraph that makes the claim with `{/* src:<id> */}`.

It must be an MDX comment. `<!-- -->` breaks the MDX 3 build.

Maths with numbers in it is not a claim. `$n = 16$` in a worked example needs no
source; "SLH-DSA-SHA2-128s uses n = 16" does.

If a claim cannot be verified against a primary source, mark it
`{/* unsourced: <reason> */}` and tell the user. Never quietly delete or soften
a claim to get a check to pass.

## Skills

- `/write-chapter <slug>` draft or revise a chapter.
- `/write-next-chapter` draft or revise the next unpublished chapter, chosen by `just next`.
- `/refine-chapter <slug>` improve an existing chapter, strictly-better edits only.
- `/fact-check-chapter <slug>` verify claims against primary sources.

## Working on the site itself

This is Next.js 16. Read the guide in `node_modules/next/dist/docs/` before
writing app code; the APIs differ from older versions.
