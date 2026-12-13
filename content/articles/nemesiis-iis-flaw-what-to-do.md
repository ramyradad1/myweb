---
slug: nemesiis-iis-flaw-what-to-do
title: "NemesIIS IIS Flaw: Patch, Reboot, Then Check"
metaDescription: "The NemesIIS flaw in Microsoft IIS is being exploited now, with ransomware reported December 12, 2026. Here is what server owners must patch, reboot, and check."
category: security-privacy
tags:
  - nemesiis
  - iis
  - cve-2026-142748
  - windows-server
  - ransomware
hero: /images/articles/nemesiis-iis-flaw-what-to-do-hero.jpg
heroCredit: "Photo: Derrick Coetzee, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg)"
heroAlt: "Rows of black server racks in a bright data center aisle"
author: Ramy Radad
date: 2026-12-13
lastUpdated: 2026-12-13
---

<!-- Alternate title: CVE-2026-142748: What Server Owners Must Do -->

If your business runs a Windows web server, install Microsoft's December 8, 2026 .NET Framework update and the December 10 IIS update, then reboot the server today. This is the short answer from Technify, by Ramy Radad, based on sources opened December 13, 2026, because attackers are exploiting this flaw right now.

The flaw is called NemesIIS and tracked as CVE-2026-142748. Microsoft released fixes on December 8, 2026, and exploitation was observed the next day. By December 12, the security firm Huntress had seen at least 3,395 impacted servers in about 3,066 organizations, and ransomware had been deployed in a limited number of incidents. The table below sums up what matters.

| Question | Answer |
|---|---|
| What is affected | IIS web servers running ASP.NET on .NET Framework |
| How bad | One crafted web request, no login needed, can run code on the server |
| Fix | December 8 .NET Framework update plus December 10 IIS update, then reboot |
| Deadline that passed | CISA federal deadline December 12, 2026 |
| After patching | Check for break-in signs; patching does not remove what attackers left |
| No fix exists for | Windows Server 2012 and 2012 R2 |

## What is the NemesIIS flaw, in plain words?

NemesIIS is a code injection flaw in the part of ASP.NET that compiles web pages while the server runs. A specially crafted web address can slip attacker code into that process, so the server runs the attacker's commands with no password and no user clicking anything.

Microsoft released fixes on December 8, 2026 for websites running on Microsoft IIS and .NET Framework, according to Huntress, which observed exploitation against multiple IIS servers on December 9, including requests that ran commands on the server. The flaw is rated CVSS 9.8, near the top of the severity scale, in the public vulnerability record. Modern .NET Core and .NET 5 and later applications are not affected, because they do not use the older compilation pipeline. The risk sits with classic ASP.NET on .NET Framework, which many older business websites, Exchange Outlook on the web, SharePoint, and remote access portals still use.

That last point is why small companies should care even if they never wrote a line of code. If a vendor installed a Windows server for your email, your file portal, or your booking system years ago, it may be running IIS with ASP.NET today, reachable from the internet, and nobody on your team may know it exists. The first job is not patching. It is finding out whether you have such a server at all, including the one in a closet that everyone forgot.

## How fast did the attacks spread?

Very fast. New compromises peaked at about 145 servers per hour on the evening of December 9, 2026, then fell to about three per hour by the afternoon of December 11, a drop of roughly 98 percent, according to Huntress. The total still reached at least 3,395 servers in about 3,066 organizations by December 12.

Those numbers come from one firm's view of its partner environments, so they are a floor, not a census of the whole internet. On nearly a third of impacted servers, attackers went beyond the first exploit and deployed payloads, set up persistence, or ran commands by hand. Huntress observed competing cryptominers, hidden administrator accounts with remote access enabled, delivery through Cloudflare tunnels, and theft of stored credentials and ASP.NET machine keys. Machine keys matter because they sign sign-in cookies; stolen keys can let attackers return long after the patch, which is why security guidance says to rotate them on exposed servers.

The United States Cybersecurity and Infrastructure Security Agency, CISA, added the flaw to its Known Exploited Vulnerabilities catalog on December 9, 2026, with a remediation deadline of December 12 for federal civilian agencies and a flag for known ransomware campaign use. That deadline binds federal agencies, not private companies in the US or Europe, but it is a useful outer limit: the government gave its own agencies three days. On December 12, Huntress reported ransomware deployed shortly after exploitation in a limited number of incidents, all on Windows Server 2012 R2 hosts, which no longer receive security patches. Files were encrypted with a .sorry extension after database services were shut down.

## What should you do today?

Install both updates, then reboot, in that order, starting with any server reachable from the internet. Microsoft's guidance, relayed by Huntress on December 11, 2026, is to install the December 8 .NET Framework update and the December 10 out-of-band IIS update, then reboot. Restarting IIS alone is not enough.

