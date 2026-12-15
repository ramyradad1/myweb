---
slug: softseal-microsoft-365-spoofing
title: "SoftSeal: Forged Email Passed Every Check"
metaDescription: "A Microsoft 365 flaw let attackers forge email from 101 brands passing SPF, DMARC and ARC, Guardio reported December 14, 2026. What to check now."
category: security-privacy
tags:
  - microsoft-365
  - spoofing
  - phishing
  - email-security
hero: /images/articles/softseal-microsoft-365-spoofing-hero.jpg
heroCredit: "Photo: Derrick Coetzee, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:ESnet_Network_equipment_at_NERSC.jpg)"
heroAlt: "Network equipment rack with bundled turquoise cables"
author: Ramy Radad
date: 2026-12-15
lastUpdated: 2026-12-15
---

<!-- Alternate title: Microsoft 365 SoftSeal Flaw Explained -->

Check your inbox history for brand emails from October to early December 2026 that asked you to sign in, pay, or verify, because a Microsoft 365 flaw let forgeries pass every authentication check. This is the short answer from Technify, by Ramy Radad, based on sources opened December 15, 2026, after Guardio published its research on December 14, 2026.

Attackers abused a Microsoft 365 flaw dubbed SoftSeal to send phishing email impersonating 101 well-known brands, including GitHub, Cisco, Accenture, Hilton, American Airlines and UBS, and the messages passed SPF, DMARC and ARC checks, landing in inboxes with no warning. Microsoft deployed an out-of-band fix on December 6, 2026. The table below sums up the campaign.

| Question | Answer |
|---|---|
| Campaign | October 2026 to December 6, 2026 |
| Brands forged | 101, including GitHub, Cisco, Hilton, UBS |
| Volume | Over 50,000 seen by Guardio; tens of millions estimated |
| Checks passed | SPF, DMARC and ARC, with Microsoft's own seal |
| Fix | Microsoft containment rule, December 6, 2026 |
| Advisory | Microsoft ADV260002, December 10, 2026; no CVE |

## What happened, in plain words?

The attackers did not breach the brands. They opened a free Microsoft 365 account, registered disposable domains, and chained four standard Microsoft 365 features together so that Microsoft's own servers vouched for the forged mail.

First, they linked their own mail server through an inbound connector, which Microsoft trusted without checking who owned the sender domain, treating the traffic as internal. Second, they added a forged header with an IP address copied from the target brand's SPF record, tricking Enhanced Filtering into marking the email spf=pass. Third, Microsoft cryptographically signed that fake verdict with its ARC seal and forwarded the email through its shared outbound servers. Fourth, receiving systems such as Gmail saw mail coming from Microsoft with a valid Microsoft seal, and because the brand's SPF record authorizes Microsoft 365, SPF and DMARC passed. Guardio says any domain whose SPF record includes spf.protection.outlook.com could be spoofed this way, affecting roughly 1 in 6 of the world's top 10,000 domains. The attackers also stripped headers, leaving only two hops in delivered messages, which made the forgeries harder to trace after the fact.

Guardio tracked the campaign from October 2026, saw over 50,000 of the emails in its own visibility over two months, and estimates the campaign reached over 10 million users, with tens of millions of emails sent. In its final 30 days the campaign accelerated to over 40,000 emails across 76 brands. Guardio disclosed responsibly on November 9, Microsoft confirmed the flaw on December 5, pushed an immediate out-of-band fix ahead of its regular Patch Tuesday cycle, and by December 6 the campaign had gone silent. Microsoft documented the issue in advisory ADV260002 on December 10, describing a technique that could allow an attacker to send email from an attacker-controlled tenant that appears to come from a domain the attacker does not own. It deployed a containment rule worldwide in Microsoft Defender for Office 365 that makes mail matching the pattern fail authentication, took action against the attacker tenants, and continues to monitor for variations.

## Why does this matter for your business?

Because it breaks the advice everyone gives. Check the sender address, look for authentication warnings, trust mail that passes DMARC: SoftSeal forgeries satisfied all of it, arriving from real brand addresses with passing checks and no warning.

For staff training, that means the remaining defence is behaviour, not inspection. A message asking you to sign in, reset a password, approve a payment, or open an attachment should be verified through a channel you open yourself, whatever the headers say. That was always the safest habit; SoftSeal is the proof that header inspection alone cannot carry the weight. For domain owners, the lesson is sharper. Brands that had properly configured email authentication were forged anyway, because the flaw sat in Microsoft's handling, not in their records. If your domain authorizes Microsoft 365 in its SPF record, your brand was in the spoofable set during the campaign window, whether or not Guardio saw your name among the 101.

