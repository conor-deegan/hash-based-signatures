---
description: Equation formatting, notation conventions and mathematical accuracy for course chapters.
paths:
  - "app/chapter/chapters/**/*.mdx"
---

# Maths and notation

## Writing equations

- Use `$...$` for inline maths.
- Use `$$...$$` for displayed equations.
- Use `\{...\}` for sets in LaTeX, not bare `{...}`.
- Use `\|x\|` for norms in LaTeX.
- Use `\|x\|_\infty` for the infinity norm.
- Use `\leq` instead of `<=` in displayed equations.
- Use `_` notation where appropriate, for example `$x_1$`, not `$x1$`, unless
  writing plain text.

The last four are enforced by the linter and will come back as errors.

## Explaining equations

- Explain each term before or immediately after the equation.
- Explain what the equation is checking, measuring, sampling, or defining.
- Give a toy example with numbers where helpful, and prefer a small table of
  concrete values to a general formula when showing how something grows.
- Keep only the maths the reader needs to see why a result holds. See
  "Intuition before formulas" in `chapter-prose.md`.
- Do not just restate the equation in words.
- Do not introduce symbols before explaining what they mean.
- Avoid repeating an equation unless the second use adds a new point.
- If the same symbol could mean a single value or a list of values, such as one
  hash output or a whole chain, be clear which is meant.

## Accuracy rules

Be precise about mathematical objects. Make sure every mathematical statement is
true, not just intuitive.

Do not say two things are the same if one is only a representation of the other.
Do not blur "the object" with "a way of writing the object".

Worked examples of the distinction:

- A hash output is a fixed-length bit string. The same value can be written as
  bytes, as hex, as an integer, or split into base-$w$ digits. Say which reading
  is in use whenever the construction depends on it, for example when a digest
  is cut into Winternitz digits.
- A hash function is not a random oracle. A proof in the random oracle model
  treats it as one; say so when an argument relies on that model.
- A bound and an estimate are different statements. "At most $q^2 / 2^{n+1}$"
  is a bound; "about $2^{n/2}$ evaluations to find a collision" is an estimate of
  attack cost. Do not present one as the other.
- Tree positions need a convention. State whether heights count from the leaves
  or the root, and whether indices start at $0$ or $1$, before using them.

If there is a possible ambiguity, explain it directly in one or two sentences.

If a term has both an informal and formal meaning, give both.

Do not imply that two distributions are interchangeable just because they have
similar output ranges. A truncated or reduced hash output is not automatically
uniform over the smaller range; say what makes it so, or that it is assumed.

## Notation table

- Include only if it genuinely helps the chapter.
- Do not include a notation table by default.
- If included, it should only contain symbols actually used in the chapter.
- Columns are the author's choice. `Symbol | Meaning | Example` is the shape the
  existing chapters use.
