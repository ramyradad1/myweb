---
slug: ios-27-3-update-security-fixes
title: "iOS 27.3: Install for 125 Security Fixes"
metaDescription: "Apple released iOS 27.3 on December 14, 2026 fixing more than 125 flaws, including keystroke logging and root access. Which iPhones get it."
category: mobile
tags:
  - ios
  - iphone
  - apple
  - security-update
hero: /images/articles/ios-27-3-update-security-fixes-hero.jpg
heroCredit: "Photo: Apple iPhone 5c (14865204500).jpg (CC BY 2.0), via Wikimedia Commons. https://commons.wikimedia.org/wiki/File%3AApple_iPhone_5c_%2814865204500%29.jpg"
heroAlt: "Open laptop beside a coffee cup on a wooden desk"
author: Ramy Radad
date: 2026-12-16
lastUpdated: 2026-12-16
---

<!-- Alternate title: iPhone Update December 2026: iOS 27.3 -->

Install iOS 27.3 this week if your iPhone offers it, because it fixes more than 125 security flaws, including keystroke logging and root access bugs. This is the short answer from Technify, by Ramy Radad, based on sources opened December 16, 2026, after Apple released the update on December 14, 2026.

Apple released iOS 27.3 and iPadOS 27.3 on December 14, 2026, one of its largest security updates in recent memory, with security notes dated the same day. The fixes span the kernel, FaceTime, Messages, Contacts, iCloud, Siri and WebKit. The table below sums up who gets what.

| Question | Answer |
|---|---|
| Released | December 14, 2026 |
| Flaws fixed | More than 125 in iOS 27.3 |
| iPhones | iPhone 11 and later |
| iPads | Pro 12.9-inch 4th gen and later, Air 4th gen and later, iPad 9th gen and later, mini 6th gen and later |
| Older branch | iOS and iPadOS 26.7.4 also released |
| Build to verify | 24C69 for iOS and iPadOS 27.3 |

## What does the update fix, in plain words?

Two fixes explain the urgency. A BackBoardServices flaw could let an unprivileged app log keystrokes typed in other apps, including apps using secure input mode, which is exactly where passwords and banking details are typed. A kernel use-after-free flaw could let an app gain root privileges and step outside the permission limits normally enforced by the system.

Around those sit a FaceTime sandbox escape, a Messages flaw that could expose a user's credentials, WebKit fixes for the engine behind Safari, and a CoreAudio bug that could expose data in an app's memory when processing harmful web content. Across Apple's operating systems, the December releases address 331 distinct vulnerabilities by one count, with another count putting Apple fixes at 347; either way, this is a broad sweep, not a single-issue patch. Version 27.3 also expands Siri AI actions across Apple apps, including organizing photos and moving email, and switches on the first Apple Intelligence features for users in China. Features are the headline Apple prefers; the security list is the reason to install promptly rather than at the next convenient month.

Timing matters for a second reason this month. WhatsApp has begun logging out iPhone users on vulnerable versions when it detects signs a phone may be compromised, requiring an iOS update before sign-in, because attack kits known as Coruna and DarkSword can infect an iPhone through a booby-trapped website or malicious ad, targeting older iOS ranges. An up-to-date iPhone is therefore not just patched; it is also less likely to be locked out of the apps people rely on daily. If your phone no longer receives updates at all, it is time to replace it, especially if you use it for work email or banking.


![Blackview A60 Smartphone Android mobile phone and folio case.jpg](/images/articles/ios-27-3-update-security-fixes-inline-1.jpg)

*Photo: Blackview A60 Smartphone Android mobile phone and folio case.jpg (CC BY-SA 4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3ABlackview_A60_Smartphone_Android_mobile_phone_and_folio_case.jpg).*

## Which version should you install?

Install the update your device offers in Settings, General, Software Update, after backing up and connecting to power and Wi-Fi. iPhone 11 and later get iOS 27.3; devices staying on the older branch get 26.7.4, which also lists iPhone 11 and later.

Do not chase a version number your phone does not offer. Apple stages branches deliberately, and the offered update is the supported one for your device and region. The 26.7.4 notes include their own serious fixes, such as a Bluetooth issue that could allow an attacker with a paired Bluetooth device to execute code, and a FaceTime sandbox escape, so staying on the older branch is not a reason to skip December. After installing, verify the version and build in Settings rather than assuming a scheduled overnight update finished; Apple lists build 24C69 for both iOS and iPadOS 27.3, giving administrators and careful owners a specific build to check. For work phones and tablets, check the installed version after deployment across the fleet, because a single unpatched executive phone is the one that matters.

