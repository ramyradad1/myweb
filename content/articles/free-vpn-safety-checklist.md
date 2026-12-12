---
slug: free-vpn-safety-checklist
title: "Is a Free VPN Safe? 7 Checks Before You Install"
metaDescription: "Some free VPNs sell data or rent out your connection. Run these 7 checks on ownership, logs, audits, permissions and terms before you install one."
category: security-privacy
tags:
  - free VPN
  - VPN safety
  - VPN privacy
  - residential proxy
hero: /images/articles/free-vpn-safety-checklist-hero.jpg
heroCredit: "Photo: Raysonho @ Open Grid Scheduler / Grid Engine, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:EthernetSwitch2.jpg)"
heroAlt: "Blue, green and grey ethernet cables plugged into a network switch with status lights"
author: Ramy Radad
date: 2026-12-12
lastUpdated: 2026-12-12
---

<!-- Alternate title: Free VPN Safety Checklist: What to Verify First -->

Some free VPNs are safe, and some sell your data or rent out your connection to strangers. This is the short answer from Technify, by Ramy Radad, based on sources opened December 12, 2026: run the seven checks below before you install any free VPN.

A VPN routes your traffic through the provider's servers. That hides your activity from your internet provider and the local Wi-Fi network, but the VPN company can see it instead, as the Electronic Frontier Foundation (EFF) explains. Free does not remove that trust. It only changes who pays for the servers.

| Check | What good looks like | Red flag |
|---|---|---|
| 1. Who runs it | Named company, founders, and country | No owner named anywhere |
| 2. How it makes money | Paid plans or donations fund the free tier | No paid product and no explanation |
| 3. Logging policy | A specific list of what is not collected | Vague promises, sharing with partners |
| 4. Independent audits | Published reports, repeated every year | "Audited" with no report you can read |
| 5. Permissions | Only what a VPN needs to run | Contacts, messages, or location access |
| 6. Terms of service | No proxy or bandwidth sharing clause | Your device may route other people's traffic |
| 7. Encryption and protocols | WireGuard or OpenVPN, DNS inside the tunnel | PPTP, or no protocol named at all |

## Who runs it, and how does it make money?

A safe free VPN has a named owner and a visible way to pay its bills, such as paid plans that subsidize the free tier. The Electronic Frontier Foundation advises checking the business model first, because a service that does not sell subscriptions may sell data instead.

Start with the about page. The EFF suggests looking for named founders, endorsements from security professionals, and news coverage, and being skeptical of a company nobody knows. Then ask how the service pays its bills. A freemium model, where paid plans carry the free tier, is a clear answer. Donations are another. Silence is not.

The risk is not theoretical. In February 2024 the US Federal Trade Commission (FTC) announced that Avast would pay $16.5 million after collecting user information through its antivirus software and browser extensions since at least 2014 and selling it through a subsidiary, Jumpshot, without consent. The data included health concerns, political leanings, locations, and financial status, and Avast's free products were affected between 2014 and 2020. Avast sold antivirus software, not a VPN, but the lesson transfers: a free product that promises privacy can still treat your data as the product. The EFF also warns that an official app store listing is not proof of safety.

## What does it collect, and has anyone checked?

Read the privacy policy for what the service collects, not what the homepage promises. A no-logs claim is stronger when an outside firm audits the servers and publishes the full report, and weaker when the report is hidden, dated, or does not exist.

The EFF puts it plainly: a claim is not a guarantee. Dig into the policy to see how your data is monetized, even if the company says it does not sell data directly. A service that collects nothing has nothing to sell. Check whether the policy rules out logging your activity, DNS requests, and connection times, and whether the company publishes transparency reports on government data requests. Its country matters too, because local law governs what it must hand over.

Audits are where claims become evidence. Proton VPN, which offers a free tier, says an outside firm, Securitum, has audited its no-logs policy for five consecutive years, and it publishes the full reports, most recently in an update dated June 16, 2026. Proton also says the policy has been tested in over 400 legal cases where it could not hand over logs because they did not exist. Those are the company's statements, not our verification, but they show what checkable evidence looks like. The EFF adds the limit: an audit is a snapshot, and practices can change afterward. Repeated, published audits beat a single badge.

## What permissions and terms are you accepting?

A VPN app needs network access, not your contacts or text messages, and its terms should never turn your device into a relay for strangers. In March 2026 the FBI warned that some free VPN services enroll devices in residential proxy networks through hidden terms.

A residential proxy routes other people's traffic through your home connection, so their activity appears to come from your IP address. In its announcement of March 12, 2026 (alert I-031226-PSA), the FBI said free VPN services may enroll devices in such a network without consent, with details hidden in terms most users do not read. Criminals use these networks for phishing, fake account creation, brute force attacks, and account takeovers, and because the traffic exits from your address, you can appear responsible. The FBI advises caution before downloading free VPN apps, and using official stores and reputable publishers.

Permissions tell the same story. When researchers at CSIRO's Data61 and partner universities measured 283 Android VPN apps in 2016, 82 percent requested access to sensitive resources, including user accounts and text messages. A VPN needs neither. If an app asks for contacts, messages, or precise location, that request is your answer.

## Does it actually encrypt and tunnel everything?

