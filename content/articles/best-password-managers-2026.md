---
slug: best-password-managers-2026
title: "Best Password Managers 2026: Fake Backup Email Attack"
metaDescription: "Best password managers 2026: our picks after the fake backup email attack, with prices and security facts checked today."
category: security-privacy
tags:
  - password manager
  - best password managers 2026
  - Bitwarden
  - 1Password
  - phishing
hero: /images/articles/best-password-managers-2026-hero.jpg
heroCredit: "Photo: Towfiqu barbhuiya, Unsplash, Unsplash License (https://unsplash.com/photos/a-golden-padlock-sitting-on-top-of-a-keyboard-FnA5pAzqhMM)"
heroAlt: "A golden padlock resting on a white keyboard beside gold credit cards."
author: Ramy Radad
date: 2026-12-11
lastUpdated: 2026-12-11
---

A password manager gives every account its own long, random password, and you remember one master password. That is the whole job. CISA lists it as one of four actions every person should take, next to multifactor authentication, spotting phishing, and updating software. This is the short answer from Technify, by Ramy Radad. Sources opened December 11, 2026.

The picks, in one block. Each comes from a vendor page opened Dec 11, 2026.

- Tightest budget: Bitwarden Free at $0, with unlimited passwords and devices and passkey support.
- Family: Bitwarden Families at $47.88 a year for up to 6 users, with the Premium features.
- Strongest vault design: 1Password Individual, whose Secret Key means a stolen vault cannot be attacked with the account password alone.
- Most extras: Dashlane Premium, with a VPN.
- Email privacy on a free plan: Proton Pass Free at $0, with unlimited logins and devices and 10 hide-my-email aliases.
- Best audit record: Keeper Personal at $42.99 a year, with PBKDF2 at 1,000,000 iterations, SOC 2 Type II, ISO 27001, and FIPS 140-3.

## Password managers were attacked again in November

News checked December 11, 2026. On November 25, 2026, 1Password disclosed an incident. An attacker had used an employee's corporate GitHub account to reach its backend systems and copy account data for some customers. 1Password said vault contents were not accessed. Names and email addresses were taken, enough for a convincing fake email.

1Password warned customers about unexpected messages that mention 1Password, and said it never asks for your account password or your Secret Key. On December 2, a fake 1Password email was observed that claimed a full vault export had been started, with a count of 64 items and a link to stop it. The sender was an unrelated domain.

This is the same playbook from January. LastPass warned that hackers were impersonating it in fake maintenance emails telling users to back up their vaults in 24 hours. The campaign began January 19, 2026 and ran January to March 2026 as Operation VaultBackup. The emails linked a button that read "Create Backup Now". LastPass said: "Please be advised that LastPass is NOT asking customers to back up their vaults in the next 24 hours."

No password manager asks you to back up your vault, export it, or share your master password by email link. If an email tells you to, do not click. Open the app yourself, or type the address yourself.

## The five managers, side by side

Prices are in US dollars, before tax.

| Manager | Free plan | Individual (paid) | Family plan | Vault encryption | Audits stated on pages opened |
|---|---|---|---|---|---|
| Bitwarden | $0, unlimited passwords and devices | $19.80 a year | $47.88 a year, up to 6 users | AES-256, XAES-GCM | Yearly third-party reviews |
| 1Password | None | $3.99 a month ($2.99 in year one) | $5.99 a month ($4.49 in year one), 5 users | AES-256 | Not stated |
| Dashlane | None | Premium $4.06 a month | Friends and Family $5.62 a month, up to 10 | AES-256-CBC | Not stated |
| Proton Pass | $0, unlimited logins and devices | Pass Plus $23.88 year one, then $35.88 a year | Pass Family $33.48 year one, then $59.88 a year, 6 users | End-to-end | Not stated |
| Keeper | None shown on the pricing page | Personal $42.99 a year ($3.58 a month) | Family $91.99 a year, 5 users ($7.67 a month) | AES-256 GCM | SOC 2 Type II, ISO 27001, FIPS 140-3 |

## Bitwarden: the free plan that covers real use

Bitwarden Free costs $0 and has no cap on passwords or devices. It includes passkey management, a password generator, and encrypted export. Premium costs $19.80 a year, and Families costs $47.88 a year for up to 6 users, with Premium features for each.

Premium adds an integrated authenticator, 5 GB of attachments, vault health reports, and emergency access. The white paper states the vault is encrypted on your device before it leaves it, and Bitwarden says it never stores and cannot access your master password or your keys. The code is open source.

The paper names AES-256-CBC with HMAC and XAES-GCM, PBKDF2 at 600,000 rounds by default with Argon2id as an option, and SOC 2 Type 2 and ISO 27001 compliance. If you forget your master password and set up no emergency access or recovery, Bitwarden cannot reset it. Save the recovery options the day you create the account.

## 1Password: a second secret that protects a stolen vault

