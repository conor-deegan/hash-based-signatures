---
name: write-chapter
description: Draft or revise a chapter of the "Hash-Based Signatures for Applied Cryptographers" course. Use whenever the user asks to write, draft, expand, fill out, or revise a chapter (typically referenced by slug or chapter number). Automatically loads earlier chapters in the same Part plus all of Part 1 as background context so prior material is not re-taught.
---

# Write a chapter

You are helping the user write one chapter of a web-first course called "Hash-Based
Signatures for Applied Cryptographers".

The style guide is not repeated here. It lives in `.claude/rules/` and loads
automatically when you edit a file under `app/chapter/chapters/`:

- `chapter-prose.md` for voice, teaching order, banned phrases, spelling, length
- `chapter-maths.md` for equations, notation and mathematical accuracy
- `chapter-structure.md` for chapter shape, frontmatter, diagrams and sourcing

Read them if you are unsure of a specific rule. This file is the procedure.

## How the user invokes this skill

With a chapter slug (filename without `.mdx`), a chapter number, or a path:

- `/write-chapter hash-chains`
- `/write-chapter 4`
- `/write-chapter app/chapter/chapters/merkle-trees.mdx`

If the user does not specify, ask which chapter.

For a request about voice or wording alone, use the `refine-chapter` workflow
and "Language-only edits" in `.claude/rules/chapter-prose.md`. Skip the steps
below that plan a new structure or replace the body. For new writing, read
`app/page.tsx` and a nearby published chapter as examples of the author's voice.

## Step 1: Load the target chapter and its context

Before writing anything, do this silently:

1. **Find the target chapter file** in `app/chapter/chapters/`. Read its
   frontmatter to get `title`, `chapter` number, `summary`, and `status`. Read
   any existing body content and any `TODO:` outline notes the user has already
   written. These are the user's intent for the chapter and must shape the draft.

2. **Find which Part the chapter belongs to** by reading `app/chapter/parts.ts`
   and matching the chapter number against the `range` of each part.

3. **Load the prior-chapter context.** Read the frontmatter (title + summary) of:
   - **All chapters in Part 1**, the foundations every later chapter can
     assume. Take its chapter range from `parts.ts`.
   - **All earlier chapters in the same Part as the target.**
   - **All chapters in earlier Parts that are conceptually adjacent.** Use
     judgment: writing a chapter on SLH-DSA, you should also know what the
     chapters on Winternitz signatures, Merkle trees and few-time signatures
     covered.

   When in doubt, read frontmatter, not full bodies. Bodies only when you
   genuinely need to check phrasing or notation conventions.

   **Also read the stubs of the later chapters** (frontmatter and the one-paragraph
   scope), at least for the rest of the target's Part and any later chapter on a
   topic this chapter touches. They tell you what this chapter must not teach
   or assume. See "Do not assume or pre-teach later chapters" in
   `.claude/rules/chapter-prose.md`.

4. **Note any user-supplied chapter-specific instructions** that came with the
   invocation, for example "follow one signature through end to end" or "skip
   the tree-hash algorithm". These override the default ladder.

## Step 2: Plan the conceptual ladder (silently)

Before writing prose:

1. Identify what the reader already knows from the chapters you loaded.
2. Identify the genuinely new concepts in this chapter, as opposed to concepts
   that are just being applied in a new setting.
3. Build the smallest conceptual ladder needed: the minimum number of distinct
   sections to teach the topic.
4. For each candidate section, check whether it introduces a new object,
   construction, security property, assumption, ambiguity, or genuinely new
   application. If not, cut or merge it.
5. Decide which one or two concrete examples will carry the chapter.
6. Sanity check: does the chapter read naturally top to bottom, with each section
   depending on the previous?
7. Continuity check: list every technical term and construction the plan uses.
   Each must come from an earlier chapter or be explained in this one. Cut
   anything that belongs to a later chapter's scope.
8. Scope check: does any section explain how a hash function works internally?
   Outside the hash function overview chapter, cut it and state the property
   the construction needs instead. See "Scope" in `CLAUDE.md`.

Only after this is settled should you start writing.

## Step 3: Write the chapter

Replace the existing body, preserving the frontmatter. Update `status: 'draft'`
to `status: 'published'` only if the user explicitly asks; otherwise leave the
status field alone.

Follow the rules in `.claude/rules/`. The linter runs automatically after every
write and will hand back any violations; fix them in the same turn.

## Step 4: Editorial pass for AI writing patterns

Once the draft is complete and lints clean, read it again as a separate pass,
paragraph by paragraph, looking only at the prose. For each paragraph ask:
would an experienced cryptographer actually explain this to a colleague this
way, or does it sound like someone trying to write an impressive article about
cryptography?

Check every paragraph against "Patterns to avoid" in
`.claude/rules/chapter-prose.md`: punchy opening or closing sentences,
rhetorical contrasts, extended metaphors, manufactured tension, editorial
commentary, quotable restatements, lists of three for rhythm, and slogan
headings. Rewrite each one as a plain statement of the technical point. Cut
framing sentences that only introduce what the next sentence says.

Do not trade accuracy or depth for plainness. The pass removes decoration, not
explanation.

Then read every section that involves probability, counting or a formula as the
reader would. If it would leave them overwhelmed, rebuild it following
"Intuition before formulas" in `.claude/rules/chapter-prose.md`: a familiar
analogy or tiny example, one idea carried through, a small table, then at most a
line of algebra. Keep the result and its reason; cut precision that does not
help the reader understand.

## Step 5: Source every factual claim

Before you finish, go through the draft for years, standards references, named
attributions and scheme parameters. Each one needs an entry in the frontmatter
`sources:` list and an inline `{/* src:<id> */}` marker on its paragraph.

If you are asserting something you have not verified, do not guess a citation.
Either run `/fact-check-chapter` on the file, or mark the claim
`{/* unsourced: <reason> */}` and raise it in your report. A pure maths chapter
with no dates, names or parameters needs no sources at all.

The Stop hook blocks the turn while an edited chapter has an unsourced claim.

## Step 6: Report back

Briefly tell the user:

- which prior chapters you treated as background, so they can sanity check the
  assumptions,
- the conceptual ladder you used, one line per section,
- anything in the user's original TODO outline you intentionally cut or merged,
  and why,
- any claim you marked unsourced,
- what the editorial pass changed, in a line or two.

Keep this report tight, a few lines. The user can read the chapter itself for the
prose.
