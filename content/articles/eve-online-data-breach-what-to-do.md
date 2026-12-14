---
slug: eve-online-data-breach-what-to-do
title: "EVE Online Breach: What Players Must Do"
metaDescription: "EVE Online confirmed a December 2026 data breach exposing emails, usernames and some real names. Here is what was taken and what players should do now."
category: security-privacy
tags:
  - eve-online
  - data-breach
  - gaming
  - two-factor-authentication
  - phishing
hero: /images/articles/eve-online-data-breach-what-to-do-hero.jpg
heroCredit: "Photo: Derrick Coetzee, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:UPS_Power_Management_Module,_racks_with_network_cabling_in_NERSC_data_center.jpg)"
heroAlt: "Server racks with network cabling in a data center"
author: Ramy Radad
date: 2026-12-14
lastUpdated: 2026-12-14
---

<!-- Alternate title: EVE Online Hack: Emails and Names Exposed -->

Turn on two-factor authentication for your EVE Online account and your email today, and change any password you reused elsewhere. This is the short answer from Technify, by Ramy Radad, based on sources opened December 14, 2026, after developer Fenris Creations confirmed the breach on December 11, 2026.

Fenris Creations confirmed that a third party harvested player account information at scale, including email addresses, usernames, character names and, for some long-standing accounts, real names and dates of birth. Passwords and payment information were not affected, and the studio says it has found no evidence of account takeovers. The table below sums up what was taken.

| Question | Answer |
|---|---|
| Taken | Emails, usernames, character names; some real names and birth dates |
| Most at risk | Accounts created before June 2019 |
| Not taken | Passwords, payment information, characters, in-game assets |
| Intrusion window | Began December 5, 2026, undetected for four days |
| Confirmed | Fenris Creations security update, December 11, 2026 |
| Do now | Two-factor authentication on EVE and email; change reused passwords |

## What happened, in plain words?

A third party obtained an internal credential for Fenris Creations' login service from one of its websites and used it to collect account information at scale. The intrusion began on Saturday, December 5, 2026 and went undetected for four days, until the studio closed the vulnerability and replaced the credential across its systems.

That sequence matters for how you judge the risk. This was not a password database leak, and Fenris says passwords, payment information, characters and in-game assets were not affected. It was an identity leak: the data links who you are to which characters you play. Fenris warned that because the data was taken together, someone could work out which characters are yours by connecting them through your email address. For a game where anonymity, alternate characters, and corporation politics are part of daily life, that link is the sensitive part, even without a single password in the haul. Accounts created before June 2019 are the most likely to carry real-world identifiers such as full names and dates of birth, so long-standing players should treat this as personal, not just gaming, exposure.

Fenris says it has added further protections, blocked the accounts and network addresses involved, and begun a full review of its systems. It has started notifying the Icelandic Data Protection Authority, the regulator it answers to under Iceland's GDPR-equivalent data protection law. It also says it has found no evidence that the stolen data has been published, and that it will notify players if it learns otherwise. Affected players should already have received a notification email confirming their account was hit. If you play and no email arrived, check your spam folder and the address on the account before assuming you were spared, because an old email address on a pre-2019 account is exactly the kind that goes unread.

## Why does this matter beyond one game?

Because it is the second major MMO data breach in under a month, and the pattern is the same: login services are the target. The breach follows a similar incident at Jagex, which took RuneScape's login servers offline last month after a breach that may have exposed players' email addresses, hashed passwords and authenticator tokens.

For players, the practical risk is phishing that knows your name. Fenris warned players to be wary of anyone who uses their character names or real name to seem trustworthy, and to avoid clicking login links in emails or messages. That warning is the whole game now. A message that greets you by your real name, names your main character, and links to a login page that looks right is far more convincing than generic spam, and it needs no password from the breach to work, because you would type the password yourself. The same data helps attackers guess or reset accounts elsewhere, especially where a date of birth is a security question or where the same email and a reused password protect something more valuable than a spaceship.

