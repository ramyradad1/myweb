---
slug: trend-micro-partner-portal-breach
title: "Trend Micro Partner Breach: Reset Passwords"
metaDescription: "Attackers used the NemesIIS flaw to steal Trend Micro partner portal data including passwords. Partners should reset and enable two-step login."
category: security-privacy
tags:
  - trend-micro
  - data-breach
  - portal
  - security
hero: /images/articles/trend-micro-partner-portal-breach-hero.jpg
heroCredit: "Photo: Data security privacy lock password (41237924492).jpg (CC BY 2.0), via Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Data_security_privacy_lock_password_(41237924492).jpg"
heroAlt: "Close view of cables at the rear of a server rack"
author: Ramy Radad
date: 2026-12-16
lastUpdated: 2026-12-16
---

<!-- Alternate title: NemesIIS Hits Trend Micro Partner Portal -->

If you use Trend Micro's partner portal, reset your password today and enable two-step verification, because attackers stole partner names, emails, usernames and login passwords through the NemesIIS flaw. This is the short answer from Technify, by Ramy Radad, based on sources opened December 16, 2026.

Trend Micro confirmed a data breach after threat actors exploited CVE-2026-142748, the ASP.NET Framework flaw known as NemesIIS, to access a resource server located in Japan. Dozens of US government entities were also hit through the same flaw. The table below sums up the incident.

| Question | Answer |
|---|---|
| Flaw used | CVE-2026-142748, NemesIIS, CVSS 9.8 |
| Patched by Microsoft | December 8, 2026 |
| Data stolen | Partner first and last names, company names, emails, usernames, login passwords |
| Server | Trend Micro resource server in Japan |
| Wider impact | 96 organisations targeted in one report, including US government bodies |

## What happened, and why does it matter to partners?

Attackers exploited a critical Microsoft IIS vulnerability that allows unauthenticated remote code execution on servers running the ASP.NET Framework. The flaw was patched on December 8, 2026, discovered by a Searchlight Cyber researcher with assistance from AI models, and exploitation began within hours of disclosure, deploying web shells, cryptocurrency miners, and ransomware.

Trend Micro's partner portal data, including login passwords, was stolen from a resource server in Japan. For partners, the risk is practical and immediate: stolen usernames and passwords get tried against the portal itself, against email, and against every other service where the same password was reused. Partner portals also reveal commercial relationships, company names, and contact details that make convincing phishing possible, the same raw material behind the forged-email campaigns in our [SoftSeal Microsoft 365 report](/articles/softseal-microsoft-365-spoofing). A security vendor being breached through an unpatched server flaw is not irony to enjoy; it is evidence of exploitation speed. When a flaw is weaponised within hours and a self-spreading worm now automates attacks, the gap between patch release and patch installation is the whole ballgame. Huntress reported 1,579 compromised IIS servers across 1,437 organisations as of December 14, while other reports suggest compromised servers may exceed 3,200, and one report counted 96 organisations targeted including 44 US local government bodies, 10 state entities, and 10 federal agencies. CISA mandated federal agencies address the flaw by December 13.


![Data security privacy lock password (41237924492).jpg](/images/articles/trend-micro-partner-portal-breach-inline-1.jpg)

*Photo: Data security privacy lock password (41237924492).jpg (CC BY 2.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3AData_security_privacy_lock_password_%2841237924492%29.jpg).*

## What should partners and IIS owners do today?

Partners: reset portal passwords, enable two-step verification, and change any other account sharing that password, starting with email. IIS owners: confirm the December .NET Framework and Windows updates plus the December 10 IIS out-of-band update are installed and servers restarted, then hunt for web shells and rotate ASP.NET machine keys on servers patched late.

Partners should also warn staff to expect phishing that uses real names, company names, and portal context, and to verify unexpected Trend Micro messages through a known address rather than links in the message. Check sign-in history where the portal offers it, and review which staff hold portal accounts at all; dormant accounts with old passwords are free entry. For account hygiene, [how to secure your Google account](/articles/how-to-secure-your-google-account-2026) covers passkeys and two-step setup, and [how to check if your email was in a data breach](/articles/how-to-check-if-your-email-was-in-a-data-breach) helps staff check wider exposure. IIS owners have the heavier list: each CVE needs its own update, although the December 10 update is cumulative with the NemesIIS fix; hunt for web shells and the hidden admin account named in December guidance, and rotate machine keys where patching was late, because keys stolen before patching keep working after it. Our earlier [NemesIIS guide](/articles/nemesiis-iis-flaw-what-to-do) covers the server-side sequence, and the [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) puts it in routine.

Example scenario (illustrative, not a real case): a reseller resets six partner accounts, enables two-step verification, finds one shared login used by three staff, and replaces it with named accounts. The breach forced the reset; the shared-login fix is the lasting gain.

## What does this teach about patch speed?

That disclosure day is now attack day. Exploitation within hours, a worm automating spread, and a security vendor among the victims together say that monthly patch rhythms are too slow for internet-facing servers when a critical flaw drops.