Example scenario (illustrative, not a real case): an accounts clerk receives a Hilton invoice email in November that passes every check, pays through the link, and only questions it when the real invoice arrives. The fix after the fact is not blame; it is a payment process that verifies bank details by phone for any change, and a rule that sign-in and payment links in email are never followed directly. Our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers those process basics, and [how to check if your email was in a data breach](/articles/how-to-check-if-your-email-was-in-a-data-breach) covers the other side of email risk.

## What should you check today?

Microsoft says customers need to take no action to receive the fix, and do not need to change Enhanced Filtering for Connectors. The work that remains is retrospective: find SoftSeal mail that already landed, and check whether anyone acted on it.

Search mailboxes and mail logs for messages from major brands received between October 2026 and December 6, 2026 that asked for sign-in, payment, or verification, especially where headers show only two hops or an ARC seal from Microsoft vouching for an SPF pass. Ask staff directly whether they clicked, signed in, or paid in response to brand email in that window; a quiet amnesty gets better answers than an audit. Where credentials were entered, change passwords from a clean device and revoke sessions. Where payments were made, contact the bank immediately and review payee details. Review your own inbound connector and mail-flow configuration while you are there, because Microsoft's advisory ties the technique to certain inbound connector configurations, and knowing your setup is part of closing the incident.

Then update the training. Tell staff plainly that forged email passed SPF, DMARC and ARC for two months, that the fix is deployed, and that the habit that protects them is verifying requests through channels they open themselves. Keep the message short and specific, with the brand names they actually receive mail from. If your business sends mail through Microsoft 365, confirm your SPF, DKIM and DMARC records are correct anyway; they did not cause SoftSeal, and they still stop ordinary spoofing every day. The [Exchange OWA zero-day guide](/articles/exchange-owa-zero-day-mitigation) covers the separate on-premises Exchange flaw from the same month, for teams running their own servers.

For teams that send high-value email, such as invoices, payment instructions, or account notices, SoftSeal is also a prompt to give customers a verification path that does not depend on email at all. Publish the phone number and portal address customers should use, state plainly that bank details never change by email, and repeat it on invoices and statements. Attackers forge the brands customers trust; a verification habit attached to the brand itself is harder to forge than any header. Review the wording after this incident, while the lesson is fresh, and make sure support staff know the script for a customer who received a convincing forgery in the campaign window.

## FAQ

### Is SoftSeal fixed?

Yes, according to Microsoft and Guardio. Microsoft confirmed the flaw on December 5, 2026, deployed an out-of-band containment rule worldwide in Defender for Office 365 on December 6, took action against attacker tenants, and published advisory ADV260002 on December 10. The campaign went silent by December 6. There is no CVE.

### Do we need to change any settings?

Microsoft says customers need to take no action to receive the protections and do not need to change Enhanced Filtering for Connectors. The remaining work is retrospective: search October to early December mail for brand forgeries, ask staff whether they acted, and rotate credentials or chase payments where they did.

### Which brands were forged?

Guardio counted 101 brands, naming GitHub, Cisco, Accenture, Hilton, American Airlines and UBS among them. Any domain whose SPF record includes spf.protection.outlook.com could be spoofed this way, roughly 1 in 6 of the world's top 10,000 domains, so absence from the named list is not proof your brand was safe.

### How many emails were sent?

Guardio saw over 50,000 in its own visibility over two months, estimates the campaign reached over 10 million users, and describes tens of millions of fully authenticated emails. Those are Guardio's estimates from its visibility, not a counted total, and should be read as scale, not precision.

## How we checked

We opened Guardio Labs research published December 14, 2026 and security reporting of the same date on December 15, 2026, and took the mechanism, timeline, brand count, and fix from them, with Microsoft advisory ADV260002 of December 10, 2026 as the underlying vendor source. Volume figures are Guardio estimates and are labelled as such. Internal links were checked live on December 15, 2026.

## Sources

1. Guardio Labs, "SoftSeal: Microsoft 365 flaw let phishers forge brands", December 14, 2026, opened December 15, 2026. https://guard.io/labs/softseal---microsoft-365-flaw-let-attackers-forge-emails-from-major-brands
2. BreachNews, "SoftSeal Microsoft 365 Flaw Spoofed 101 Brands in Phishing", December 14, 2026, opened December 15, 2026. https://breachnews.com/cyber-attacks/microsoft-365-softseal-spoofing-flaw-101-brands/

## Read next

- [Exchange OWA zero-day: apply the mitigation](/articles/exchange-owa-zero-day-mitigation)
- [How to check if your email was in a data breach](/articles/how-to-check-if-your-email-was-in-a-data-breach)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
