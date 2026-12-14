---
slug: windows-11-privacy-settings-to-change-first
title: "Windows 11 Privacy Settings to Change First"
metaDescription: "Five Windows 11 privacy settings worth changing today: optional diagnostic data, advertising ID, location, speech recognition, camera and microphone."
category: windows
tags:
  - windows-11
  - privacy
  - settings
  - telemetry
  - microsoft
hero: /images/articles/windows-11-privacy-settings-to-change-first-hero.jpg
heroCredit: "Photo: Derrick Coetzee, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:Rear_of_rack_at_NERSC_data_center_-_closeup.jpg)"
heroAlt: "Server rack rear with white ethernet cables and blue displays"
author: Ramy Radad
date: 2026-12-14
lastUpdated: 2026-12-14
---

<!-- Alternate title: Windows 11 Privacy: Five Switches to Turn Off -->

Turn off optional diagnostic data, the advertising ID, and personalized offers first, then limit location, online speech recognition, and camera and microphone access. This is the short answer from Technify, by Ramy Radad, based on sources opened December 14, 2026, checked against Microsoft's own support pages.

Your Windows 11 privacy settings decide how much information your PC sends out while you simply use it, and several of the most important switches are buried a few menus deep. Five of them are worth checking today, and nearly all sit under Settings, Privacy and security. The table below sums up each setting, what it shares, and where to switch it off.

| Setting | What it shares | Where to switch it off |
|---|---|---|
| Optional diagnostic data | App usage, device health, websites browsed, error reports | Privacy and security, Diagnostics and feedback |
| Advertising ID | Per-account ID apps use to link data for ad targeting | Privacy and security, Recommendations and offers |
| Personalized offers | Tips and ads based on your Windows activity | Privacy and security, Recommendations and offers |
| Location | Device position for apps | Privacy and security, Location |
| Online speech recognition | Your voice, sent to Microsoft's cloud as text | Privacy and security, Speech |
| Camera and microphone | Per-app access to camera and microphone | Privacy and security, Camera / Microphone |

## Which settings share the most, in plain words?

Optional diagnostic data shares the most. Windows sends two layers: required diagnostic data covers your device, its settings and capabilities, and whether it is performing properly, while optional data adds how you use apps and features, device health information, websites you browse, and enhanced error reporting.

Microsoft's documentation for IT admins says optional data adds the websites you browse and search terms in Microsoft's browsers, which programs you launch and for how long, and fuller crash reports that may contain parts of a document you had open. That last point surprises people: a crash report can carry fragments of the file you were working on. Turning optional data off leaves only the required minimum, which keeps flowing on Windows 11 Home and Pro no matter what you choose. Be clear about that limit: these switches cut optional sharing and personalization, they do not stop all telemetry, and any guide promising total silence is overselling. On the same page, turn off the inking and typing improvement option, so Microsoft stops using samples of your typing and handwriting to improve its services.

The advertising ID is a unique identifier Windows creates for each user account, which apps and their ad networks use to link data about you and show more relevant ads. Turning it off will not reduce the number of ads you see, only how targeted they are, Microsoft says. Personalized offers sit next to it: tips, ads, and recommendations based on your Windows activity, which can combine diagnostic data with account information and your use of other Microsoft services. Both switches live under Privacy and security, Recommendations and offers on current builds, a page Microsoft is in the middle of renaming, so on older builds look under General. If a label does not match, type the setting's name into the search box in Settings, because Microsoft rolls changes out gradually and menu names move between builds.

## What about location, speech, camera and microphone?

Limit location to apps that need it, turn off online speech recognition if you do not dictate, and review camera and microphone access app by app. These four decide what your PC senses about you and your surroundings, which is a different kind of sharing from usage data.

Location has two controls under Privacy and security, Location: a device-wide master switch only an administrator sees, and a per-account list of which apps may access location. If nothing on the PC needs your location, turn the master switch off. Otherwise work through the app list and turn off each app that does not need it. Microsoft adds two caveats worth knowing: Windows tries to share precise location during an emergency call regardless, and some third-party apps can estimate location from your IP address, Bluetooth, or a cellular modem, so the switch controls the Windows location service, not every possible estimate. Windows stopped keeping location history on the device in March 2025; stored location activity in your Microsoft account is cleared from the privacy dashboard.

