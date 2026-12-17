---
description: Chapter shape, section discipline, diagrams and the frontmatter and sourcing contract.
paths:
  - "app/chapter/chapters/**/*.mdx"
---

# Chapter structure

Use Markdown. Treat the structure below as a guide, not a rigid template.

## Frontmatter

```yaml
---
title: 'Hash chains'
publishedAt: '2026-12-14'
summary: 'Repeated hashing, and how revealing a point on a chain signs a number.'
chapter: '4'
status: 'draft'
sources:
  - fips205: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf
  - rfc8391: https://www.rfc-editor.org/rfc/rfc8391.txt
---
```

`title`, `publishedAt`, `summary`, `chapter`, `status` are required. `chapter` is
a quoted whole number, unique across the course, inside a range declared in
`app/chapter/parts.ts`. `status` is `'draft'` or `'published'`; drafts are hidden
in production.

Do not change `status`, `title`, `chapter` or `publishedAt` unless the user asks.

Straight quotes only. If a value contains an apostrophe, wrap the value in double
quotes rather than reaching for a curly apostrophe.

## Sourcing

Every year, standards reference, named attribution and scheme parameter in the
body must map to an entry in `sources:`.

1. Add `  - <id>: <url>` under `sources:`.
2. End the paragraph making the claim with `{/* src:<id> */}`.

Use an MDX comment. `<!-- -->` is not valid MDX 3 and breaks the build.

Maths with numbers in it is not a claim. `$n = 16$` inside a worked example
needs no source. "SLH-DSA-SHA2-128s uses n = 16" does.

A claim you cannot verify against a primary source gets
`{/* unsourced: <reason> */}` and a note to the user. Never soften or delete a
claim just to make the checker pass.

## Headings

The page renders `title` from the frontmatter, so the body starts at `##`. Never
write a `#` heading in the body. Sentence case. No level skips.

## Opening

Start with the subject. State the setting or the question in a few plain
sentences and move into the first concrete example as soon as possible. Do not
open with a hook, a metaphor or a scene-setting paragraph, and do not list goals
up front.

Open with the chapter's own subject. If the chapter needs to compare its subject
with something else, such as RSA or ECDSA, put the whole comparison in one place,
usually its own section after the reader has seen how the construction works. Do
not open with a different subject, and do not alternate between two subjects
paragraph by paragraph.

The first chapter is the opening of the whole course. It starts by saying what
hash-based signatures are and the basic idea behind them, not with the schemes
they are an alternative to. It says plainly that it is an overview and that each
idea is covered in detail in its own chapter, and it is written for a reader who
has never heard of XMSS, LMS or SLH-DSA.

Where a short overview helps, say plainly what we'll do. Avoid a formula
such as "By the end of this chapter...". Use the current published chapters
as examples of how much context an opening needs.

Apply the structural suggestions below when drafting or revising structure.
For a language pass, keep the existing structure and follow "Language-only
edits" in `chapter-prose.md` throughout.

## Main sections

- Build from concrete examples to notation.
- Keep the flow linear.
- Avoid multiple sections that explain the same idea in slightly different words.
- If two sections are doing the same job, merge them.
- Once a concept has been taught, use it rather than re-teaching it.
- Avoid repeating the same "why this matters" paragraph across sections.
- Do not create a separate section for a one-sentence idea.

## Diagrams

Three diagram components cover the structures the course draws most. They live
in `app/components/diagrams/` and share one colour code, so a reader learns it
once: red is secret, green is public, amber travels in the signature, blue is
recomputed by the verifier, grey is already used. Each draws its own legend for
the colours it uses. Use them rather than describing these structures in prose.

`<HashChain>` draws one chain, or one chain per row:

```jsx
<HashChain length={4} revealed={1} verify
  caption="Revealing x1: the verifier hashes three more times and compares with the public end" />

<HashChain length={3} revealed={[2, 0, 3, 1]} name="s"
  rowLabels={["digit 0", "digit 1", "digit 2", "checksum"]}
  caption="A Winternitz signature: one chain per digit" />
```

Props: `length` (required, the number of hash steps), `revealed` (a position, or
an array for several chains, `null` for none), `verify`, `name` (default `x`),
`labels` (one label per position, such as `["x", "y"]`, overriding `name`),
`rowLabels`, `arrowLabel` (default `H`), `legend`, `caption`. Chains longer than
eight steps are shortened automatically around the ends and each revealed value,
and a skipped stretch is drawn as one dashed arrow labelled with its number of
hashes.

