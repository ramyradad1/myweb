---
slug: gemini-decision-2-nemotron-decision
title: "Gemini Decision 2: AI That Scores Options"
metaDescription: "Google released Gemini Decision 2 and NVIDIA open-sourced Nemotron 3.5 Decision on December 15, 2026. What decision models do for agents."
category: technology
tags:
  - gemini
  - nvidia
  - ai
  - models
hero: /images/articles/gemini-decision-2-nemotron-decision-hero.jpg
heroCredit: "Photo: Extron DMP 128 - board - Microchip 24LC512-9701.jpg (CC BY-SA 4.0), via Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Extron_DMP_128_-_board_-_Microchip_24LC512-9701.jpg"
heroAlt: "Open laptop beside a coffee cup on a wooden desk"
author: Ramy Radad
date: 2026-12-16
lastUpdated: 2026-12-16
---

<!-- Alternate title: Decision Models Explained: Gemini and NVIDIA -->

Google and NVIDIA both released decision models on December 15, 2026 that return probabilities over your options in a single pass, instead of generating text. This is the short answer from Technify, by Ramy Radad, based on sources opened December 16, 2026, covering what that means for AI agents.

Google introduced Gemini Decision 2 through the Decisions API in AI Studio, citing 120 to 170 millisecond latency, a 13-point gain over Decision 1 on the Artificial Analysis Decision Index, stronger 256K context and multimodal judgment, and unchanged pricing of 0.10 dollars per million input tokens with free output. NVIDIA open-sourced the 8B Nemotron 3.5 Decision the same day. The table below compares them as reported.

| Item | Gemini Decision 2 | Nemotron 3.5 Decision |
|---|---|---|
| Maker | Google DeepMind | NVIDIA |
| Access | Decisions API in AI Studio | Open weights, Hugging Face |
| Size | Not stated in reporting opened | 8B parameters |
| Latency cited | 120 to 170 ms | About 18 ms median on one RTX PRO 6000 |
| Context | 256K, multimodal inputs | Not stated in reporting opened |
| Price cited | 0.10 dollars per 1M input tokens, free output | Open weights, your hardware |
| Decision Index | 79, tied first, up 13 points | Not stated in reporting opened |

## What is a decision model, in plain words?

A decision model scores options you supply and returns probabilities, rather than writing an answer. Give it a support ticket and four queues, and it returns the likelihood each queue is right, in one forward pass, without generating text token by token.

That sounds narrow until you count how much of an AI agent's work is choosing: routing requests, checking whether an action is safe, prioritising tickets, grading content, reranking search results, and triaging compliance cases. Generative models do those jobs slowly and expensively because they produce paragraphs where a probability would do, and their answers need parsing before software can act on them. A decision model returns numbers software can threshold directly: route automatically above 90 percent confidence, send to a human between 60 and 90, reject below. Latency is the other half of the story. At 120 to 170 milliseconds, or about 18 milliseconds median for NVIDIA's open model on suitable hardware, decisions fit inside interactive products and high-volume pipelines where a multi-second chat completion never could. Multimodal input up to 256K tokens means the options can be judged against long documents, images, audio, video, and PDFs in the same call. For teams already using AI tools, our [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams) covers what to check before sending business data to any model API.


![200-Qubit Starmon-Fluxonium Quantum Processor Chip.png](/images/articles/gemini-decision-2-nemotron-decision-inline-1.jpg)

*Photo: 200-Qubit Starmon-Fluxonium Quantum Processor Chip.png (CC BY 4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3A200-Qubit_Starmon-Fluxonium_Quantum_Processor_Chip.png).*

## Which one should a small team try first?

Try Gemini Decision 2 first if you want an API today with no hardware, and Nemotron 3.5 Decision if you need open weights, on-premise control, or the lowest latency. The honest answer depends on where your data may go and how many decisions you make.

The API route removes infrastructure: sign up, send options, read probabilities, and pay per input token at the cited rate with free output. That suits prototypes and moderate volumes, and the Decision Index score of 79, tied for first, suggests strong judgment quality, though index scores are the maker's chosen yardstick and your own test cases matter more. The open route suits regulated data, offline deployment, and very high volumes, with weights in NVFP4 and BF16 and deployment through NIM, vLLM, SGLang, llama.cpp, and major clouds as reported. Its cited median latency assumes a specific high-end GPU, so measure on your hardware before promising response times. Either way, build a small evaluation set from your real tickets or documents, with known correct answers, and measure accuracy at the confidence thresholds you would actually use. A model that is right 95 percent of the time at high confidence and honest about the rest is worth more than a headline score. For the account and access side, [how to secure your Google account](/articles/how-to-secure-your-google-account-2026) covers protecting the identity behind your AI Studio keys.