The workable standard for small teams is narrow and achievable: know which servers face the internet, subscribe to vendor and CISA alerts for the platforms you run, patch critical internet-facing flaws within days, and verify installation from the server rather than the ticket. Keep partner and supplier portals in the same inventory, with named accounts and two-step verification, because your exposure includes their breaches. None of this requires a security department. It requires treating a 9.8 unauthenticated flaw on a public server as a same-week job with an owner, every time, including the week before the holidays, which is precisely when attackers hope you will not.

Keep a supplier-portal register from this incident onward: every vendor portal your staff use, who holds accounts, whether two-step verification is on, and when passwords were last reset. Breaches at suppliers are now a routine route into small firms, and the register turns each announcement into a lookup instead of a memory test. Review it quarterly, remove accounts for leavers the same week they leave, and ban shared logins outright, because a shared account makes every reset a negotiation and every audit meaningless. Ask key suppliers how they protect portal data and how quickly they notify partners; keep the answers on file. Train staff that a breach notice naming real colleagues and companies is exactly the material phishing uses, so verification habits matter more in the weeks after an announcement, not less. Record what you reset and when, so the next incident starts from evidence. None of this needs a security team; it needs an owner, a list, and the discipline to treat supplier accounts with the same seriousness as your own systems, because attackers already treat them that way.

Schedule a second check one week after the resets: portal sign-in history, phishing reports from staff, and confirmation that dormant accounts stayed removed, with the incident record closed by findings and dates. Stolen partner details are often used after the headlines fade, and the second look catches that misuse early. Put the date in the calendar now, while ownership is clear.

A final word on evidence: keep the screenshots, version screens, log extracts, and reset confirmations from this work in one dated folder, however small your team is. When a customer, insurer, or auditor later asks what you did about a named December flaw, that folder is the answer, and reconstructing it from memory months later never convinces anyone. It also makes the next incident faster, because the new responder inherits facts instead of folklore. Good security work that leaves no record still protects you, but it cannot prove it, and proof is increasingly part of the job for firms of every size. Ten minutes of filing at the end of the incident is the cheapest credibility you will ever buy, and it turns urgent patching from a private scramble into a visible, repeatable habit that leadership can fund with confidence.

Tell the people affected what you did, in plain language and without minimising. Staff and partners who hear clearly what happened, what changed, and what to watch for become part of the defence; people left to rumour fill the gap with worse stories and weaker habits. One honest paragraph, sent once, with a named contact for questions, is enough. It also sets the expectation that the next notice will be equally direct, which is how security communication earns the attention it needs when minutes matter.


![31337 h4x0r.jpg](/images/articles/trend-micro-partner-portal-breach-inline-2.jpg)

*Photo: 31337 h4x0r.jpg (CC BY-SA 3.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3A31337_h4x0r.jpg).*

## FAQ

### What data was stolen from Trend Micro?

Partner portal customer information including first and last names, company names, email addresses, usernames, and login passwords, taken from a resource server in Japan after exploitation of CVE-2026-142748, per December 16, 2026 reporting of Trend Micro's confirmation.

### I am a Trend Micro partner. What do I do first?

Reset your portal password today, enable two-step verification, and change any other account using the same password, starting with email. Warn staff about phishing using real partner details, review portal accounts, and remove dormant or shared logins.

### I run IIS. Am I still at risk after patching?

Patching closes the flaw, but servers patched late may already carry web shells or stolen machine keys. Confirm December updates and the December 10 IIS out-of-band update are installed with restarts done, hunt for web shells and hidden admin accounts, and rotate ASP.NET machine keys.

### How widespread is NemesIIS exploitation?

Huntress reported 1,579 compromised IIS servers across 1,437 organisations as of December 14, 2026, with other reports suggesting more than 3,200 compromised servers. One report counted 96 organisations targeted, including US local, state, and federal bodies. Counts differ by observer and date.

## How we checked

We opened December 16, 2026 reporting on the Trend Micro breach and NemesIIS exploitation on December 16, 2026, and took data types, server location, counts, and patch dates from it, labelling counts by source. Whether stolen passwords were hashed was not stated in the material opened and is not claimed here. Internal links were checked live on December 16, 2026.

## Sources

1. Compliance Amsterdam, "Trend Micro and US government agencies hit by Microsoft NemesIIS vulnerability", December 16, 2026, opened December 16, 2026. https://compliance.amsterdam/news/20261216-trend-micro-and-us-government-agencies-hit-by-microsoft-nemesiis.html
2. SecureCyberVM, "Daily Threat Briefing: 16 December 2026", December 16, 2026, opened December 16, 2026. https://securecybervm.com/daily-threat-briefing-2026-12-16/

## Read next

- [NemesIIS IIS flaw: what to do](/articles/nemesiis-iis-flaw-what-to-do)
- [SoftSeal: forged email passed every check](/articles/softseal-microsoft-365-spoofing)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