`<MerkleTree>` draws a binary tree of height 1 to 5:

```jsx
<MerkleTree height={3} leaf={5} positionLabels caption="Authenticating leaf 5" />
<MerkleTree height={4} leaf={9} used={9} caption="A stateful signer on its tenth leaf" />
```

Props: `height` (required), `leaf` (colours the authentication path and the nodes
the verifier recomputes), `used` (greys out leaves below this index),
`leafName` (labels each leaf, such as `pk` for pk with subscript 0),
`positionLabels` (writes (height, index) in each node; heights 1 to 3),
`nodeNumbers` (writes LMS node numbers: 1 at the root, children of node r are
2r and 2r+1; heights 1 to 3),
`rootLabel`, `signatureLabel` (legend text for the values in the signature,
default "authentication path"; override it before that term is taught),
`legend`, `caption`. Positions follow the course convention: height
0 is the leaves, index 0 is the leftmost node of a level.

`<Hypertree>` draws layers of trees, each leaf signing the root below it:

```jsx
<Hypertree layers={3} treeHeight={2} bottom="FORS public key"
  caption="Three layers of trees of height 2" />
```

Props: `layers` (required, 2 to 4), `treeHeight` (required, 1 to 3), `leaves`
(the leaf used in each layer, top layer first), `bottom` (what the lowest leaf
signs), `showOtherTrees` (faded neighbouring trees, default on), `allTrees` (two
layers only, tree height 1 or 2: draw every bottom tree, one under each top
leaf, with earlier trees marked as used), `leafName` (labels each leaf, such as
`pk`, numbered within its tree), `legend`, `caption`. Layers are numbered from 0
at the bottom.

`<TreeHash>` draws snapshots of the treehash algorithm on a tree of height 2 or 3:

```jsx
<TreeHash height={3} steps={[2, 3, 6, 7]} caption="Treehash after leaves 2, 3, 6 and 7" />
```

Props: `height` (required, 2 or 3), `steps` (required, show the tree after each
of these leaves has been added), `columns` (panels per row, default 2),
`legend`, `caption`. Blue nodes are on the stack, grey nodes have been hashed
into their parent and discarded, and plain nodes are not computed yet. Each
panel lists the stack underneath, with nodes written by the leaves they cover.

`<LTree>` draws an L-tree, the unbalanced tree XMSS uses to compress chain ends
into a leaf:

```jsx
<LTree count={5} caption="An L-tree over 5 chain ends" />
```

Props: `count` (required, 2 to 9 values at the bottom), `bottomLabel` (default
"chain ends"), `topLabel` (default "leaf"), `caption`. Values are hashed in
pairs; when a level has an odd number of values, the last one moves up
unchanged, drawn with a dashed line.

`demo.mdx` shows every component in the dev server. It is hidden in production.

For anything these cannot draw, mark the spot with a placeholder:

```
[Diagram: describe what should be drawn]
```

A placeholder is a TODO. The linter rejects one in a `published` chapter, so
either build the real diagram or leave the chapter as a draft. A new diagram
component has to be registered in `app/components/mdx.tsx` before a chapter can
use it; reuse `Figure`, `Node` and `ROLE_STYLE` from `diagrams/shared.tsx` so it
matches the others.

Describe a placeholder precisely enough to build from. For a hash chain or a
tree, say which values are secret, which are public, which are revealed in a
signature and which the verifier recomputes, and label nodes by their position,
such as height and index.

## Worked examples

- Include worked examples only if they consolidate ideas already taught.
- Do not include worked examples just to satisfy a template.
- Do not introduce major new concepts inside worked examples.
- Prefer one strong worked example over several repetitive examples.

## Common mistakes

- Include this section only if there are genuinely useful mistakes to flag.
- Keep each mistake brief.
- Avoid repeating a full explanation from earlier sections.

## What to remember

Always include this section. Published chapters fail the linter without it.

Give a short list of the core ideas. Keep it compact. Do not introduce new ideas
here. Avoid repeating every detail from the chapter.

## Checkpoint questions

Include only if useful for the chapter. Give 5 to 8 questions that test
understanding, not memorization. Do not include questions if they make the
chapter feel padded.