Example scenario (illustrative, not a real case): a player with a 2015 account gets a message naming their character and offering compensation for the breach, with a login link. The safe move is to ignore the link, open the official site or launcher directly, and check there. Compensation offers, security warnings, and account verification requests that arrive by email or direct message after a breach should all be treated as hostile until proven otherwise through a channel you opened yourself. Our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers the same habits for work accounts, and the [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams) covers what to share where.

## What should you do today?

Turn on two-factor authentication for both your EVE account and your email address, change any password you reused elsewhere, and do not click login links in emails or messages. That is Fenris Creations' own advice to players, and it is the right order of operations.

Start with email, because email resets everything else. If the address on your EVE account uses a password you have used on any other site, change it, and turn on two-factor authentication there first. Then do the same for the EVE account itself. If your EVE password is unique and two-factor authentication is already on, your remaining risk is mainly social: people connecting your characters to your real name, and targeted phishing. Decide now how you will handle a message that knows both. The answer is always the same: do not engage through the message, go to the official site yourself, and report it through official channels.

Next, check where else the exposed combination matters. A full name plus date of birth plus email is enough to attempt account recovery at weaker services, so review banking, shopping, and social accounts that use that email, especially any where the date of birth is a recovery factor. Where a service lets you replace security questions with random answers stored in a password manager, do it. If you are not sure whether a VPN helps with any of this, [what is a VPN and do you need one](/articles/what-is-a-vpn-do-you-need-one) explains where it fits: it protects traffic on untrusted networks, and it does nothing about data a company already lost. That distinction saves money and false confidence in equal measure.

One more habit is worth building from this, because breaches like it are now routine. Keep a short list of the accounts that matter most, your email, your bank, and any game or store account holding payment details or years of progress, and make sure each one has a unique password and two-factor authentication. Review that list twice a year and after any breach notice that names you. Delete accounts you no longer use, since every dormant account is identity data sitting in someone else's database, waiting for their bad week. Where a service lets you use a different email alias per account, do it, so a leak at one company cannot be matched neatly against your accounts elsewhere. None of this needs new software or a paid plan. It needs an hour, a password manager, and the decision that your identity is worth the same care as the assets it unlocks.

## FAQ

### Was my EVE Online password stolen?

No, according to Fenris Creations. Passwords, payment information, characters and in-game assets were not affected, and the studio says it has found no evidence of account takeovers. Change your password anyway if you reused it anywhere else, because the exposed email and identity data make reused passwords easier to attack.

### Which accounts are most at risk?

Accounts created before June 2019 are the most likely to carry real-world identifiers, including full names and dates of birth, Fenris said. Most accounts had email addresses, usernames and character names taken. Affected players should already have received a notification email, so check the address on the account, including spam folders.

### Has the stolen data been published?

Fenris says it has found no evidence that the stolen data has been published, and that it will notify players if it learns otherwise. Treat that as the position on December 11, 2026, not a guarantee. The phishing risk exists whether or not the data is ever posted publicly.

### What is the single most important step?

Two-factor authentication on your email, then on your EVE account. Email controls password resets for almost everything else you own. After that, change reused passwords and refuse login links that arrive by email or message, however personal they look. Go to the official site directly instead.

## How we checked

We opened Gamereactor's report on the breach, published December 14, 2026, on December 14, 2026, and took the timeline, data categories, and player advice from it, with Fenris Creations' official security update of December 11, 2026 as the underlying source. We did not access any player account or verify individual notifications. Whether the data is later published is unknown as of December 14, 2026. Internal links were checked live on December 14, 2026.

## Sources

1. Gamereactor, "EVE Online breach exposes player identities in latest MMO hack", December 14, 2026, opened December 14, 2026. https://www.gamereactor.eu/eve-online-data-breach-fenris-creations/

## Read next

- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
- [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams)
- [What is a VPN and do you need one?](/articles/what-is-a-vpn-do-you-need-one)
