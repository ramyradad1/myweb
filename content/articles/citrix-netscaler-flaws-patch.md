---
slug: citrix-netscaler-flaws-patch
title: "Citrix NetScaler Flaws: Patch This Week"
metaDescription: "Citrix patched 12 NetScaler flaws including CVE-2026-141110 at CVSS 9.4. Update to 14.1-73.64 or 13.1-64.43 and check the SVM interface."
category: security-privacy
tags:
  - citrix
  - netscaler
  - cve
  - patching
hero: /images/articles/citrix-netscaler-flaws-patch-hero.jpg
heroCredit: "Photo: 19-inch rackmount Ethernet switches and patch panels.jpg (CC BY-SA 4.0), via Wikimedia Commons. https://commons.wikimedia.org/wiki/File:19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg"
heroAlt: "Rear of servers and cables inside a data center rack"
author: Ramy Radad
date: 2026-12-16
lastUpdated: 2026-12-16
---

<!-- Alternate title: NetScaler CVE-2026-141110: What to Do -->

Update NetScaler ADC, Gateway and SVM to 14.1-73.64 or 13.1-64.43 this week, because Citrix patched 12 flaws led by an unauthenticated authentication bypass scored 9.4. This is the short answer from Technify, by Ramy Radad, based on sources opened December 16, 2026.

The list includes CVE-2026-141110 at CVSS 9.4, three flaws at 9.3, and one at 8.8, across NetScaler versions 13.1 and 14.1. A suspected AI-agent attack exploiting a critical NetScaler flaw has been reported but is not yet confirmed. The table below sums up the action.

| Item | Detail |
|---|---|
| Flaws patched | 12 in NetScaler ADC, Gateway and SVM |
| Lead flaw | CVE-2026-141110, CVSS 9.4, unauthenticated SVM authentication bypass |
| Also fixed | CVE-2026-141111, CVE-2026-141112, CVE-2026-141113 at 9.3; CVE-2026-141120 at 8.8 |
| Update to | 14.1-73.64 or 13.1-64.43; FIPS and NDcPP builds per Citrix CTX697390 |
| Exposure rule | Keep the SVM management interface off untrusted networks |

## Why do gateway flaws get exploited first?

Because the gateway is the front door. NetScaler ADC and Gateway sit at the edge, terminating remote access for staff and applications, so an authentication bypass there is not one compromised server; it is a path past the control that decides who gets inside at all.

The lead flaw is in SVM, the management component, which is why the standing guidance matters as much as the patch: keep the SVM management interface off untrusted networks. Management interfaces reachable from the internet convert a serious flaw into an immediately scannable one, and December's exploited list is full of exactly that pattern, from [VMware vCenter](/articles/vmware-vcenter-flaw-exploited-patch) to [ONLYOFFICE Workspace](/articles/onlyoffice-workspace-flaw-upgrade) to the [FortiManager flaw](/articles/fortimanager-flaw-exploited-what-to-do). Reporting describes attackers exploiting the recently patched NetScaler flaw with what one firm believes was an AI pentest agent that spent six hours stealing configuration and testing bind shells. That attribution is unconfirmed, and this article treats it as such; the operational lesson does not depend on it. Configuration theft from a gateway is serious because configurations hold network maps, certificates references, authentication settings, and the shape of everything behind the edge. Six hours of quiet activity also underlines that edge appliances need logging and review, not just patching.


![Kabelgewirr (10564703354).jpg](/images/articles/citrix-netscaler-flaws-patch-inline-1.jpg)

*Photo: Kabelgewirr (10564703354).jpg (CC BY 2.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3AKabelgewirr_%2810564703354%29.jpg).*

## What should administrators do today?

Update every NetScaler ADC, Gateway and SVM instance to 14.1-73.64 or 13.1-64.43 as applicable, using the FIPS and NDcPP builds in Citrix CTX697390 where those apply, then verify versions on the appliances themselves. Include standby nodes, test appliances, and the unit at the branch office nobody remembers.

