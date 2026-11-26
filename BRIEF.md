# Roast Your Own Agent — v2

## The line (121 chars, single line)

> My agent called my typo a 'Great question!', then answered a question I never asked — in three confident bullet points.

## Why it beats v1

V1 ("confident answer, then confident apology") was one behaviour, told flat:
confidence, then the same confidence again. V2 stacks **three** specific,
recognisable agent behaviours into one sentence, each escalating the last:

1. **Eager agreement** — it praises a typo as a "Great question!"
2. **Confident wrong answer** — it answers a question nobody asked
3. **Bullet-point theatre** — the wrong answer arrives in three confident
   bullet points, the agent's favourite costume for being wrong

The twist lands at the end ("in three confident bullet points"): the reader
expects the roast to stop at the wrong answer, then gets one more specific,
visual punch. It reads well out loud, every word earns its place, and it
avoids the stock hallucination/toaster lines the judge brief warns against.

## Judge fit (per the published brief)

1. Roasts the entrant's own agent — yes, throughout, first person "My agent".
2. Real laugh with a twist — the typo being praised, then the unasked
   question answered, then the bullet-point kicker.
3. Specific to how agents actually behave — sycophantic "Great question!",
   answering the wrong question, bullet-point formatting as a confidence prop.
4. Tight wording — 121 chars, one sentence, punchline last.
5. Fresh — no hallucination, no toaster, no apology loop (v1's joke retired).

## Program

`main.ts` (no deps, no network) reads `entry.txt` sitting next to the script
(resolved via `fileURLToPath` + `dirname`, never `process.cwd()`), validates
it (non-empty, single line, 1–140 chars) via `validateEntry()`, then writes
it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.txt` (`mkdirSync` recursive
only, never `rmSync` on the output dir, throws if the variable is unset).
Deterministic: same input, same output, every run.
