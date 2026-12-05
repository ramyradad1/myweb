# Reference article standard (Dec 5, 2026)

This is the live body of /articles/post-quantum-encryption-vpn-what-changed-december-2026 after the v2 swap. Every new article follows its pattern:
- 40-60 word answer block directly under the intro and under each H2 that carries content.
- Comparison table with a header separator row, plain-text cells, "not stated" where a source is silent.
- FAQ as H3 questions (FAQPage JSON-LD comes from the template, never pasted into the body).
- Dated freshness line in the intro, "How we checked" with what was NOT verified, numbered Sources with URLs opened that day.
- Source conflicts stated openly. No claim beyond what a named source says.
- 4 internal links as real /articles/ links. No H1 in the body (the template renders the title). Hero and credit are fields, not body.
- Checked against the 21-item EDITOR-CHECKLIST before publish, 390px mobile table check after.

---

You do not need to change your VPN today. That is the short answer from Technify, by Ramy Radad, after reading the NSA release, the joint statement from nine tech companies, and the VPN updates of December 2 to 4, 2026. All sources in this article were opened on December 5, 2026.

For ordinary users, the work this week is small: update your VPN app, look for a post-quantum setting, and install browser and system updates. New to VPNs? Start with [what is a VPN and do you need one](/articles/what-is-a-vpn-do-you-need-one).

## What happened on December 2 to 4, 2026

In three days, the NSA told owners of National Security Systems to speed up the move to post-quantum cryptography, nine tech companies backed the same guidance, and NordVPN said post-quantum encryption will become its default. No cipher was broken, and no source here says AI broke it.

On December 2, the NSA advised National Security Systems owners, operators, and vendors to immediately speed up the move to post-quantum cryptography. The release says "Frontier SI companies" told the US government about recent discoveries affecting some cryptographic systems in use, and it warns that adversaries already gather encrypted material today to read it once the capability exists. The NSA does not say that AI broke any cipher, nor does it name the discoveries. Its release lists six steps for organizations:

- Inventory cryptographic dependencies.
- Prioritize quantum-resistant firmware signatures and hardware roots of trust.
- Specify CNSA 2.0 requirements in acquisitions.
- Develop transition plans for fielded equipment.
- Make sure systems can change algorithms later.
- Track and report quantum-vulnerable systems.

The same day, nine companies issued a joint statement supporting US government guidance to move to the NIST post-quantum cryptography algorithms and speed up migration as soon as possible. The statement lists nine names: Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, and Oracle. TechRadar lists eight signers and omits Meta. This article uses the nine names from the joint statement page, which OpenAI also publishes.

The NSA release says the discoveries came from "Frontier SI companies". TechRadar describes them as AI labs. If you use AI tools at work, our [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams) covers what data to keep out of them.

On December 3, NordVPN announced post-quantum encryption (PQE) will become the default across all its apps in an upcoming update, according to TechRadar. No date for that update was given. NordVPN co-founder Tomas Okmanas told TechRadar: "PQE on by default is the new normal." TechRadar also reports optional PQE in all NordVPN apps since May 2025, and that it stays off unless you turn it on. We found no NordVPN primary announcement page for the default switch; TechRadar, not NordVPN, reports it here.

## What is harvest now, decrypt later?

"Harvest now, decrypt later" means attackers store encrypted traffic today and plan to decrypt it later, when a quantum computer can break the math that protects it. That is why the NSA is pushing the change now, years before any quantum computer can break current encryption.

Microsoft describes the same pattern: data is gathered now in the hope that later machines can read it. So the time horizon matters more than the headlines. Data that must stay secret for years is the data at risk. ExpressVPN's chief research officer, Dr Pete Membrey, told TechRadar that real attacks would need "a quantum computer far beyond anything that exists", and that data sensitive now could still matter in ten years, which is why his company uses hybrid locks in Lightway.

A VPN does not fix the part that already happened: TechRadar states that no VPN shields traffic captured earlier. A post-quantum VPN protects new traffic from future decryption; it cannot un-expose traffic already collected. TechRadar also cites a Surfshark study: only 8% of 40 popular apps were quantum-resistant. We did not read that study directly.

## What VPNs say about post-quantum support

Three of the seven VPNs in this table already offer post-quantum protection or shipped it this week, one starts its rollout in December, two still have none, and ExpressVPN uses hybrid locks with no live default or date stated. Only NordVPN has promised to make it the default, and it gave no date for that update.

Every claim in this table is reported by TechRadar (updated Dec 4, 2026), in the order it reports them. This is not a ranking.

| VPN | What TechRadar reports (Dec 4, 2026) | Date or detail |
| --- | --- | --- |
| NordVPN | Optional PQE in all apps since May 2025. PQE will become the default in an upcoming update. | Default date: not stated. Until the update lands, PQE stays off unless you turn it on. |
| ExpressVPN | Welcomed the push. Its Lightway protocol uses hybrid locks. | No live PQE default or rollout date stated. |
| Surfshark | Dausos protocol came to Windows this week. Says most users already use post-quantum protocols. | Week of Dec 4, 2026. |
| IPVanish | Enabled ML-KEM-1024 on WireGuard this week. | Week of Dec 4, 2026. |
| Proton VPN | No live PQE yet. Rollout starts in December, some platforms before others. Key exchange now, authentication planned for 2027. | December 2026 start. |
| CyberGhost | Still lacks PQE. | TechRadar says it does not know whether it plans to upgrade. The provider did not respond before publication. |
| Private Internet Access (PIA) | Still lacks PQE. | Same as CyberGhost. |