Example scenario (illustrative, not a real case): a small firm pushes the update reminder on Monday, checks build numbers on Friday, and finds two phones still on the old version because storage was full. Freeing space and updating those two closes the gap the reminder alone would have missed. If your phone feels slow or warm for a day or two after updating, that is usually background indexing finishing; our [phone slow after update fixes](/articles/phone-slow-after-update-fixes) guide walks through what is normal and what to fix. Back up first using the approach in [best backup software for home users](/articles/best-backup-software-for-home-users-2026) if your photos exist only on the phone.

## What should you do today?

Back up, plug in, join Wi-Fi, and install the offered update, then confirm the version changed. That sequence takes minutes of attention and removes more than 125 known flaws from a device that holds your email, photos, banking apps and two-factor codes.

While you are in settings, review the basics that updates do not fix for you: a strong device passcode, Face ID or Touch ID enabled, Find My on, and automatic updates turned on so the next security release does not wait for a headline. Check app updates in the App Store as well, because compatibility and security fixes for apps arrive separately from iOS itself. If an app asks for accessibility, microphone, camera or location access you do not recognise, remove it; the December Android guidance makes the same point for the other platform, and it applies equally here. For the account side, [how to secure your Google account](/articles/how-to-secure-your-google-account-2026) covers the equivalent passkey and two-step setup, and the [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) puts phone updates in the wider routine.

One caution from the December reporting: a separately disclosed iOS sandbox escape known as hotd0g did not appear to be addressed in the December release, and Apple's notes do not establish a connection. Installing 27.3 is still clearly right; it just is not a claim that every known issue is closed. Keep automatic updates on so the follow-up, whenever it ships, lands without another decision from you.

A practical way to handle the update at home is to pick one evening, back up every family device, and update them together while they charge. Staggering updates across weeks leaves the oldest phone, often the one with the banking app and the weakest passcode, exposed longest. Doing them together also means any app that misbehaves afterward is noticed once, with the fix applied everywhere, instead of rediscovered phone by phone. Check storage before starting, because a full phone is the most common reason an update silently waits, and freeing a few gigabytes of old downloads is faster than troubleshooting a failed install. Afterward, open your banking, email, and authenticator apps once to confirm they still sign in cleanly, and note the new version number where you keep device records. That small closing routine turns an update from a notification you tapped into a verified state you can rely on, which is the difference between hoping a phone is patched and knowing it is. For a household with children or elderly parents, doing this together also prevents the classic outcome where everyone assumed someone else had updated the shared tablet.


![Apple iPhone.jpg](/images/articles/ios-27-3-update-security-fixes-inline-2.jpg)

*Photo: Apple iPhone.jpg (CC BY 2.5), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File%3AApple_iPhone.jpg).*

## FAQ

### Which iPhones get iOS 27.3?

iPhone 11 and later, per Apple's security notes of December 14, 2026. iPadOS 27.3 covers iPad Pro 12.9-inch 4th generation and later, iPad Pro 11-inch 2nd generation and later, iPad Air 4th generation and later, iPad 9th generation and later, and iPad mini 6th generation and later.

### I am on the older branch. Is 26.7.4 worth installing?

Yes. Apple released iOS and iPadOS 26.7.4 alongside 27.3 for devices staying on earlier software, with its own serious fixes including Bluetooth code execution with a paired device and a FaceTime sandbox escape. Install whichever update your device offers; do not skip December because of the branch.

### What are the most serious flaws fixed?

A BackBoardServices flaw allowing an unprivileged app to log keystrokes in other apps, including secure input, and a kernel flaw allowing an app to gain root privileges. FaceTime sandbox escape, Messages credential exposure, and WebKit fixes are also in the list of more than 125.

### My phone is slow after updating. Is that normal?

Usually, for a day or two. Background indexing, photo rescanning and cache rebuilding run after major updates, and Apple documents waiting a few days before judging battery life. Leave the phone plugged in on Wi-Fi overnight. If slowness persists, work through restart, app updates, and storage checks.

## How we checked

We opened reporting on Apple's December 14, 2026 security releases on December 16, 2026, and took versions, device coverage, flaw descriptions, and build numbers from it, with Apple's security notes as the underlying source. Total vulnerability counts differ by counter and are labelled as such. Whether a separately disclosed sandbox escape is addressed is not established by Apple's notes. Internal links were checked live on December 16, 2026.

## Sources

1. PBX Science, "Update Now: iOS 27.3 Patches More Than 125 Security Flaws", December 15, 2026, opened December 16, 2026. https://pbxscience.com/update-now-ios-27-3-patches-more-than-125-security-flaws/
2. Cybersecurity News, "Apple iOS 27.3 Fixes 100+ Security Flaws", December 15, 2026, opened December 16, 2026. https://cybersecuritynews.com/apple-ios-27-3-fixes-100-security-flaws/

## Read next

- [Phone slow after update: fixes that work](/articles/phone-slow-after-update-fixes)
- [Best backup software for home users 2026](/articles/best-backup-software-for-home-users-2026)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