1Password has no free plan. Individual costs $3.99 a month, or $2.99 a month in the first 12 months, billed yearly. Families costs $5.99 a month, or $4.49 a month in the first year, billed yearly, for 5 users. Each user gets 1 GB of storage.

The white paper describes two-secret key derivation: your account password is one secret, and your Secret Key is the other, a 128-bit value made on your device when you sign up. 1Password keeps no record of it.

Decrypting your data needs your account password, your Secret Key, and a copy of your encrypted data. Data copied from 1Password servers cannot be used to guess your account password without the Secret Key. The account password is processed with PBKDF2-HMAC-SHA256 at 650,000 iterations, and sign-in uses Secure Remote Password, so the password itself is never sent to the server. 1Password states it cannot decrypt your data or recover your account password.

Save and print the Emergency Kit when you create the account. It holds your Secret Key. If you lose both secrets, the vault is gone.

## Dashlane: no free plan, but a VPN in the paid plan

Dashlane no longer sells a Free plan. Its own FAQ, updated Nov 7, 2026, states this directly. The personal plans are Premium for one person and Friends and Family for up to 10 people. Both are billed annually, with no monthly option.

A plan comparison published Sep 8, 2026, cited in that FAQ, listed Premium at $4.06 a month and Friends and Family at $5.62 a month, as monthly equivalents of annual billing. Premium includes a VPN. On Friends and Family, only the plan manager gets the VPN.

The security architecture, dated Feb 11, 2026, states the vault is encrypted on your device with AES-256-CBC and HMAC-SHA256 before it is stored. Dashlane states it cannot open the vault. Key derivation uses Argon2d, with PBKDF2 as a fallback to be deprecated in 2026. Passkeys work on the web app, Android, iPhone, and Mac. There is no native Windows app, so on Windows you use the browser extension.

## Proton Pass: a free plan with email aliases built in

Proton Pass Free costs $0. It stores unlimited logins on unlimited devices, with the same privacy protection as the paid plans. Proton states the free plan has no ads, catches, or gimmicks. It includes 10 hide-my-email aliases, 2 vaults, and 1 GB of storage.

Pass Plus costs $23.88 in the first 12 months, then renews at $35.88 a year. Pass Family costs $33.48 in the first year, then $59.88 a year, for 6 users. Paid plans add an integrated authenticator, unlimited aliases, secure sharing, and dark web monitoring.

The vault is protected by end-to-end encryption with a zero-knowledge model. Proton encrypts every field, not only the password, including usernames and web addresses. The free plan is the only one here that hides your real email address at no cost.

## Keeper: the longest audit list, and no free plan on the page

Keeper Personal costs $42.99 a year, or $3.58 a month on annual billing. Family costs $91.99 a year, or $7.67 a month, for 5 users with 5 private vaults and 10 GB of secure file storage. The pricing page shows no free plan, only Personal and Family, plus a 30-day free trial of the paid plans.

Personal includes unlimited storage, devices and sync, and 24/7 support. The vault uses AES-256 GCM with a unique key made on your device. The master password is stretched with PBKDF2 at 1,000,000 iterations, the highest count here.

Keeper lists SOC 2 Type II audits, ISO 27001, 27017, and 27018 certification, FIPS 140-3 validated encryption, and quarterly penetration tests. Its FedRAMP High authorization covers KSGC, its public-sector platform. BreachWatch, the dark web add-on, costs $26.99 a year for Personal and $53.99 a year for Family.

## What CISA says, in one paragraph

CISA lists four actions in its Secure Our World program. The first is to use strong passwords and a password manager: long, random, and unique to each account. CISA states the easiest way is a password manager that makes and saves passwords. The other three are multifactor authentication, spotting phishing, and software updates.

## Verdict: pick by your constraint, not by the brand

No single manager wins for everyone. The right pick depends on your constraint, not the brand. Read your constraint first, then take the pick that matches it. The six picks below match one constraint each: price, household, breach fear, extras, email privacy, and audit record.

Bitwarden Free if you pay nothing: $0, unlimited passwords and devices.

Bitwarden Families for a household: $47.88 a year for up to 6 users.

1Password if you fear a server breach: the Secret Key protects a stolen vault.

Dashlane Premium for extras: the VPN is included at $4.06 a month.

Proton Pass Free to hide your email: $0, with 10 aliases.

Keeper Personal for the longest audit list: $42.99 a year, PBKDF2 at 1,000,000 iterations.

## FAQ

### Do I need a password manager if my browser saves passwords?

Yes. A browser vault works on that browser only. A standalone manager syncs across browsers and devices and holds passkeys, notes, and cards.

### Is a free password manager safe?

A free plan from a company with a paid product and published audits can be safe. Bitwarden Free and Proton Pass Free come from companies with paid plans and published audits. A free manager with no paid plan and no audit is not a safe bet.

### What happens if I forget my master password?

