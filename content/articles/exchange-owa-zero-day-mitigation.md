---
slug: exchange-owa-zero-day-mitigation
title: "Exchange OWA Zero-Day: Apply Mitigation M2"
metaDescription: "Microsoft disclosed an exploited Exchange OWA zero-day on December 6, 2026 with no patch yet. Here is how to apply and verify mitigation M2."
category: security-privacy
tags:
  - microsoft-exchange
  - owa
  - zero-day
  - cve
  - mitigation
hero: /images/articles/exchange-owa-zero-day-mitigation-hero.jpg
heroCredit: "Photo: Derrick Coetzee, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg)"
heroAlt: "Rows of black server racks in a data center aisle"
author: Ramy Radad
date: 2026-12-14
lastUpdated: 2026-12-14
---

<!-- Alternate title: CVE-2026-145693: Exchange Mitigation Guide -->

If your business runs its own Exchange servers, make sure mitigation M2 is applied on every Exchange Server SE machine today, then verify it instead of assuming. This is the short answer from Technify, by Ramy Radad, based on sources opened December 14, 2026, after Microsoft disclosed the flaw on December 6, 2026.

Microsoft disclosed CVE-2026-145693, a flaw in Outlook on the web on on-premises Exchange Server, and said exploitation has been detected. There is a mitigation but no permanent fix, and the December 2026 Exchange security updates released on December 8 do not include one. Exchange Online is not affected. The table below sums up who is at risk.

| What you run | Position |
|---|---|
| Exchange Online (Microsoft 365) | Not affected |
| Exchange Server SE, any update level | Affected; mitigation available, fix to come |
| Exchange Server 2016 or 2019 | Out of support, permanently vulnerable |
| Hybrid setup | Cloud mailboxes safe; on-premises servers need mitigation |
| Severity | Critical, CVSS 9.3, spoofing |
| CISA | Added December 7, 2026; federal deadline December 10 |

## What does the flaw do, in plain words?

An attacker sends a specially crafted email, and if the user opens it in Outlook on the web and certain interaction conditions are met, arbitrary JavaScript runs in the browser context. Microsoft says the attacker could execute script in that user's session and read or send mail as that user.

That is a cross-site scripting flaw, rated Critical with a CVSS score of 9.3 and titled a spoofing vulnerability. The attacker needs no account: anyone who can send email to the organisation can try. Microsoft has not said who is exploiting it or how widely. This is not the Outlook flaw from November, which was in the classic Outlook app on Windows and was fixed by updating Outlook. This one is on the Exchange server itself, in its web interface, so updating Outlook on a PC does nothing for it. The server administrator has to act, which is why small businesses that outsource email to a local provider should ask that provider, in writing, whether mitigation M2 is applied and verified on the servers holding their mailboxes.

The December update is still worth installing, because it fixes other vulnerabilities, but Microsoft is clear that the permanent fix for this flaw is not yet available and will come in a future Exchange Server SE update, with no date given. Until then, mitigation is required. That sentence is the whole story: a known, exploited flaw, a working mitigation, and no patch. Businesses that treat the December update as the fix will believe they are protected when they are not, unless the mitigation is separately applied and checked. The same week brought a second exploited flaw affecting Exchange web access, the NemesIIS issue we covered in our [NemesIIS IIS flaw guide](/articles/nemesiis-iis-flaw-what-to-do), which is another reason December is not a month to defer Exchange maintenance.

## How do you apply the mitigation?

Microsoft says the mitigation is exactly the same as for the May 2026 Exchange zero-day, and servers that still have that mitigation in place are already mitigated for this flaw. The automatic route is recommended: the Exchange Emergency Mitigation Service applies it on its own if the server is on the June 2026 update or newer and can reach Microsoft.

The service is enabled by default, checks every hour, and needs outbound access to officeclient.microsoft.com on port 443. It will not be able to check for new mitigations if the server runs a version older than June 2026, which is a quiet trap for servers that fell behind during the year. For servers that cannot use the automatic service, such as disconnected or air-gapped environments, Microsoft provides the Exchange on-premises Mitigation Tool, run in an elevated Exchange Management Shell with the CVE specified. Either route ends at the same place: mitigation M2 applied on every Exchange SE server, not just the one facing the internet.

