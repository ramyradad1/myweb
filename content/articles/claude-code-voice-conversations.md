---
slug: claude-code-voice-conversations
title: "Claude Code Voice: Talk to Your Agent"
metaDescription: "Anthropic added voice conversations and an eval builder to Claude Code in December 2026. Who gets it, and how to use it safely."
category: technology
tags:
  - claude
  - ai
  - coding
  - voice
hero: /images/articles/claude-code-voice-conversations-hero.jpg
heroCredit: "Photo: Bardufoss Lufthavn Airport Norway UTSTILLING Avinor teknisk utstyr kommunikasjon NORSK MANUELL TELEFONAPPARAT AUTOMATTELEFON nummerskive Norwegian desk telephones rotary dial 1950s - 2022-05-13 - 2022-05-13 IMG 9538.jpg (CC BY-SA 4.0), via Wikimedia Commons. https://commons.wikimedia.org/wiki/File%3ABardufoss_Lufthavn_Airport_Norway_UTSTILLING_Avinor_teknisk_utstyr_kommunikasjon_NORSK_MANUELL_TELEFONAPPARAT_AUTOMATTELEFON_nummerskive_Norwegian_desk_telephones_rotary_dial_1950s_-_2022-05-13_-_2022-05-13_IMG_9538.jpg"
heroAlt: "Open laptop beside a coffee cup on a wooden desk"
author: Ramy Radad
date: 2026-12-16
lastUpdated: 2026-12-16
---

<!-- Alternate title: Talk to Claude Code: Voice Mode Guide -->

Anthropic added voice conversations to Claude Code, so you can press a button, talk through what to build or change, and hear the answer read back. This is the short answer from Technify, by Ramy Radad, based on sources opened December 16, 2026, covering who gets it and how to use it well.

Voice conversations are in beta for Pro, Max, Ultra and Team plans on desktop and web. The same December release wave added an eval builder that turns past pull requests into code-review tests, and a Broadcast mode that hides on-screen emails, IPs, billing and API keys. The table below sums up the changes.

| Feature | What it does | Availability as reported |
|---|---|---|
| Voice conversations | Talk to Claude Code, hear answers, instructions pass to your session | Beta, Pro, Max, Ultra, Team, desktop and web |
| Eval builder | Turns past PRs into a code-review eval, shows caught and missed bugs | Released December 15, 2026 |
| Broadcast mode | Hides on-screen emails, IPs, billing, API keys | Beta in desktop app |

## How does voice mode actually work?

Press the sound-wave button and talk through what you want to build or change. Claude answers out loud and passes the instruction to your session, so the conversation and the coding work stay connected rather than living in separate tools.

The value is not novelty; it is bandwidth at the planning stage. Describing a feature, a bug's history, or a refactoring goal is often faster spoken than typed, especially the context around the request: what you tried, what must not break, which users complain. Voice also suits reviewing work away from the keyboard, walking through a plan before sitting down to approve diffs. The limits are equally clear. Code, file paths, error messages, and precise names still belong in text, where they can be read exactly; a spoken instruction that mangles a function name costs more time than typing it. Treat voice as the briefing layer and text as the precision layer: talk through intent, then confirm the written plan and diffs on screen before anything merges. That division also protects quality, because the review step stays visual and deliberate. Teams adopting AI coding tools should pair this with the data checks in our [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams).


![Programmer at work (Unsplash).jpg](/images/articles/claude-code-voice-conversations-inline-1.jpg)

*Photo: Programmer at work (Unsplash).jpg (CC0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3AProgrammer_at_work_%28Unsplash%29.jpg).*

## What is the eval builder, and why does it matter more?

The eval builder turns past pull requests into a code-review eval: it runs code review on PRs with known bugs and shows which bugs were caught and which were missed. In plain words, it tests the reviewer before you trust the reviewer.

That matters because AI code review is only useful if its catch rate on your codebase is known. Every team has a history of merged bugs that review should have caught; replaying those PRs measures whether the tool would have caught them, on your code, with your patterns, rather than on a vendor benchmark. Missed-bug lists are the valuable output, because they show the classes of error still needing human attention. Run the eval before widening automated review, re-run it after model or prompt changes, and keep the results with your engineering records. The same measurement habit applies to the decision models covered in our [Gemini Decision 2 guide](/articles/gemini-decision-2-nemotron-decision): probabilities and catch rates, measured on your own cases, beat headline claims. Broadcast mode completes the picture for teams that demo or record their work, hiding emails, IPs, billing details, and API keys on screen, which removes a whole class of accidental disclosure from screenshots and streams. None of these features removes the need for human review; together they make the human review better aimed.

Example scenario (illustrative, not a real case): a two-person team talks through a billing fix by voice, confirms the written plan, lets automated review run, and checks its eval score on last quarter's bug-fix PRs before trusting its all-clear. The voice saved typing; the eval saved false confidence.

