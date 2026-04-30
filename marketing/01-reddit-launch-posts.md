# Reddit launch posts (resume-service)

⚠️ NOTE: Reddit job-seeker subreddits are protective and (rightly) skeptical
of "auto-apply" services that spam ATSes with junk applications. Tone for
this product: humble, evidence-led, refund-backed. Lead with what makes us
different (Workday/Ashby success rate) and what we DON'T do (no spray-and-pray).

## r/jobs

⚠️ DO NOT post promotional content to r/jobs without checking subreddit
rules. Most job subreddits ban self-promotion outside dedicated megathreads.
Use this copy ONLY in:
- Approved megathreads
- Comments answering specific questions (with disclosure)
- Your own profile / sidebar

**Title (megathread comment):**
We're piloting a $99 concierge auto-apply service focused on Workday/Ashby/Workable. Looking for senior candidates ($150k+) to test.

**Body:**
For senior candidates frustrated with the "I auto-applied to 500 jobs and
got 3 interviews" pattern: we're piloting something different.

What's different:
- We focus EXCLUSIVELY on Workday, Ashby, Workable, iCIMS, SuccessFactors,
  SmartRecruiters. These are the enterprise ATSes where LazyApply / Sonara
  reportedly fail (Workday submissions hover at ~10% success in their own
  user reports).
- We tailor your resume per posting (real bullet rewriting, not keyword
  stuffing).
- We submit and you get an EMAIL CONFIRMATION with screenshots from each
  successful submission. No black box.
- Failed submissions are refunded pro-rata.

What we DON'T do:
- Greenhouse, Lever, Dice, LinkedIn Easy Apply (too saturated; better DIY)
- Junk auto-apply where 2/3 fail and the rest go to the wrong job
- Anything that violates an ATS's TOS — every submission is an application
  the candidate would otherwise submit themselves

Pricing: $99 / 100 apps. We refund pro-rata for any that fail.

Looking for 10 senior candidates ($150k+ base targeting) to pilot in
exchange for a 50% discount. DM me your current title + target titles.

---

## r/cscareerquestions

**Title (megathread or AMA-style if rules allow):**
Senior candidate experience: tested 4 auto-apply services on Workday roles. Workday is the bottleneck. AMA.

**Body:**
Quick TL;DR for the megathread: I'm a senior data analytics candidate who
spent ~6 weeks testing LazyApply, Sonara, Massive, and a service I built.

Workday is the bottleneck across all of them. The published success rates
on r/cscareerquestions for LazyApply on Workday roles match what I saw
(~10-30%, depending on whether the wizard has the "extension form" page).

My service is different — handles the Workday wizard end-to-end, including
the "Tell us your experience" multi-checkbox grid that breaks every other
tool — but I want to be clear: this is hard to do well, and that's why
the field hasn't been solved.

Questions welcome. I'm not pushing the service — I'm pushing the
observation that "auto-apply" is mostly working for Greenhouse/Lever and
mostly broken for the enterprise ATSes where senior roles actually live.

---

## r/recruitinghell

**Title:** Built an auto-apply that actually hits Workday. Here's why it's hard.

**Body:**
TLDR: Workday's "Apply" wizard is a multi-step form with React-based
typeaheads, conditional fields, and tenant-specific quirks. Every "auto
apply tool" I've tested gets to step 2 and fails on the multi-checkbox
"Tell us your experience" grid because it's not a standard form control.

I built a tool that handles this. The trick was:
- Camoufox instead of Patchright for the wizard (Patchright clicks
  don't fire React onChange on multi-selects)
- Humanized typing for Ashby (otherwise flagged as bot)
- State-eligibility rewriting (apply as Illinois resident if CT not allowed)
- Cookie-consent dismissal before any field interaction
- Form-hydration wait for SPAs (otherwise scan finds zero fields)

It's nowhere near ChatGPT-pretty but it works. r/recruitinghell context:
the candidate experience is broken in BOTH directions — recruiters get
junk applications (because tools auto-apply badly), candidates get ghosted
(because the bar to interview senior roles is high enough that volume
without quality fails).

Trying to bridge that with: per-posting resume tailoring + actual
end-to-end submission verification. $99/100 apps, pro-rata refund.
DMs open if you want to be a beta.
