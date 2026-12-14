---
slug: how-to-check-if-your-email-was-in-a-data-breach
title: "Check If Your Email Was in a Data Breach"
metaDescription: "Check whether your email was in a data breach in two minutes with Have I Been Pwned, read the result correctly, and fix what it finds. Steps inside."
category: security-privacy
tags:
  - data-breach
  - email-security
  - password-manager
  - two-factor-authentication
  - privacy
hero: /images/articles/how-to-check-if-your-email-was-in-a-data-breach-hero.jpg
heroCredit: "Photo: Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:Laptop_and_coffee_on_a_desk.jpg)"
heroAlt: "Open laptop beside a coffee cup on a wooden desk"
author: Ramy Radad
date: 2026-12-14
lastUpdated: 2026-12-14
---

<!-- Alternate title: Was Your Email Breached? Two-Minute Check -->

Type haveibeenpwned.com into your browser yourself, enter your email address, and read which breaches included it and what data each one exposed. This is the short answer from Technify, by Ramy Radad, based on sources opened December 14, 2026, using the free service run by security researcher Troy Hunt since 2013.

Have I Been Pwned collects data from known breaches, loads the exposed email addresses into a searchable index, and lets anyone ask one question for free: has this address been seen in a breach? It covers more than a thousand breached websites and billions of breached accounts. The table below sums up the check and what each result means.

| Step | What to do |
|---|---|
| Go to the real site | Type haveibeenpwned.com yourself; never follow a breach email link |
| Search | Enter your email address; repeat for every address you use |
| Clean result | Not in any breach loaded into the service; not a guarantee |
| Hit | Read the compromised data line on each breach entry |
| Fix | Change that password, and everywhere you reused it |
| Stay covered | Turn on breach notifications and two-factor authentication |

## How does the check work, in plain words?

The service aggregates data from breaches that already happened and already circulated. It does not hack anyone or hunt for new leaks; researchers and the security community submit breach data, which is vetted and loaded into the database, and your search checks your address against every breach in it.

Before a breach is added, the service checks whether the affected organisation has acknowledged the incident, whether the data is unique rather than recycled from an older leak, whether the fields look structurally legitimate, and how credible the source distributing the data is. Individual email searches are not logged, addresses are not collected from searches, and when breach data is loaded, no passwords are loaded alongside the email addresses. That design is why entering your address is safe: the site answers whether the address appeared, without building a profile of who asked. It is independent of the companies whose breaches it lists, which matters when a company would rather its breach stayed quiet.

The result has two basic outcomes. A clean result means the address was not in any breach loaded into the service. A hit lists what was found in two sections: data breaches, one entry per breach naming the service, what happened and when, and the compromised data types exposed; and paste records, times the address turned up in public pastes. One limit is built in: a breach flagged sensitive, where membership itself is private, is hidden from public search and only shows to the verified owner of the address after signing in. So a public clean result is good news with a footnote, and verifying your address in the dashboard closes that gap.

## What does a hit actually mean?

What matters is the compromised data line on each breach entry. An entry that exposed only email addresses is a phishing risk. An entry that exposed passwords, dates of birth, or phone numbers is an account-takeover risk, especially anywhere you reused that password.

Read each entry in order of what it exposed, not in order of date. Passwords at the top: change that account's password first, then every account where you reused it, because attackers try leaked email and password pairs against other services automatically. Dates of birth and phone numbers next: review account recovery settings anywhere those are used as proof of identity, and expect more convincing phishing and SIM-swap attempts. Email-only exposure last: expect targeted spam and messages that know which services you use, and treat login links in email as hostile. Example scenario (illustrative, not a real case): a shop owner finds a 2023 retail breach exposing email and password, remembers the same password protects the shop's email, and changes both that afternoon, turning on two-factor authentication while there. The breach was old; the risk was current, because the password never changed.

