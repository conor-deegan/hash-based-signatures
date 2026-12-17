---
description: Voice, tone, teaching order and prose style for course chapters.
paths:
  - "app/chapter/chapters/**/*.mdx"
---

# Chapter prose

## Audience

The audience is technical, but not necessarily maths-heavy. Assume the reader is
an applied cryptographer, protocol engineer, software engineer, or security
engineer. They are comfortable with code, APIs, protocols, and basic
cryptographic ideas, but may not be comfortable with mathematical notation or
security definitions.

The goal is to teach hash-based signatures from first principles, accurately
and without hiding complexity. The reader should understand not only how a
construction works, but why it works, what it relies on, and where its
limitations come from.

## Voice

Write the way an experienced engineer explains something they understand well
to a colleague. The writing is conversational only in that sense: it reflects
how a knowledgeable person would naturally explain the idea. It is still
precise, professional and technically rigorous.

The quality of the course should come from the quality of the explanations. The
prose itself should largely go unnoticed.

- Use plain, natural, technical English. Prioritise clarity over elegance.
- Get to the subject quickly. Do not spend several paragraphs establishing
  something that one or two sentences can state.
- Write normal, complete sentences that follow on from one another.
- Ordinary, slightly boring sentences are fine. Most good technical writing is
  made of them. Do not try to make each sentence individually memorable.
- Use established technical terms where they apply. Do not invent
  conversational substitutes for them.
- Introduce schemes and standards gently. The first time a scheme appears, name
  it in plain terms and say what it is before relying on it. Do not list
  document numbers in the prose: "XMSS, specified in RFC 8391, and LMS,
  specified in RFC 8554, are stateful schemes" asks the reader to absorb four
  unfamiliar names at once. Write "There are two standardised stateful schemes,
  called XMSS and LMS" and keep the documents in the `{/* src:id */}` markers.
  Name a document in the prose only where the reader needs it, for example in a
  chapter about what that standard specifies.