Online speech recognition sends your voice to Microsoft's cloud to be turned into text. If you never dictate, turn it off under Privacy and security, Speech, and nothing you use daily will miss it. Camera and microphone access are per-app lists under Privacy and security, and the review takes two minutes: turn off every app you do not recognise or that has no reason to see or hear you, especially anything installed once for a single meeting. Example scenario (illustrative, not a real case): a home-office worker finds a screen-recording trial from last year still holding camera and microphone access, removes it, and keeps only the meeting app actually in use. That is the whole point of the review: access granted in a hurry rarely gets revoked on its own.

## How do you do the whole pass in ten minutes?

Open Settings, Privacy and security, and work down the list in order: Diagnostics and feedback, Recommendations and offers, Location, Speech, then Camera and Microphone. Each switch takes under a minute, and the order puts the broadest sharing first in case you run out of time.

Start at Diagnostics and feedback: turn off Send optional diagnostic data, and turn off the inking and typing improvement option on the same page. If the options are greyed out, your PC may be managed by an employer or school, and policy overrides the switch, so ask your admin instead of fighting it. Move to Recommendations and offers: turn off personalized offers and the advertising ID, and check the neighbouring switches for website access to your language list and Start and search personalization while you are there. Then Location, Speech, Camera, and Microphone, app by app. Finish in the Microsoft account privacy dashboard, where stored activity such as location can be cleared, because device switches control future sharing while the dashboard controls what is already stored.

Repeat the pass after each major Windows update, because new features arrive with new switches and renamed pages. The current version is 26H2, which reached general availability on September 29, 2026, and paths in this guide match current builds and 25H2. For the wider account picture, our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers passwords and two-factor authentication, and [how to check if your email was in a data breach](/articles/how-to-check-if-your-email-was-in-a-data-breach) covers the data companies already lost. Privacy settings, account security, and breach checks are three different jobs; doing all three is what actually reduces exposure.

A final word on expectations. Privacy settings are controls, not invisibility. Your internet provider still sees connection metadata, websites still see your IP address, and accounts you sign into still know who you are. What these switches do is reduce the optional, background sharing that happens without a decision from you: usage detail, browsing history in diagnostics, ad identity linking, voice sent to the cloud, and apps holding sensor access they never needed. That reduction is worth ten minutes twice a year. Pair it with unique passwords, two-factor authentication, and a breach check, and the remaining exposure is mostly the sharing you chose, which is where control should sit. Revisit the list after major updates, because each release adds features, and each feature arrives with a switch set the way Microsoft prefers, not necessarily the way you would choose.

## FAQ

### Does turning these off stop all data sent to Microsoft?

No. Required diagnostic data keeps flowing on Windows 11 Home and Pro, covering your device, its settings and capabilities, and whether it is performing properly. These switches cut optional sharing and personalization: app usage, websites browsed, enhanced error reports, ad targeting, and sensor access you do not need.

### Will turning off the advertising ID remove ads?

No. Microsoft says turning it off will not reduce the number of ads you see, only how targeted they are. The advertising ID is a per-account identifier apps and ad networks use to link data about you. Turning it off breaks that link; the ad slots remain.

### I cannot find a setting. Where did it go?

Microsoft renames pages between builds. The advertising ID and personalized offers live under Privacy and security, Recommendations and offers on current builds and under General on older ones. Type the setting's name into the search box in Settings. Greyed-out options usually mean the PC is managed by an employer or school.

### Which single setting matters most?

Optional diagnostic data, under Privacy and security, Diagnostics and feedback. It adds app and feature usage, websites browsed, search terms in Microsoft browsers, program launch history, and enhanced crash reports that may contain parts of open documents. Turning it off leaves only the required minimum.

## How we checked

We opened Windows 11 privacy guides checked against Microsoft's own Support and Learn pages, updated December 4, 2026, on December 14, 2026, and took the setting paths, what each switch shares, and its limits from them. Menu names vary by build and Microsoft rolls changes out gradually, so paths may differ on your PC; searching Settings by name is the fallback. We did not test on a reader's machine. Internal links were checked live on December 14, 2026.

## Sources

1. SmashingApps, "Windows 11 Privacy Settings You Should Change Right Now", updated December 4, 2026, opened December 14, 2026. https://www.smashingapps.com/windows-11-privacy-settings/

## Read next

- [How to check if your email was in a data breach](/articles/how-to-check-if-your-email-was-in-a-data-breach)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
- [What is a VPN and do you need one?](/articles/what-is-a-vpn-do-you-need-one)