## How should you use these features safely?

Keep secrets out of voice and screen, verify diffs visually, and measure review quality before relying on it. Voice transcripts, like prompts, may be processed by the provider, so customer data, credentials, and unreleased business details do not belong in spoken briefings.

Practical guardrails: use Broadcast mode whenever you record, stream, or screenshot; never read API keys or passwords aloud; confirm file paths and identifiers in text; require human approval before merges, whatever the automated review says; and re-run the eval builder when models change, because catch rates move. Check your plan's data terms, especially on Team plans where one person's convenience becomes everyone's exposure. For the account layer, [how to secure your Google account](/articles/how-to-secure-your-google-account-2026) covers passkeys and two-step verification for the identities behind your tools, and the [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers access control around them. December's coding-agent releases, including open-source entrants, mean teams now choose among several capable tools; the differentiator is increasingly the measurement and safety wrapping, not raw generation. Voice plus evals plus broadcast hiding is Anthropic's version of that wrapping, and it is a sensible direction.

A sensible first week with any new AI tool looks the same: pick one real workflow, run it in parallel with the old way, and compare results on cases you already understand. For decision models that means shadow routing before live routing; for voice coding it means briefing by voice while still typing the precise parts and reviewing every diff. Parallel running feels slow for five days and saves the month of confusion that follows a blind switch. Write down what improved, what got worse, and what surprised you, because that record is what turns a trial into a decision the whole team can defend. Tools released in December will be updated, repriced, and partly replaced within quarters; the evaluation habit you build around them is the durable asset, and it transfers to whatever ships next. Teams that measure adopt well; teams that chase announcements accumulate subscriptions. The difference is rarely budget. It is the discipline to test on your own work before trusting anyone else's benchmark, including the impressive ones quoted in launch posts.

Tell the team what you are testing and why, in one short message, before the trial starts. People who understand the experiment report problems honestly; people who discover a new tool mid-workflow route around it quietly and the trial measures resistance instead of value. Name the workflow, the week it runs, how success will be judged, and where to send complaints. That small announcement costs minutes and buys clean evidence, which is the whole point of testing before adopting.

Start with one recurring task, such as the weekly bug triage or a routine feature pattern, and use voice only for the briefing while keeping every precise detail in text. A narrow, repeated use shows quickly whether speaking actually saves time in your workflow or merely feels modern. Expand only where the evidence from your own week says it helped, and keep the written review gate exactly where it was.

Review the transcript after your first few voice sessions, not just the code. Misheard names, dropped conditions, and vague verbs hide there, and seeing them once teaches you how to brief clearly the next time. Five minutes of transcript review is the fastest training either of you will get.


![Astra Recording Studio LLC.jpg](/images/articles/claude-code-voice-conversations-inline-2.jpg)

*Photo: Astra Recording Studio LLC.jpg (CC BY-SA 4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3AAstra_Recording_Studio_LLC.jpg).*

## FAQ

### Who can use Claude Code voice conversations?

Voice conversations are in beta for Pro, Max, Ultra and Team plans on desktop and web, per December 2026 reporting. Press the sound-wave button, talk through what to build or change, and Claude answers out loud while passing instructions to your session. Availability beyond those plans was not stated in reporting opened.

### What does the eval builder do?

It turns past pull requests into a code-review eval, runs code review on PRs with known bugs, and shows which bugs were caught and missed. That measures automated review quality on your own codebase before you rely on it, and should be re-run after model or prompt changes.

### What is Broadcast mode?

A beta feature in the desktop app that hides on-screen emails, IPs, billing details, and API keys. It reduces accidental disclosure in screenshots, recordings, and streams. It does not replace keeping secrets out of prompts and voice briefings in the first place.

### Should voice replace typing instructions?

No. Voice suits briefing and planning, where context is long and precision is forgiving. Code, paths, identifiers, and error messages belong in text, and diffs should always be confirmed visually before merging. Use voice for intent, text for precision, and human approval as the gate.

## How we checked

We opened December 16, 2026 AI briefings covering Anthropic's December 15, 2026 Claude Code announcements on December 16, 2026, and took feature descriptions and plan availability from them. We did not test voice mode ourselves. Internal links were checked live on December 16, 2026.

## Sources

1. X News English Topic Brief, December 16, 2026, opened December 16, 2026. https://xnews.0xenzyme.dev/en/English-Topics/2026-12-16-en-topic-brief/
2. Atlasnote AI Daily, December 16, 2026, opened December 16, 2026. https://atlasnote.ai/en/brief/2026-12-16-daily

## Read next

- [Gemini Decision 2 and Nemotron: AI that scores options](/articles/gemini-decision-2-nemotron-decision)
- [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