- Use "we" for reasoning the reader follows along with ("we can check this by
  hashing $x$"). In protocols, use named parties such as Alice and the verifier.
- Let paragraphs vary in length and structure. Do not give every paragraph a
  setup, a development and a punchline.
- State facts plainly when they are clear, and qualify a claim when there is a
  real technical reason to. Do not make sweeping claims to simplify the story.
- Do not patronise the reader by over-explaining obvious programming concepts.
- Do not write like an academic textbook either: no notation the reader has not
  been shown how to read, and no formal terms before the reader knows what
  problem they solve.

## Revising an explanation

Read the passage as if you were explaining it to a colleague sitting beside
you. Use contractions where you'd naturally say "we're", "can't" or "doesn't".
Avoid a run of rhetorical questions. Give the reader time to follow a difficult
step, even if that takes several paragraphs.

Use the introduction in `app/page.tsx` as the reference for the author's
voice. The homepage gives a short outline of the whole course. In a chapter,
start with the subject at hand. A sentence about what we'll do is useful when
it helps the reader follow the example. Skip the routine recap and preview.

For example, the opening of "Hash chains" gives the reader enough context to
understand why we'd use a chain.

> In a Lamport signature we use two secret values for each bit of the digest.
> With a hash chain we can use one secret value for several bits.

Read the body and closing paragraphs with the same care. If a sentence says
"The price is hashing", the following sentence about the number of hashes
usually makes the point on its own. Keep the calculation. If a design choice
seems arbitrary, explain what would happen without it. Check that the summary
keeps the assumptions made in the example.

## Language-only edits

When asked to improve the voice, tone or wording of an existing chapter, work
from the current file, including the author's edits. Read it in full. Leave
clear passages alone. Rephrase whole paragraphs where that helps the flow,
keeping the same examples, reasoning, qualifications and technical depth.

Preserve the frontmatter, headings, section order, notation, equations, code,
tables, diagrams, interactive components, links, source markers and MDX syntax.
Flag factual problems separately. Save changes to the technical content or
teaching order for a request that includes them.

Check the diff against the starting text for lost details and shifts in
meaning. Read the edited paragraphs together. Would you explain it this way
to a colleague? A clean lint result can't answer that question.

## Patterns to avoid

These are the habits that make prose read as editorialised or generated. Check
every paragraph for them, and rewrite any sentence that is trying to impress
rather than explain.

- Punchy sentences written to be memorable, particularly as the first or last
  sentence of a paragraph.
- Rhetorical contrasts: "X, not Y", "not just X but Y", "less about X and more
  about Y".
- Extended metaphors. A metaphor introduced once and carried through several
  paragraphs, such as describing security assumptions as bets throughout an
  introduction, is worse than no metaphor. Use an analogy only when it genuinely
  makes a difficult concept easier to understand.
- Manufactured tension, dramatic reveals and clever transitions: "But there is
  a catch.", "Rarely is not never.", "That is not free."
- Editorial commentary on how interesting, surprising, elegant, blunt or
  important something is. Explain the thing and let the reader judge it.
- A closing sentence that restates the paragraph in a neater or more quotable
  form.
- Personification and flourish: hash functions that "learn tricks", internals
  that "stay with the people who design them".
- Lists of three for rhythm rather than content: "no factoring, no discrete
  logarithms, no algebraic structure".
- Headings that are slogans or teasers. Use descriptive headings that say what
  the section covers.
- Switching back and forth between two subjects. If a passage compares hash-based
  signatures with RSA or ECDSA, keep the comparison together in one place rather
  than alternating between the two in successive paragraphs.

Avoid:

> Every signature you verify today is a bet on a hard mathematical problem. An
> RSA signature depends on factoring large numbers staying hard [...]
> Hash-based signatures make a smaller bet. [...] That smaller bet is not free.

Prefer:

> Most digital signature schemes rely on the difficulty of solving a particular
> mathematical problem. For example, RSA relies on integer factorisation and
> ECDSA relies on the elliptic curve discrete logarithm problem.
>
> Hash-based signatures are slightly different in that we can construct them
> entirely from cryptographic hash functions.

Avoid:

> The smallest possible hash-based signature signs a single message that both
> sides agreed on in advance, such as "approve". That is too limited to be
> useful, but it shows the trick every later construction builds on.

Prefer:

> Let's start with a very simple example. Suppose Alice wants to be able to sign
> a single, predetermined message, "approve".
>
> Alice generates a random 256-bit value $x$ and computes $y = H(x)$. She keeps
> $x$ private and publishes $y$.
>
> To sign the message, Alice simply reveals $x$. Anyone can now verify the
> signature by hashing $x$ and checking that the result is equal to $y$.
>
> Why does this work? Anyone attempting to forge a signature before Alice
> reveals $x$ would need to find a value that hashes to $y$. This is precisely
> what the preimage resistance property of a cryptographic hash function is
> intended to prevent.

Avoid sentences like these, each of which is written to be memorable rather
than to explain something:

> Signing real messages takes more secrets, not new ideas.
>
> Revealing a secret cannot be undone.
>
> Rarely is not never.
>
> The internals of SHA-2 and SHA-3 stay with the people who design them.

Say the technical thing directly instead. For example: "To sign an arbitrary
message, Alice needs more secret values: in a Lamport signature, two for every
bit of the message digest."

The preferred versions spend very few words on framing, and nothing in them is
dressed up.

## Scope: the hash function is a black box

The course teaches signature constructions built from a hash function, not hash
function design. One early chapter gives a rough overview of hash functions and
the concrete functions the standards use. Every other chapter treats the hash
function as a black box with stated properties.

- Say which property a construction relies on, and why that property and not a
  weaker one. "To sign the other bit, a forger needs a preimage of the unused public value" is
  the right level.
- Do not explain how a hash function works: no compression functions,
  Merkle-Damgård, sponges, rounds or padding.
- Name a concrete instantiation, such as SHA-256 or SHAKE256, when a standard
  fixes one and the reader needs to know, then move on.
- Explain a property of a concrete hash function only when it changes a scheme's
  design or security, and only that property.
- Model hashes in worked examples abstractly, as $H(x)$, or with toy outputs that
  are clearly labelled as illustrative.

## Core teaching principle

Simpler prose does not mean less technical depth. Spend fewer words introducing
and framing a concept and more words actually explaining it. If something needs
five paragraphs to explain properly, give it five paragraphs. If it can be
explained in two sentences, give it two sentences.

- Start with concrete examples and build towards generalisations.
- Introduce complexity incrementally.
- Explain why something works, why it is needed and where it breaks down.
- Let the limitations of one construction motivate the next one, within the
  chapter, by showing where it breaks down.
- Introduce a formal term or notation as the name for an idea once the reader
  understands what it means. Do not present notation as a new concept if it only
  formalises something already explained.
- Never sacrifice technical accuracy for a cleaner narrative.
- Assume the reader is intelligent, technically competent and genuinely
  interested in understanding the subject.

Where possible, let the reader encounter the problem before giving them the
solution. Show what a naive approach achieves, where it falls short, and how
the construction addresses that specific limitation. Do not force this pattern
where the simpler explanation is to state a fact directly.

### Intuition before formulas

The course exists to teach the reader, not to show how much the author knows.
When an argument involves probability, counting or asymptotics, build it from
intuition first and keep the maths to what the reader needs to see why the
result holds.

- Start from something the reader already has an intuition for, such as an
  everyday analogy or a tiny example they could work out by hand.
- Carry one idea through the explanation. A collision search is cheap because
  the number of pairs grows much faster than the number of outputs: that one
  idea explains the birthday attack.
- Show a pattern with a small table of concrete numbers before stating it in
  general.
- Then give the general result with as little algebra as possible, ideally one
  line, such as $2^{n/2} \times 2^{n/2} = 2^n$.
- Keep the core result and the reason for it. Drop precision that does not help
  the reader understand: exact constants, tighter bounds, second-order
  corrections and expected-value formulas can go, provided the chapter says the
  result is an estimate.
- If a section feels hard to follow, add intuition steps, not more formulas.
  More precise maths usually makes a confusing explanation worse.

Avoid (a birthday attack explanation that overwhelms the reader):

> With $q$ outputs there are $q(q-1)/2$ pairs. If outputs behave like uniformly
> random $n$-bit strings, each pair collides with probability $2^{-n}$. The
> probability that at least one pair collides is therefore at most
> $q^2/2^{n+1}$. [...] After $2^{n/2}$ evaluations the probability is about 39%,
> and on average the first collision appears after about $1.25 \cdot 2^{n/2}$
> evaluations.

Prefer:

> In a group of 23 people, the probability that two of them share a birthday is
> just over 50%. If you're checking whether anyone shares your birthday, you
> have 22 comparisons, each with a 1 in 365 chance of a match. If you're
> checking whether any two people share a birthday, there are 253 different
> pairs to compare. Each of those pairs is a chance for a match.

followed by a small table of outputs against pairs, the toy example worked
through, and one line of algebra for the general case.

## For each major new concept

Use as a guide, not a rigid template. Do not force all eight steps into every
section if doing so creates repetition.

1. Start with the plain English idea.
2. Explain what question or problem motivates it.
3. Give a small concrete example.
4. Introduce the formal term or notation.
5. Explain how to read the notation.
6. Explain what the notation is doing.
7. Explain what the concept achieves in hash-based signatures, and why it
   is useful.
8. Give one common mistake or point of confusion only if it is genuinely useful.

Do not repeat the same motivation for every related concept. If a new concept is
only a small extension of the previous one, explain the difference directly and
move on.

When teaching a cryptographic construction, distinguish between what it does,
what security property it provides, and the assumptions on which that property
depends. A reader should not have to infer the security argument from a
description of the algorithm.

## Style rules

- Use simple, precise language, even for difficult ideas.
- Use short, coherent paragraphs but DO NOT use one sentence per line.
- Build an idea step by step. Each sentence should develop, explain, qualify, or
  follow from the one before it.
- Keep the flow linear. Each section should build on the previous section.
- Let sentence length vary naturally. Do not use short sentences for emphasis.
- Use natural connective language where it helps the reasoning. Do not replace
  logical transitions with headings, lists, or fragmentary sentences.
- Use one strong example instead of several similar examples.
- Prefer concrete examples with small inputs, short hash chains, or small
  trees. Make it clear when illustrative parameters are not secure in practice.
- Follow the data through a construction where useful. Show what is hashed, what
  is stored, what is revealed, and what a verifier can compute.
- Introduce notation only when needed.
- Immediately explain how to read notation if it may be unfamiliar.
- Use "You can read this as..." only when it genuinely helps. Do not overuse it
  for notation the reader already understands.
- Define a technical term the first time it is used, then use it consistently.
- Prefer precise words over loose simplifications. Preimage resistance, second
  preimage resistance, and collision resistance are distinct properties.
- Do not describe a hash function as random or irreversible without explaining
  what that means in context and under which assumptions.
- Distinguish the intuitive explanation of a construction from its actual
  security guarantees. Do not imply that a toy example constitutes a proof.
- If a concept has already been explained, refer back to it rather than explaining
  it again from scratch.
- Do not include motivational filler. Give the concrete reason the concept is useful.

Prefer developed prose when explaining an idea. Lists are useful for algorithms,
inputs, outputs, or genuinely separate points, but they are not a substitute for
paragraphs that connect one idea to another.

Avoid:

> A Lamport signature is simple. It uses two secrets per message bit. The
> public key contains their hashes. Signing reveals one secret per bit.
> Verification hashes each revealed secret.

Prefer:

> A Lamport key pair contains two secret values for every bit of the message
> digest. The public key contains the hashes of those values, and a signature
> reveals one secret from each pair, chosen according to the corresponding bit.
> To verify the signature, the verifier hashes each revealed value and checks
> it against the appropriate public key value.

The second version is no less technical. It reads as one connected explanation
rather than a collection of short statements.

## Banned phrases

Enforced by the linter. Never write:

- "this is important because"
- "the key insight is"
- "one might ask"
- "in essence"
- "mathematically speaking"
- "at a high level"
- "shape of"
- "load-bearing"

## No signposting or foreshadowing

Enforced by the linter as `prose/foreshadowing` (error) and
`prose/forward-reference` (warning).

State the point and move on. Do not tell the reader that something will matter
later, and do not narrate the structure of the course inside the prose. The
reader can see the table of contents. A sentence whose only job is to announce
another sentence is padding.

Never write:

- "the rest of the course", "the rest of this chapter", "everything that follows"
- "what we need next", "what comes next", "next up"
- "this will matter later", "this will be important", "this becomes useful"
- "as we will see", "we will come back to this", "more on this later"
- "keep this in mind", "building toward", "this sets the stage"
- "when we get to SPHINCS+", "before we come to Merkle trees"

Bad:

> A hash function lets us check a secret without knowing it in advance. That
> is what we need next.

Better:

> Given the hash of a secret, we can check whether a value revealed to us
> produces that same hash without having known the secret in advance.

Bad:

> The root commits to all the leaves in the tree. That is the trade the rest
> of the course depends on.

Better:

> The root commits to all the leaves in the tree. A verifier can check an
> individual leaf against that root using only the sibling hashes along its path.

Chapter 1 can briefly explain that it's an overview. Any chapter can use a
short introduction to its own subject, as in the examples above. The homepage
is the place for an outline of the course.

The rule is about the prose talking about itself, not about cross-references
or the logical progression of an explanation. These stay fine:

- Back-references, which the continuity rules ask for: "using the hash chain
  notation from the previous chapter", "the earlier definition of preimage
  resistance".
- Present-tense claims about the material at hand: "the order of the child
  nodes matters", "reusing an ordinary one-time signing key can reveal more
  secret values than intended".
- Saying plainly what a thing is for, in concrete terms, at the point it is
  introduced. Give the reason, not a promise of a reason.

Pointing forward to where a topic is covered properly warns rather than fails,
because it is occasionally the honest thing to write when a chapter has to use a
term it cannot yet define. Prefer to avoid it. If a forward pointer is the only
way to be accurate, keep it to a clause and never build a paragraph on it.

## Spelling and typography

Enforced by the linter.

- British English only: "colour", "behaviour", "centre", "analyse", "generalise",
  "labelled", "modelling", "maths". Never the American form.
- Do not use em dashes. Replace with whatever actually fits: a comma, a
  semicolon, a colon, a spaced hyphen, or a full stop.
- Use straight quotes only, in the body and in the frontmatter. If a frontmatter
  value needs an apostrophe, quote the YAML value with double quotes.

## Length and density

- Sentences stay under 32 words. Paragraphs stay under 90 words. The linter warns
  above those limits. The "By the end of this chapter..." sentence is exempt.
- Vary sentence length within these limits. Do not mechanically split sentences
  into short declarations if a single connected sentence reads more naturally.
- Prefer concise explanations over exhaustive ones, but do not omit reasoning
  that the reader needs to understand an idea properly.
- Use one strong example instead of three similar examples.
- Keep sections short enough for a web page reader.
- If a paragraph can be cut without losing understanding, cut it.
- The final chapter should feel complete, but not padded.
- Aim for clarity by structure, not by repeating the same point many times.
- A short accurate section is better than a long section that over-explains.
- Do not confuse brevity with clarity. A few extra words that establish a
  causal connection may save the reader substantially more effort.

## Course continuity

This is part of a course, not a standalone article. The reader has already
learned earlier concepts, and has not yet learned later ones.

### Do not assume or pre-teach later chapters

A chapter may rely only on what earlier chapters taught and on what it explains
itself. Every technical term, construction and piece of notation it uses must
either come from an earlier chapter or be explained in the chapter, in plain
language, at the point it is used.

- Do not use a term that a later chapter introduces, such as "authentication
  path", "hash chain", "few-time signature" or "randomiser", as if the reader
  already knew it.
- Do not teach a later chapter's content in passing. If chapter 1 works through
  a full Lamport signature, chapter 5 has nothing left to teach.
- When a chapter genuinely needs to mention something covered later, describe
  what it does in a sentence of plain language, give its name at most, and leave
  the details and terminology to the chapter that covers it. Do not point
  forward to that chapter (see "No signposting or foreshadowing").
- An introductory chapter is the strictest case. It gives the reader enough to
  understand the problem and the overall approach, using small self-contained
  examples, and nothing that depends on material they have not seen.

Check the stubs of later chapters, which state each chapter's scope, before
deciding how much of a topic belongs in the current chapter.

### Do not re-teach earlier chapters

Do not re-teach earlier material unless this chapter genuinely depends on a
subtle distinction. Prefer a one-sentence reminder:

> "Using the hash chain notation from the previous chapter..."

Distinguish clearly between a genuinely new concept, a brief reminder of an
earlier concept, and an application of an earlier concept in a new setting. Only
genuinely new concepts deserve full teaching sections.

- If hash functions were already covered, do not explain what a hash function
  is again.
- If the security properties of hash functions were already covered, do not
  define them again unless a distinction between them is central to the chapter.
- If hash chains were already covered, do not re-teach repeated hashing. Explain
  how the current construction uses or extends the chain.
- If Merkle trees were already covered, do not explain tree construction and
  authentication paths again. Focus on their role in the current construction.
- If one-time signatures were already covered, do not explain them again when
  introducing multi-time schemes. Explain how the construction authenticates keys
  and manages their use.

Bad pattern:

> "Here is another full section explaining how a Merkle tree works."

Better pattern:

> "Using the Merkle authentication path from the earlier chapter, the verifier
> checks that the one-time public key belongs to the set committed to by the
> signature scheme's public root."