Example scenario (illustrative, not a real case): a small support team routes tickets with a decision model, auto-assigning above 90 percent confidence and queuing the rest for a human. Response time falls, misroutes become measurable, and the threshold, not a prompt, becomes the control they tune.

## What should you watch before relying on either?

Watch calibration, drift, and data handling. Probabilities are only useful if 90 percent confidence is right about 90 percent of the time on your data, and that must be measured, not assumed from a benchmark.

Log decisions with their probabilities and outcomes from day one, review a sample weekly, and re-test when your tickets, documents, or policies change, because decision quality drifts with the world it judges. Keep a human path for low-confidence and high-stakes cases; a routing error is an annoyance, a compliance triage error is a liability. Check where inputs are processed and retained under each provider's terms, especially with customer data, and prefer open weights on your own hardware when the answer is uncomfortable. December's wider AI releases, from coding agents to music models, point the same direction: specialised models for specialised jobs, with general chat as the interface rather than the engine. Decision models are the clearest example yet, and for agent builders they may be the most useful release of the month. Our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers the access controls that should surround any of these tools.

A sensible first week with any new AI tool looks the same: pick one real workflow, run it in parallel with the old way, and compare results on cases you already understand. For decision models that means shadow routing before live routing; for voice coding it means briefing by voice while still typing the precise parts and reviewing every diff. Parallel running feels slow for five days and saves the month of confusion that follows a blind switch. Write down what improved, what got worse, and what surprised you, because that record is what turns a trial into a decision the whole team can defend. Tools released in December will be updated, repriced, and partly replaced within quarters; the evaluation habit you build around them is the durable asset, and it transfers to whatever ships next. Teams that measure adopt well; teams that chase announcements accumulate subscriptions. The difference is rarely budget. It is the discipline to test on your own work before trusting anyone else's benchmark, including the impressive ones quoted in launch posts.

Tell the team what you are testing and why, in one short message, before the trial starts. People who understand the experiment report problems honestly; people who discover a new tool mid-workflow route around it quietly and the trial measures resistance instead of value. Name the workflow, the week it runs, how success will be judged, and where to send complaints. That small announcement costs minutes and buys clean evidence, which is the whole point of testing before adopting.

Start with the decision you make most often, not the most impressive one. Volume is where millisecond latency and per-token pricing actually show up in the monthly bill, and where a measured accuracy gain compounds into hours saved. Rare, high-stakes decisions belong with humans longer, whatever the model scores.


![Extron DMP 128 - board - Microchip 24LC512-9701.jpg](/images/articles/gemini-decision-2-nemotron-decision-inline-2.jpg)

*Photo: Extron DMP 128 - board - Microchip 24LC512-9701.jpg (CC BY-SA 4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3AExtron_DMP_128_-_board_-_Microchip_24LC512-9701.jpg).*

## FAQ

### What does Gemini Decision 2 do?

It scores options you supply and returns probabilities in a single forward pass, through the Decisions API in AI Studio. Google cites 120 to 170 millisecond latency, 256K multimodal context, a Decision Index score of 79, and pricing of 0.10 dollars per million input tokens with free output, per December 15, 2026 reporting.

### How is Nemotron 3.5 Decision different?

It is an open 8B model from NVIDIA, available on Hugging Face in NVFP4 and BF16 weights, deployable through NIM, vLLM, SGLang, llama.cpp, and major clouds, with about 18 millisecond median latency cited on one RTX PRO 6000. Open weights suit on-premise and regulated use.

### Why not just use a chat model for routing?

Chat models generate text slowly, cost more per decision, and need parsing before software can act. Decision models return probabilities directly at millisecond latency, so software can threshold them: automate high confidence, escalate the rest. For high-volume routing, triage, and grading, that is faster, cheaper, and easier to measure.

### How do I test a decision model safely?

Build an evaluation set from real cases with known answers, measure accuracy at the confidence thresholds you would use, log decisions and outcomes, and keep a human path for low-confidence or high-stakes cases. Check data processing terms before sending customer material to any API.

## How we checked

We opened December 16, 2026 AI briefings covering the December 15, 2026 Google and NVIDIA releases on December 16, 2026, and took latency, pricing, index, and deployment details from them, labelling vendor-cited figures as cited. We did not run either model ourselves. Internal links were checked live on December 16, 2026.

## Sources

1. X News English Topic Brief, December 16, 2026, opened December 16, 2026. https://xnews.0xenzyme.dev/en/English-Topics/2026-12-16-en-topic-brief/
2. Atlasnote AI Daily, December 16, 2026, opened December 16, 2026. https://atlasnote.ai/en/brief/2026-12-16-daily

## Read next

- [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams)
- [How to secure your Google account 2026](/articles/how-to-secure-your-google-account-2026)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
