---
slug: teamviewer-critical-flaw-update
title: "TeamViewer Flaw Rated 10.0: Update to 15.84.7"
metaDescription: "TeamViewer fixed a 10.0 severity flaw chain on December 7, 2026. Update every install to 15.84.7 or stop the service. Here are the fixed versions."
category: security-privacy
tags:
  - teamviewer
  - remote-access
  - cve
  - patching
  - windows
hero: /images/articles/teamviewer-critical-flaw-update-hero.jpg
heroCredit: "Photo: Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:Laptop_and_coffee_on_a_desk.jpg)"
heroAlt: "Open laptop beside a coffee cup and notebook on a wooden desk"
author: Ramy Radad
date: 2026-12-13
lastUpdated: 2026-12-13
---

<!-- Alternate title: CVE-2026-125690: TeamViewer Versions to Install -->

Update every TeamViewer install to version 15.84.7 or the fixed build for its line, and stop the service on any device you cannot update today. This is the short answer from Technify, by Ramy Radad, based on sources opened December 13, 2026, following TeamViewer's bulletin of December 7, 2026.

TeamViewer fixed a critical chain of vulnerabilities in its remote access clients that could let an attacker run code on an affected computer over the network, with no username, no password, and nobody clicking anything. The chain is tracked as CVE-2026-125690 and scored 10.0 out of 10, the highest possible severity score. TeamViewer says there is no indication it has been exploited. The table below sums up the fixed versions.

| Install | Fixed version |
|---|---|
| Full Client, Host, QuickSupport on Windows, Linux, macOS | 15.84.7 |
| Portable on Windows, Windows ARM client | 15.84.7 |
| Windows 7 and 8 line (15.64) | 15.64.12 |
| Version 14.7 line | 14.7.48883 |
| Version 13.2 line | 13.2.36233 Windows, 13.2.154025 Linux, 13.2.154024 macOS |
| QuickSupport Android / iOS | 15.84.325 / 15.84.419 |
| Host for Android | 15.84.326 |
| Not affected | TeamViewer DEX, Frontline, Engage |

## What is the flaw, in plain words?

It is a vulnerability chain: several weaknesses used one after another to reach a result none of them would give alone. Here the result is remote code execution, meaning an attacker can run their own programs on the device running TeamViewer.

TeamViewer published security bulletin TV-2026-1017 on December 7, 2026 and says the chain was reported through its bug bounty program, where outside researchers are paid to report flaws privately. The severity rating says the attack can be launched over the network, is not complex, needs no privileges, and needs no action from a user, and that success can fully compromise the device, with effects reaching beyond the TeamViewer software itself. TeamViewer is deliberately withholding the technical details for now to reduce the risk of exploitation and says it will add them to the bulletin once users have had a chance to update. That is a sensible order, and it also means nobody outside the company can tell you yet which features the chain goes through. Anyone claiming a workaround based on turning one setting off is guessing.

As an extra precaution, TeamViewer turned on a protection on its own servers: devices running an affected version will only accept connections from partners that have successfully connected to them before, and new connections become possible only after the device is updated. TeamViewer is clear that this measure does not replace the security update. It also explains a support problem you may already have seen this week: if a maintenance vendor suddenly cannot connect to a machine, the cause may be this protection, and the fix is updating the machine, not weakening the protection.

## Why does this matter for a small business?

Because TeamViewer is often installed by someone else, runs unattended, and waits for connections around the clock. The computer running it is the target this time, which puts every Host and QuickSupport install directly in scope, including the ones nobody remembers installing.

Think about where it hides. A machine builder installs Host on the panel computer that ships with equipment, so they can support it after startup. An IT contractor leaves QuickSupport on the office PC. A point-of-sale vendor keeps unattended access to the till. Many of these installs start with Windows, sit on old version lines, and have not been updated in years, because updating was nobody's named job. TeamViewer also connects out to its own cloud service, which is what lets it work through firewalls without inbound rules. That convenience is exactly why it can bypass the remote access path a business thought it had approved. A code execution flaw in software that sits on an operator screen, a till, or a server is a direct path into the business.

The good news is narrow but real. TeamViewer says there is no indication the chain has been exploited and that, to the best of its knowledge, it was not publicly known before the bulletin. Fixed versions exist for every supported platform, including the old 14.7 and 13.2 lines and the Windows 7 and 8 builds. This is a patch-now story, not a breach story, as long as the patching actually happens. The risk grows with every week an unattended install stays on an old version while the technical details move closer to publication.