Expect side effects and warn users before they report them as new faults. Microsoft lists four: OWA Print Calendar stops working, inline images might not display correctly in the reading pane, a calendar health set may show unhealthy and trigger monitoring alerts, and published calendars may fail with error 500. The workaround for the first two is to use Outlook on the desktop. None of these is a reason to skip the mitigation on an exploited flaw, but telling staff in advance prevents the helpdesk from undoing it while chasing a calendar complaint. There is also a browser gap: mitigations do not work if the client used to access OWA is Internet Explorer or Edge in Internet Explorer mode, because the mitigation relies on a Content Security Policy those browsers do not support. Anyone still reaching webmail that way needs a current browser today.

## How do you prove it is really applied?

Do not assume. Microsoft gives two ways to check: run the Exchange Health Checker, whose report includes a section on mitigation service results, or ask Exchange directly which mitigations are applied and which are blocked on every server.

Mitigation M2 is the one listed for this flaw and the May flaw. If it is missing, or listed as blocked, the server is not protected, whatever the update history says. The Application event log also records the service's work, with events for successful actions and an error event for problems such as not reaching Microsoft's service. CISA marked the entry for forensic triage and told federal agencies to immediately apply and verify Microsoft's recommended mitigations. That apply-and-verify pairing is the right standard for a private business too. Microsoft's posts give no indicators of compromise, so a reasonable step is to ask users who read mail in OWA before the mitigation was in place to report messages in Sent Items they did not write, and to treat any confirmed case as a security incident.

For organisations still on Exchange 2016 or 2019, there is no mitigation path that ends well. Microsoft says those versions should be considered permanently vulnerable, are no longer tested for vulnerabilities, and should be upgraded immediately, to Exchange SE or Exchange Online. Before old servers are switched off, export the mailboxes that must be kept, such as former staff or records mailboxes, and verify the exports are complete. Example scenario (illustrative, not a real case): a 25-person firm discovers its provider runs Exchange 2019, asks for the migration plan in writing, and moves mailboxes to Microsoft 365 in January instead of renewing a support contract for a permanently vulnerable platform. Our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers the wider basics while that move is planned.

One operational point deserves emphasis before the holidays. Exchange maintenance in December competes with change freezes, staff leave, and the assumption that email simply works. This flaw removes that assumption for any business still running its own servers. Put a named owner on the mitigation check, a date on the December update, and a calendar entry to watch for the permanent fix announcement, so the mitigation is removed only when Microsoft says the fix has shipped and been installed. Mitigations left in place forever cause their own side effects, and mitigations removed early reopen an exploited flaw. The record of who verified M2, on which servers, and on what date is the document that proves diligence to customers, insurers, and auditors if mail is ever read or sent by someone else. Keep it with the change log, not in a chat thread.

## FAQ

### Is Microsoft 365 or Outlook.com affected?

No. Microsoft says Exchange Online is not impacted by this vulnerability, and Outlook.com is not on-premises Exchange. If every mailbox is in Microsoft 365 and you run no Exchange servers of your own, there is nothing to do for this flaw. Hybrid setups still need the mitigation on their on-premises servers.

### Does the December 2026 Exchange update fix it?

No. Microsoft says the permanent fix is not yet available and will come in a future Exchange Server SE update, with no date given. Install the December update for its other fixes, keep mitigation M2 in place, and verify it with Health Checker or by listing applied mitigations on each server.

### We applied the May mitigation. Are we covered?

Yes, if it is still in place. Microsoft says the mitigation is exactly the same as for the May 2026 zero-day, and servers with that mitigation still applied are already mitigated for this flaw. Check rather than remembering: M2 should appear as applied, not blocked, on every Exchange SE server.

### What about Exchange 2016 and 2019?

There is no fix and none is planned. Microsoft says those versions should be considered permanently vulnerable and upgraded immediately. Plan the move to Exchange Server SE or Exchange Online, export mailboxes that must be kept, and do not let a support renewal disguise a platform that will never be patched again.

## How we checked

We opened Mailtria's guide to the flaw, published December 12, 2026, on December 14, 2026, and took the affected versions, mitigation steps, side effects, and verification commands from it, with Microsoft's Exchange Team posts of December 6 to 10, 2026 and the CISA catalog entry of December 7, 2026 as underlying sources. Who is exploiting the flaw and how widely is not stated by Microsoft and is reported here as unknown. Internal links were checked live on December 14, 2026.

## Sources

1. Mailtria, "Exchange OWA zero-day CVE-2026-145693: what to do now", December 12, 2026, opened December 14, 2026. https://mailtria.com/blog/exchange-server-owa-zero-day-december-2026

## Read next

- [NemesIIS IIS flaw: patch, reboot, then check](/articles/nemesiis-iis-flaw-what-to-do)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
- [What is a VPN and do you need one?](/articles/what-is-a-vpn-do-you-need-one)