NordVPN's Linux release notes add one more fact: post-quantum encryption is an opt-in setting in the Linux app, turned on with the command `nordvpn set pq on`, from version 3.19.0, and the GUI app ships with it. The notes give no date for that version.

## What the NSA and Microsoft advice means for organizations

The NSA advice is aimed at owners, operators, and vendors of National Security Systems, not at ordinary users. Microsoft's advice covers the other half of the problem: certificates and authentication, treated as a multi-year effort rather than a single upgrade.

Microsoft's post from October 8, 2026 says certificates, trust anchors, and hardware security modules may be affected by new algorithms and larger certificate chains. It advises inventorying certificate dependencies, testing in non-production, and checking vendor roadmaps. Its PQC TLS Pilot Program launched on August 27, 2026, and its certificates are not publicly trusted or for production use.

For a small business, the first step is the one in our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist): inventory what you depend on, then ask your vendors about their post-quantum roadmaps.

## What to do this week

Three checks cover it: update your VPN app and turn on its post-quantum setting if it has one, install your browser and system updates, and stop reusing passwords across sites. Each one takes a few minutes, and together they cover the checks this article recommends.

1. Update your VPN app, then look for a post-quantum option in its settings. If your VPN offers one, turn it on. NordVPN users: the setting is opt-in until the default update lands, with no stated date. If you are weighing free against paid options, our [free VPN vs paid comparison](/articles/free-vpn-vs-paid-which-should-you-use) explains the free tier's limits.
2. Install browser and operating system updates. Microsoft notes that Windows 11 updates from July 28, 2026 added ML-DSA certificate support for testing.
3. If you still reuse passwords across sites, move them into a password manager. Unique passwords limit the damage if any old data is exposed later.

## Bottom line

No change is needed today beyond the checks above. NordVPN will make PQE the default in an update with no stated date, and optional PQE is available now. Surfshark and IPVanish shipped PQE this week. Proton VPN starts its rollout in December: key exchange now, authentication planned for 2027. ExpressVPN has no live default or rollout date stated. CyberGhost and Private Internet Access still lack PQE; their plans are not stated. No cipher is broken, and no source in this article says AI broke encryption.

## FAQ

### Do I need to change my VPN today?

No. You do not need to switch VPNs because of this week's news. Check for an app update and a post-quantum setting, and turn it on if offered. If your VPN has no such setting, the news does not make it unsafe today. It means the industry is moving to new math over the coming years.

### Is my old encrypted data at risk?

It depends on how long it must stay secret. Adversaries collect encrypted data now to decrypt later, according to the NSA, and no VPN shields traffic captured earlier, according to TechRadar. Data that is sensitive now could still matter in ten years. Protect new traffic with updated apps, and keep passwords unique.

### What is "harvest now, decrypt later"?

It is the practice of storing encrypted traffic today and decrypting it later, when a quantum computer can break the math that protects it. That is why the NSA is pushing organizations to move now for data that must stay secret for years, even though no quantum computer can break it today.

## How we checked

This article was written on December 5, 2026. We opened the NSA press release (Dec 2, 2026), the joint statement on Anthropic (Dec 2, 2026) and on OpenAI, the Microsoft Security Blog post (Oct 8, 2026), the TechRadar article (updated Dec 4, 2026), and the NordVPN Linux release notes (Nov 26, 2026), all on December 5, 2026. We also opened the technify.blog sitemap that day to verify the four internal links in this article.

What we did not verify: the date of NordVPN's default update (not stated anywhere we opened); no NordVPN primary announcement page was found; TechRadar's claims about ExpressVPN, Surfshark, IPVanish, Proton VPN, CyberGhost, and Private Internet Access were not checked with the vendors; the Surfshark study cited by TechRadar was not read directly; we tested no VPN app.

## Sources

1. NSA press release, Dec 2, 2026: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
2. Joint statement on post-quantum cryptography, Anthropic, Dec 2, 2026: https://www.anthropic.com/news/joint-statement-post-quantum-cryptography ; also on OpenAI: https://openai.com/index/joint-statement-post-quantum-cryptography
3. Microsoft Security Blog, Oct 8, 2026: https://www.microsoft.com/en-us/security/blog/2026/10/08/post-quantum-authentication-why-organizations-should-start-testing-certificate-ecosystems-now/
4. TechRadar, updated Dec 4, 2026: https://www.techradar.com/vpn/vpn-privacy-security/pqe-on-by-default-is-the-new-normal-nordvpn-and-rivals-react-to-big-techs-post-quantum-encryption-push
5. NordVPN Linux release notes, Nov 26, 2026: https://nordvpn.com/blog/nordvpn-linux-release-notes/
6. technify.blog sitemap, opened Dec 5, 2026: https://technify.blog/sitemap.xml