The reboot is the step people skip, and it is the step that makes the fix real. Huntress warns that a server is not patched until it has been rebooted, because the vulnerable code stays loaded in memory while the reboot is pending, and some servers were compromised after the update was installed but before the restart. Unpatched servers released from isolation were compromised again within 5 to 15 minutes. So the sequence is: patch, reboot, confirm the server came back on the fixed build, and only then treat it as protected.

If you run Windows Server 2012 or 2012 R2, there is no patch and none is expected, because both are past the end of Extended Security Updates. Huntress puts those at about 8 percent of impacted servers and is blunt about the options: rebuild from a known-good backup, take the server off the internet or put it behind a VPN, and make migrating to a supported Windows Server version a priority. Cleaning such a server does not remove the vulnerability, and the December 12 ransomware cases were exactly on this platform. If a supplier tells you the old server is fine because it was cleaned, that is not a fix. It is a delay.

## Why is patching alone not enough?

Patching closes the door, but it does not remove anything an attacker already left inside. Huntress states this directly: installing the patches will not remove payloads, persistence, or hidden accounts, and its team expects attackers to return to patched servers that were never fully cleaned up, which it is already observing.

So treat any server that was reachable from the internet and unpatched between December 8 and your reboot as possibly compromised, and check it. Look for new administrator accounts, remote access switched on, scheduled tasks you do not recognise, web shell files in website folders, and signs that credentials or machine keys were read. Rotate ASP.NET machine keys and the secrets the application can read, because stolen keys survive the patch. Microsoft published its own analysis and guidance on December 11, 2026, describing opportunistic scanning followed by exploitation and reconnaissance, including use of an automated attack framework called ARTEX. Automation is why the spread was measured in hours: scanning, exploiting, and post-breach steps now run as one repeatable workflow.

Example scenario (illustrative, not a real case): a 20-person firm patches its Exchange server on December 13 and reboots, then finds a hidden admin account created on December 10. The patch worked, but the firm still has an intruder problem, and the right move is incident response and credential rotation, not relief. Our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers the basics that make this kind of week less painful, and the [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams) covers the data side. If you are not sure whether a VPN helps here, [what is a VPN and do you need one](/articles/what-is-a-vpn-do-you-need-one) explains where it fits and where it does not.

## FAQ

### Am I affected if my website is not on Windows?

Probably not by this flaw. NemesIIS affects Microsoft IIS servers running ASP.NET on .NET Framework. Modern .NET Core and .NET 5 and later are not affected. But check the services around your website, such as Exchange Outlook on the web, SharePoint, or a remote access portal, because those often run on IIS even when the public site does not.

### I installed the update. Am I done?

Not until the server has rebooted and you have checked for break-in signs. Huntress warns that vulnerable code stays in memory until the restart, and patching does not remove payloads, hidden accounts, or stolen machine keys. Patch, reboot, rotate machine keys on exposed servers, and look for persistence before you call it finished.

### What if we still run Windows Server 2012 R2?

There is no fix, and none is expected, because the platform is past the end of Extended Security Updates. The December 12, 2026 ransomware cases Huntress reported were on Server 2012 R2. Take it off the internet or put it behind a VPN, rebuild from a known-good backup if it was exposed, and plan migration to a supported version now.

### How many servers were hit?

Huntress had seen at least 3,395 impacted servers in about 3,066 organizations as of December 12, 2026, in the environments it watches. That is a floor from one firm's telemetry, not a total for the whole internet. New compromises slowed from about 145 per hour on December 9 to about three per hour on December 11.

## How we checked

We opened the Huntress NemesIIS investigation, including its December 11 and December 12, 2026 updates, on December 13, 2026, and took the server counts, attack patterns, and patch guidance from it, with Microsoft's December 8 and December 10 updates and December 11 analysis as relayed there. CISA catalog dates and the December 12 federal deadline are from the public Known Exploited Vulnerabilities record as reported on December 13, 2026. We did not scan any server, test any exploit, or verify any individual company's exposure. Counts are one firm's telemetry and will change. Internal links were checked live on December 13, 2026.

## Sources

1. Huntress, "Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET", updates December 11 and 12, 2026, opened December 13, 2026. https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
2. CISA Known Exploited Vulnerabilities catalog entry for CVE-2026-142748, added December 9, 2026, federal deadline December 12, 2026, as reported December 13, 2026. https://www.cisa.gov/known-exploited-vulnerabilities-catalog

## Read next

- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
- [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams)
- [What is a VPN and do you need one?](/articles/what-is-a-vpn-do-you-need-one)
