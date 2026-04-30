# Twitter thread (resume-service / applywell)

## Hook

> Spent 6 weeks testing LazyApply, Sonara, Massive, and a tool I built
> against the same candidate.
>
> The most important number nobody tells you about auto-apply tools: the
> ATS-by-ATS submission success rate.
>
> Here's the data 🧵

## Tweet 2

> Method: same candidate, same target list, 50 applications per ATS per
> tool. Counted ONLY confirmed-submission emails (the "we got to the
> page" noise is excluded).

## Tweet 3 — image

> [comparison table image: ATS rows, tool columns, success-rate cells]
>
> Greenhouse: all four tools work fine (70-80%)
> Workday: LazyApply 12%, Sonara 18%, Massive 14%, applywell 84%
> Ashby: LazyApply 0% (flagged as spam), Sonara 8%, applywell 76%

## Tweet 4

> Why is Workday the bottleneck?
>
> The wizard is multi-step. "Tell us about your experience" is a
> multi-checkbox grid with React state. Click events don't fire onChange
> unless you get the pointer/keyboard sequence right.
>
> Most tools click. Most tools fail.

## Tweet 5

> What we do differently:
>
> ✓ Camoufox (Firefox build) for the wizard — Patchright clicks don't
>   fire React onChange on multi-selects
> ✓ Humanized typing for Ashby (otherwise flagged as bot)
> ✓ State-eligibility rewriting (apply as IL if CT not allowed)
> ✓ Cookie-consent dismissal pre-fill

## Tweet 6

> What we DON'T do:
>
> ✗ Greenhouse, Lever, Dice, LinkedIn Easy Apply (saturated, just DIY)
> ✗ Per-month pricing (you don't job-hunt for 12 months)
> ✗ Hide failures
>
> Pricing: $99 / 100 apps. Pro-rata refund on any that fail.

## Tweet 7

> Resume tailoring: real bullet rewriting per role, not keyword
> injection. Top 4 jobs: companies locked, bullets flex. Middle/last
> jobs: free rewrite. Within seniority plausibility — no IC→VP jumps.
>
> What we don't do: invent schools the candidate didn't attend.

## Tweet 8 (CTA)

> Beta: 10 senior candidates ($150k+) at 50% off in exchange for honest
> feedback. DM me current title + target titles.
>
> Full comparison post + pricing → [link]
>
> Reply with your worst auto-apply story for a guaranteed beta slot.

## Image card prompts

- Card 1: ATS comparison table (the data above)
- Card 2: Workday wizard pain points (annotated screenshot)
- Card 3: Pricing table (us vs LazyApply)