Look for WireGuard or OpenVPN by name, and for DNS requests handled inside the tunnel. Researchers who measured 283 Android VPN apps in 2016 found 18 percent tunneled traffic without encryption, and most leaked some traffic outside the tunnel they promised.

That study, presented at the ACM Internet Measurement Conference in 2016 by researchers from CSIRO's Data61, UNSW, ICSI, and UC Berkeley, measured what VPN apps actually did when tested. Of the 283 apps, 75 percent contained third-party tracking libraries, and over 38 percent showed some malware presence in VirusTotal scans. About 84 percent did not tunnel IPv6 traffic and 66 percent did not tunnel DNS traffic, so activity leaked outside the encrypted tunnel. Two apps injected JavaScript into traffic for advertising and tracking, and about 16 percent appeared to forward traffic through other users instead of company servers.

The study is from 2016, and app store screening has changed since, so treat the percentages as a record of what was found then, not a measure of today's apps. The checks still apply. The EFF advises confirming the protocol: OpenVPN and WireGuard are the sound choices, while PPTP is broken encryption to avoid. If a provider will not name its protocol, walk away.

## What should you do if a check fails?

If the owner is hidden, the money model is unexplained, or the terms mention sharing your connection, do not install it. Choose a free tier from a provider with published audits instead, or skip the VPN and use HTTPS, updates, and two-factor authentication.

One failed check is enough. You cannot inspect a provider's servers yourself, so this evidence is all you have: named owner, clear income, specific logging policy, published audits, minimal permissions, clean terms, modern protocol. A free tier from a company that passes, funded by paid plans, is a reasonable trade. Our comparison is in [Top 5 Free VPN Plans Compared](/articles/top-5-free-vpn-plans-compared-2026).

It is also fair to skip the VPN. The EFF notes most web traffic is now encrypted with HTTPS, so a VPN is not necessary against most public Wi-Fi threats, and strong passwords, two-factor authentication, and updates protect most people more. A VPN earns its place for bypassing censorship or using a network you do not trust, with a provider you do.

## FAQ

### Are free VPNs safe to use?

Some are, and some are not. A free tier funded by paid plans, from a named company with a specific no-logs policy and published audits, is a reasonable choice. A free VPN with a hidden owner, no visible income, and terms that mention sharing your connection is not.

### Can a free VPN see my browsing?

Yes. A VPN routes your traffic through the provider's servers, so the provider can see your activity the way your internet provider could. That is why the logging policy and the audits matter: they are the evidence for what the company does with that access.

### Is a paid VPN automatically safer?

No. Paying removes one bad business model, selling your data, but it does not prove the company keeps no logs or runs its servers well. Run the same seven checks on a paid provider: owner, income, logging policy, published audits, permissions, terms, and protocol.

### What is a residential proxy, and why does it matter?

It is a network that routes strangers' traffic through home connections like yours, so their activity carries your IP address. The FBI warned in March 2026 that some free VPNs enroll devices this way through hidden terms, and that criminals use the networks for phishing, fake accounts, and account takeovers.

## How we checked

We opened five sources on December 12, 2026: the FBI announcement on residential proxies (March 12, 2026), the FTC alert on the Avast settlement (February 26, 2024), the EFF guide to choosing a VPN, the CSIRO study of 283 Android VPN apps (2016), and Proton VPN's audit page (updated June 16, 2026). The CSIRO percentages describe 2016, not today's app stores. Proton's audit history is the company's statement, not our verification. We did not install or test any VPN. We did not re-verify the four linked Technify articles live on December 12, 2026, because the site returned a rate-limit response; they were verified live on December 11, 2026.

## Sources

1. FBI, "Evading Residential Proxy Networks: Protecting Your Devices from Becoming a Tool for Criminals", public service announcement I-031226-PSA, March 12, 2026. https://www.fbi.gov/investigate/cyber/alerts/2026/evading-residential-proxy-networks-protecting-your-devices-from-becoming-a-tool-for-criminals
2. FTC, "Software provider Avast will pay $16.5 million for compromising consumers' privacy", February 26, 2024. https://consumer.ftc.gov/consumer-alerts/2024/02/software-provider-avast-will-pay-165-million-compromising-consumers-privacy
3. Electronic Frontier Foundation, "Choosing the VPN That's Right for You", Surveillance Self-Defense. https://ssd.eff.org/module/vpn.html
4. Ikram, Vallina-Rodriguez, Seneviratne, Kaafar, Paxson, "An Analysis of the Privacy and Security Risks of Android VPN Permission-enabled Apps", ACM Internet Measurement Conference 2016. https://ia800408.us.archive.org/18/items/paper-1/paper-1.pdf
5. Proton VPN, "Proton VPN passes 5th annual external audit of no-logs policy", updated June 16, 2026. https://protonvpn.com/blog/no-logs-audit

## Read next on Technify

- Top 5 Free VPN Plans Compared: What You Actually Get (2026) /articles/top-5-free-vpn-plans-compared-2026
- What is a VPN, and do you need one? /articles/what-is-a-vpn-do-you-need-one
- Free VPN vs paid: which should you use? /articles/free-vpn-vs-paid-which-should-you-use
- AI tools privacy checklist for small teams /articles/ai-tools-privacy-checklist-small-teams