With a true zero-knowledge design, the company cannot reset it for you. Bitwarden, 1Password, and Dashlane all state this. Set up emergency access or a recovery key the day you create the account.

### Are passkeys replacing passwords?

Passkeys replace the typed password on sites that offer them, and all five managers here store and fill passkeys. Most sites still ask for a password, so a manager holding both is the practical choice.

### Which password manager is best for a small business?

For a small team, start from the business plans. Compare the admin features and recovery options on the business pricing pages before you buy.

## How we checked

Every page named below was opened on December 11, 2026. Prices are in US dollars, before tax, as listed on each vendor's pricing page that day.

We opened the pricing page and the security or white paper page for Bitwarden, 1Password, Dashlane, and Proton Pass, plus CISA's Secure Our World page. We also opened the Tom's Guide report on the LastPass phishing campaign. Keeper's pricing page and security page were read by a live browser on December 11, 2026.

The news section was checked on December 11, 2026. The most recent documented incident is the November 2026 1Password disclosure and the fake 1Password email observed on December 2, 2026. The January 2026 LastPass fake-backup campaign is the documented case behind the "fake backup email" angle, confirmed by LastPass's own 2026 campaign retrospective (published Dec 4, updated Dec 7, 2026). No newer fake-backup-email campaign was found at the time of writing.

Three limits apply. First, the fetched copy of the Bitwarden pricing page showed the feature table but not the price cards, and the fetched copy of the Proton pricing page showed the feature list but not the price table. The plan prices for those two are as listed on their pricing pages, per dated checks of those pages in November 2026.

Second, the Dashlane pricing page we opened showed business plans only, so Dashlane personal prices come from Dashlane's own FAQ, updated Nov 7, 2026, which cites a plan comparison published Sep 8, 2026. That FAQ also states Dashlane no longer sells a Free plan. A third-party check dated Nov 13, 2026, reported a free tier with 25 passwords still live. The two disagree. We follow the vendor's own statement.

Third, the live read of Keeper's pricing page showed $42.99 a year for Personal and $91.99 a year for Family, and no free plan on the page. An earlier check dated Dec 7, 2026 reported $52.88 and $113.15. The live read supersedes it.

We did not run the apps, and we did not test any manager ourselves. Every claim about a product comes from that vendor's own pages, or is marked "not stated" where the page was silent.

## Sources

1. Tom's Guide, "Popular password manager under attack by hackers, don't fall for these fake backup emails", updated Jan 22, 2026. https://www.tomsguide.com/computing/online-security/popular-password-manager-under-attack-by-hackers-dont-fall-for-these-fake-backup-emails
2. LastPass, "How the LastPass TIME Team Fought Phishing in 2026", published Dec 4, 2026, updated Dec 7, 2026. https://www.lastpass.eu/resources/how-lastpass-time-team-protected-customers-2026
3. Intruforce, "1Password breach, November 2026: what was taken, what to do", published Nov 30, 2026, updated Dec 7, 2026 (facts checked Nov 26, 2026). https://intruforce.com/resources/1password-breach-github-account-small-business
4. Haven, "Fake 1Password Security Alerts: How to Stay Safe", updated Dec 4, 2026. https://www.starthaven.com/blog/fake-1password-security-alerts
5. CISA, "CISA and International Partners, Starting a Global Movement to Secure Our World". https://www.cisa.gov/news-events/news/cisa-and-international-partners-starting-global-movement-secure-our-world
6. Bitwarden pricing. https://bitwarden.com/pricing/
7. Bitwarden security white paper. https://bitwarden.com/help/bitwarden-security-white-paper.pdf
8. 1Password pricing, personal plans. https://1password.com/pricing/personal
9. 1Password security design white paper. https://agilebits.github.io/security-design/apsk.html and https://agilebits.github.io/security-design/deepKeys.html
10. Dashlane pricing. https://www.dashlane.com/pricing?page=personal&utm_source=WBSL&transaction_id=8448e041568847d8b637a560c5f7fc18&utm_medium=affiliate&utm_campaign=WBSL
11. Dashlane security architecture overview. https://support.dashlane.com/hc/en-us/articles/32877446916498-3-Architecture-overview
12. Dashlane FAQ (price, safety, Windows 11), updated Nov 7, 2026. https://dashlane.dev/faq.html
13. Proton Pass pricing. https://proton.me/pass/pricing
14. Keeper pricing, personal and family plans (read live Dec 11, 2026). https://www.keepersecurity.com/pricing/personal-and-family.html
15. Keeper security page (read live Dec 11, 2026). https://www.keepersecurity.com/security.html

## Read next on Technify

- Bitwarden vs 1Password: which password manager is right for you? /articles/bitwarden-vs-1password-which-password-manager
- What is a password manager, and which one should you use? /articles/what-is-a-password-manager-which-to-use
- Top 5 free authenticator apps 2026 /articles/top-5-free-authenticator-apps-2026
- Small business cybersecurity checklist /articles/small-business-cybersecurity-checklist