## What should you do today?

Find every install, update it to the fixed version for its line, or stop the service until you can. TeamViewer urges all users to update immediately, and where an immediate update is not possible, it recommends stopping the TeamViewer applications and services on the affected devices until the update is applied.

Start with an inventory, because you cannot patch what you have not found. Search office PCs, servers, panel and equipment computers, and maintenance tablets for TeamViewer, including Host and QuickSupport that a vendor installed, and record the version and whether it runs unattended. Ask each vendor who supports your equipment, in writing, whether their package supports the fixed version, and who is responsible for updating their installs. If you find a version older than the 13.2 line, the bulletin lists no fixed build for it, so plan to remove or replace it. On the 14.7 and 13.2 lines, the Full Client can only be updated from inside the program, so someone needs hands on each machine or a working remote session through another route.

Then fix the habit that made this urgent. Replace always-on vendor access with an approved route: named accounts for each person, multifactor authentication, approval for each session, time limits, and session recording where your tools support it. Block TeamViewer traffic where it is not approved, so a forgotten install cannot quietly reconnect. Example scenario (illustrative, not a real case): a 15-person firm finds Host running unattended on a warehouse PC, installed by a label-printer vendor in 2023 on the 14.7 line. The firm updates it in-product to 14.7.48883, asks the vendor to confirm support in writing, and switches the account to approval-based access. Total cost: one afternoon. Our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers the wider basics, and [what is a VPN and do you need one](/articles/what-is-a-vpn-do-you-need-one) explains where a VPN fits next to remote support tools.

One more check is worth doing while you are in there. Review who can connect to each device and remove partners, accounts, and saved access that nobody recognises or nobody needs anymore. Unattended access granted to a contractor three years ago rarely gets revoked on its own, and every standing permission is a door that stays open after the patch. While you review, turn on two-factor authentication for the TeamViewer accounts your own team uses, and set a calendar reminder to check versions again in 30 days, because the next bulletin will not wait for a convenient week. Write down what you found, what version each device now runs, and who owns the next update. That short record is what turns a one-time scramble into a routine, and it is the difference between a business that patches in a day and one that finds out from the news.

## FAQ

### Is there any sign attackers are using this flaw?

No, as of TeamViewer's December 7, 2026 bulletin. TeamViewer says there is no indication the chain has been exploited and that it was not publicly known before the bulletin, to the best of its knowledge. That can change, which is why updating now matters more than waiting for proof of attacks.

### I updated TeamViewer recently. Am I covered?

Only if you reached the fixed version for your line: 15.84.7 on current desktop clients, 15.64.12 on the Windows 7 and 8 line, 14.7.48883 or the 13.2 builds on older lines, and the listed mobile builds. Check the version number on each device instead of trusting that an update happened. Anything lower needs updating.

### Our vendor cannot connect anymore. Is that this?

Possibly. TeamViewer's server-side protection means a device on an affected version only accepts connections from partners that connected successfully before, and new connections wait until the device is updated. Updating the device to the fixed version is the remedy. The protection does not replace the update, TeamViewer says.

### What if we cannot update a machine today?

Stop the TeamViewer applications and services on it until you can, which is TeamViewer's own recommendation. Agree with the equipment vendor how support will work in the meantime, and put a date on the update. Leaving an unattended, unpatched install running because support might be needed is the riskiest option on the table.

## How we checked

We opened Red Tiger Security's advisory on bulletin TV-2026-1017, published December 7, 2026, on December 13, 2026, and took the fixed versions, severity score, and server-side protection from it, with TeamViewer's bulletin as the underlying source. Technical details of the chain are withheld by TeamViewer, so we make no claim about how it works or which settings affect it. Exploitation status is TeamViewer's statement as of December 7, 2026 and may change. Internal links were checked live on December 13, 2026.

## Sources

1. Red Tiger Security, "Critical TeamViewer Flaw Chain Lets Attackers Run Code Without a Login", December 7, 2026, opened December 13, 2026. https://www.redtigersecurity.com/advisory/teamviewer-cve-2026-125690-rce-chain
2. TeamViewer, security bulletin TV-2026-1017, December 7, 2026, as cited in source 1. https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/

## Read next

- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
- [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams)
- [What is a VPN and do you need one?](/articles/what-is-a-vpn-do-you-need-one)