Sequence the work like any edge change: back up configurations first, confirm high-availability pairs will fail over cleanly, patch the standby, verify, fail over, patch the former primary, and watch authentication success rates afterward so a patch does not become an outage. Then review logs and configurations for the exposure period: unknown administrator accounts, changed authentication policies, new bind shells or listeners, and configuration downloads you cannot explain. If configuration theft is plausible, rotate secrets the appliance could reach and review certificates. Confirm the SVM management interface is reachable only from administrator networks, and test that from outside rather than trusting the diagram. For the wider programme, the [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers edge patching discipline, and [how to check if your email was in a data breach](/articles/how-to-check-if-your-email-was-in-a-data-breach) helps staff accounts that may have been targeted through the gateway.

Example scenario (illustrative, not a real case): a firm patches its main gateway pair on Tuesday, then scans its own address space and finds a NetScaler SVM interface from an old project still answering. Closing that exposure is the difference between a completed change ticket and an actually reduced risk.

## How should you treat the AI-agent report?

As unconfirmed, and as a prompt to check your own logs rather than as a headline to repeat. One firm believes an AI pentest agent spent six hours stealing configuration and testing bind shells; other reporting explicitly says the suspected AI-agent exploitation is not yet confirmed.

That distinction matters for decisions. You do not need the attribution to justify patching: 12 flaws with a 9.4 unauthenticated bypass justify it alone. What the report usefully suggests is tempo and patience: automated tooling can work an edge appliance methodically for hours, so detection that only looks for noisy, fast attacks will miss the quiet kind. Review authentication logs across days, not minutes, and alert on configuration changes and downloads as events in themselves. Keep the claim labelled correctly in internal reporting too, because overstating attribution today undermines credibility when a confirmed incident needs belief tomorrow. Patch, verify, review, restrict management access: that sequence holds whatever wrote the exploit.

Keep an edge inventory that would survive staff changes: every gateway, load balancer, and management interface, its version, its owner, and the date it was last verified from the appliance itself. December's exploited list keeps landing on edge and management systems because they are reachable, valuable, and often owned by everyone and therefore no one. A named owner per appliance, with patch dates recorded, is the cheapest control in this entire article. Test failover before you need it during an incident, and keep configuration backups offline from the appliance so a compromised unit cannot take its own recovery with it. Review certificate expiry at the same time, since gateway work is when expired or soon-to-expire certificates are cheapest to fix. Brief leadership plainly: which appliances were exposed, which are patched and verified, what log review found, and what remains with dates. That one paragraph, kept with the change record, is the difference between an organisation that patched and one that can prove it patched, which matters to insurers, auditors, and customers alike.

Schedule a second review one week after patching: authentication logs, configuration changes, and management-interface reachability checked again against a calmer baseline, with the incident record closed by findings and dates. Quiet misuse of stolen configuration material often surfaces after the first response ends, and the second look is cheap insurance. Put the date in the calendar now, while ownership is clear.

A final word on evidence: keep the screenshots, version screens, log extracts, and reset confirmations from this work in one dated folder, however small your team is. When a customer, insurer, or auditor later asks what you did about a named December flaw, that folder is the answer, and reconstructing it from memory months later never convinces anyone. It also makes the next incident faster, because the new responder inherits facts instead of folklore. Good security work that leaves no record still protects you, but it cannot prove it, and proof is increasingly part of the job for firms of every size. Ten minutes of filing at the end of the incident is the cheapest credibility you will ever buy, and it turns urgent patching from a private scramble into a visible, repeatable habit that leadership can fund with confidence.

Tell the people affected what you did, in plain language and without minimising. Staff and partners who hear clearly what happened, what changed, and what to watch for become part of the defence; people left to rumour fill the gap with worse stories and weaker habits. One honest paragraph, sent once, with a named contact for questions, is enough. It also sets the expectation that the next notice will be equally direct, which is how security communication earns the attention it needs when minutes matter.


![19-inch rackmount Ethernet switches and patch panels.jpg](/images/articles/citrix-netscaler-flaws-patch-inline-2.jpg)

*Photo: 19-inch rackmount Ethernet switches and patch panels.jpg (CC BY-SA 4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3A19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg).*

## FAQ

### Which versions fix the NetScaler flaws?

Update NetScaler ADC, Gateway and SVM to 14.1-73.64 or 13.1-64.43, with FIPS and NDcPP builds per Citrix CTX697390 where applicable, per December 16, 2026 guidance. Verify the running version on each appliance, including standby and test units, after the change.

### What is CVE-2026-141110?

An unauthenticated authentication bypass in NetScaler SVM scored CVSS 9.4, the lead item among 12 patched flaws that also include three at 9.3 and one at 8.8, across versions 13.1 and 14.1. Keep the SVM management interface off untrusted networks.

### Was an AI agent really used in an attack?

Not confirmed. One firm believes an AI pentest agent spent six hours stealing configuration and testing bind shells after exploitation of the recently patched flaw; other December 16, 2026 reporting says the suspected AI-agent exploitation is not yet confirmed. Patch and review logs either way.

### What should log review look for?

Unknown administrator accounts, changed authentication policies, new listeners or bind shells, and configuration downloads during the exposure period. If configuration theft is plausible, rotate reachable secrets and review certificates, and confirm management interfaces answer only to administrator networks.

## How we checked

We opened December 16, 2026 threat briefings on the Citrix NetScaler patch set on December 16, 2026, and took flaw counts, scores, fixed versions, and the unconfirmed AI-agent report from them, labelling confirmation status as reported. We did not test appliances ourselves. Internal links were checked live on December 16, 2026.

## Sources

1. SecureCyberVM, "Daily Threat Briefing: 16 December 2026", December 16, 2026, opened December 16, 2026. https://securecybervm.com/daily-threat-briefing-2026-12-16/
2. ThreatFeed, "Cyber Threat Daily Brief, December 16, 2026", December 16, 2026, opened December 16, 2026. https://threatfeed.cloudtrex.eu/article/2026-12-16-daily-brief-2026-12-16

## Read next

- [VMware vCenter flaw exploited: patch and check SSO](/articles/vmware-vcenter-flaw-exploited-patch)
- [FortiManager flaw exploited: what to do](/articles/fortimanager-flaw-exploited-what-to-do)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