A clean result needs the same honesty. The service says plainly about itself that it holds only a small subset of all records that have ever been breached. Breaches that were never disclosed, never shared, or never loaded will not appear. Clean means not found here, not never exposed anywhere. That is still worth knowing, and it is why the fix habits below matter even after a clean result: unique passwords and two-factor authentication protect you against the breach nobody has loaded yet. Our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers those habits for work accounts.

## What should you do after checking?

Change the password on each breached account by typing the service's address yourself, change it everywhere you reused it, turn on two-factor authentication, and sign up for breach notifications so the next one finds you. That sequence turns a two-minute check into actual protection.

Go to each named service directly, never through a link in an email claiming your account was breached, because breach news is prime phishing material. Sign in, change the password to a unique one stored in a password manager, and turn on two-factor authentication before you leave the settings page. Then search your other addresses: the old one, the work one, the one used for shopping. People usually have two or three, and the forgotten one is often attached to the oldest accounts. The service also has a separate Pwned Passwords checker that answers whether a password has appeared in any known breach, by anyone, without sending the password itself: only the first five characters of its hash leave your device, and the match is done locally. Use it on any password you are tempted to keep.

Finally, turn on notifications. On the site, open the notify option, enter your address, and click the verification link sent to that address, so nobody can subscribe someone else. Verifying also unlocks the dashboard view of sensitive breaches and stealer-log entries for your address, which public searches do not show. If a result shows identity data such as date of birth or national identifiers, watch bank and government accounts closely and consider the fraud alerts your country offers. If you are unsure where a VPN fits in all this, [what is a VPN and do you need one](/articles/what-is-a-vpn-do-you-need-one) explains its real job: protecting traffic on untrusted networks, not undoing a breach. Knowing the difference keeps effort pointed at the fixes that work.

For a small business, run the same check for shared addresses: the inbox on the website, the orders address, the old support mailbox nobody monitors. Breach entries for those addresses tell you which services hold your business identity and whether passwords were exposed. Change what needs changing, turn on two-factor authentication, and close mailboxes and accounts the business no longer uses, because dormant accounts are breached at the same rate as active ones and noticed far later. Keep a one-page record of addresses checked, breaches found, and passwords changed, with dates. If a customer or insurer ever asks what you did after a breach notice, that page is the answer, and it takes ten minutes to create while the information is fresh.

## FAQ

### Is it safe to enter my email address?

Yes. The service states that individual email searches are not logged, addresses are not collected from searches, and no passwords are loaded alongside email addresses in breach data. Type the address yourself rather than following a link from an email or message claiming you were breached.

### My result is clean. Am I safe?

Clean means your address was not in any breach loaded into the service. The service holds only a small subset of all breached records, and sensitive breaches show only to the verified owner. Keep unique passwords and two-factor authentication anyway, and turn on notifications for future breaches.

### What should I fix first after a hit?

Any breach entry that exposed passwords, starting with that account and everywhere you reused the password. Then entries exposing dates of birth or phone numbers, where recovery settings need review. Email-only exposure mainly means targeted phishing, so refuse login links that arrive by email or message.

### Can I check a password without giving it away?

Yes. The Pwned Passwords checker uses a privacy technique where only the first five characters of the password's hash leave your device and the match happens locally, so the actual password is never transmitted. If a password you still use appears, change it everywhere.

## How we checked

We opened guides to Have I Been Pwned checked against the service and the FTC's IdentityTheft.gov, updated December 13, 2026, on December 14, 2026, and took the steps, result meanings, and privacy design from them. Breach and account counts are the service's own published figures and grow over time. We did not search any reader's address. Internal links were checked live on December 14, 2026.

## Sources

1. LockLore, "How to Check If Your Email Was in a Data Breach (and What to Do Next)", updated December 13, 2026, opened December 14, 2026. https://locklore.com/how-to-check-if-your-email-was-in-a-data-breach

## Read next

- [EVE Online data breach: what players should do](/articles/eve-online-data-breach-what-to-do)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
- [What is a VPN and do you need one?](/articles/what-is-a-vpn-do-you-need-one)
