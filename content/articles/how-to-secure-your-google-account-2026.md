---
slug: how-to-secure-your-google-account-2026
title: "Secure Your Google Account: 6 Steps for 2026"
metaDescription: "Secure your Google account with 2-Step Verification, a passkey, backup codes and a device cleanup. Steps follow Google's own help pages."
category: security-privacy
tags:
  - google-account
  - passkeys
  - two-factor-authentication
  - account-security
hero: /images/articles/how-to-secure-your-google-account-2026-hero.jpg
heroCredit: "Photo: Derrick Coetzee, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:Rear_of_rack_at_NERSC_data_center_-_closeup.jpg)"
heroAlt: "Server rack rear with white ethernet cables and blue displays"
author: Ramy Radad
date: 2026-12-15
lastUpdated: 2026-12-15
---

<!-- Alternate title: Google Account Security: Passkeys First -->

Turn on 2-Step Verification, add a passkey, save backup codes, and clean up devices and third-party access; that sequence secures most Google accounts in under an hour. This is the short answer from Technify, by Ramy Radad, based on sources opened December 15, 2026, following Google's own help pages.

Your Google account is the key to Gmail, Drive, Photos, YouTube and every service where you chose Sign in with Google, which makes it the single most valuable account most people own. The table below sums up the steps in the order that matters.

| Step | What it does |
|---|---|
| Security Checkup | Finds weak spots Google can already see |
| Strong unique password | Stops credential stuffing from other breaches |
| 2-Step Verification | Stolen password alone no longer gets in |
| Passkey | Phishing-resistant sign-in with screen lock |
| Backup codes | Way back in if phone and passkey are lost |
| Device and app cleanup | Removes access you no longer use |

## Why start with Security Checkup, in plain words?

Because Google already knows where your account is weak, and the checkup lists it in one place. Go to myaccount.google.com/security-checkup and work through what it flags before changing anything by guesswork.

The checkup surfaces devices signed in that you may not recognise, third-party apps with access granted years ago, recovery details that are stale, and sign-in methods that need attention. Fix recovery first: a current recovery email and phone number are how you get back in after a lockout, and a recovery address you no longer control is a door for someone else. Then fix the password. It should be unique to Google, long, and stored in a password manager, because password reuse is how breaches at unrelated sites become Gmail takeovers. Check whether your address appeared in known breaches using the method in [how to check if your email was in a data breach](/articles/how-to-check-if-your-email-was-in-a-data-breach), and treat any hit on an old reused password as a reason to change it today, not this weekend.

Example scenario (illustrative, not a real case): a shop owner runs the checkup, finds a former employee's phone still signed in and a forgotten app with Drive access, removes both, and only then turns on the stronger sign-in methods. Order matters. Adding a passkey to an account with unknown sessions and stale app access locks the front door while leaving windows open. The cleanup is unglamorous and it is where most real exposure lives.

## How do 2-Step Verification and passkeys fit together?

2-Step Verification means signing in needs your password plus a second proof, so a stolen password alone is not enough. A passkey goes further: it signs you in with your fingerprint, face scan, or device screen lock, and because it only works on Google's real sign-in page, a fake login page has nothing to steal.

Turn on 2-Step Verification under Security and sign-in, in How you sign in to Google, and follow the on-screen steps. If you do not sign in with a passkey, Google recommends Google prompts as the second step: a notification on your phone asking whether it is you, which you approve or block. Add at least one backup method as well, such as an authenticator app, a hardware security key, or backup codes. Text-message codes exist as an option and are the weakest choice; use them only if nothing else is available, and never share verification codes with anyone, because scammers ask for them to take over accounts. Note that a newly added phone number may take up to 7 days for Google to trust, and a trusted passkey or security key can speed that up.

Then add a passkey at myaccount.google.com/signinoptions/passkeys, confirm with your device screen lock, and repeat on your main computer if it is separate. When you sign in with a passkey, it bypasses the second step, since it already verifies you hold the device. Passkeys work on current Windows, macOS and ChromeOS computers, Android 9 and iOS 16 or later phones, and FIDO2 security keys, per Google's help pages. A sensible setup is a passkey on phone and computer, Google prompts for convenience, an authenticator app or second security key as backup, and printed backup codes in a safe place. People at higher risk of targeted attacks, such as journalists and activists, should look at Google's Advanced Protection Program, which requires passkeys or security keys and applies stricter checks.

## What cleanup finishes the job?

Remove devices, apps and sessions you no longer use, generate backup codes, and write down where they are. Security that locks you out permanently is its own failure mode, so recovery planning is part of the setup, not an afterthought.

In Security Checkup and the Security page, review signed-in devices and sign out anything old, sold, or unrecognised. Review third-party access and remove apps you no longer use, especially any with mail or Drive permissions granted for a one-off task. Generate a set of backup codes, print them or store them in your password manager, and treat them like spare keys: anyone holding one can sign in. If you ever receive a Google prompt you did not trigger, tap No, it is not me; someone has your password, so change it immediately and review sessions. Apps that support Sign in with Google open a Google sign-in window and handle 2-Step Verification for you, so modern mail apps keep working after these changes.

Repeat the checkup twice a year and after any breach notice naming your address. Accounts accumulate access the way drawers accumulate cables, and periodic cleanup is what keeps the strong sign-in methods meaningful. Pair this with the [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) if the account runs a business, and with [best backup software for home users](/articles/best-backup-software-for-home-users-2026) for the files the account protects. If the account is through work or school and these steps do not work, contact your administrator; managed accounts follow organisation policy.

Families and small teams should extend the same pass to shared and secondary accounts: the old Gmail address used for shopping, the YouTube channel account, the shared Drive owner account nobody remembers creating. Forgotten accounts with weak sign-in are where attackers start, because they often hold recovery power over the accounts you do watch. List every Google account you control, run the checkup on each, and close the ones nobody needs. For a business, make sure at least two trusted people can recover critical accounts, documented, so security does not become a single point of failure when one person is away.

Finally, protect the recovery path itself. The recovery email account deserves the same treatment as the main account, with its own unique password, 2-Step Verification and passkey, because whoever controls recovery controls reset. Check that the recovery phone number is still yours, especially after changing numbers or carriers, and remove old numbers promptly. Many takeovers succeed not by breaking strong sign-in but by walking around it through stale recovery details, so this five-minute review closes the route attackers actually use when the front door is locked.

Set a calendar reminder for the next checkup before you close the tab. Security settings drift as apps are added, devices change, and recovery details age, and a dated reminder is what turns this one-time cleanup into a maintained state.

## FAQ

### What is the single most important step?

Turn on 2-Step Verification, then add a passkey. 2-Step Verification means a stolen password alone cannot get in. A passkey signs you in with your screen lock and only works on Google's real page, so phishing pages cannot steal it. Together they stop the common takeover routes.

### Are text-message codes good enough?

They are the weakest second step and should be a fallback, not the plan. Google prompts, authenticator apps, passkeys and security keys are all stronger. Never share verification codes with anyone; Google states scammers ask for them to take over accounts. Add at least two non-SMS methods.

### What if I lose my phone and passkey?

Use backup codes, generated in advance and stored printed or in a password manager, or a second registered method such as an authenticator app or security key. Without any method, account recovery from a familiar device and location can take several days, which is why backup setup comes first.

### Should I join Advanced Protection?

Only if you are at higher risk of targeted attacks, such as journalists, activists, or executives. It requires passkeys or security keys and applies stricter checks to downloads and third-party access. For most people, 2-Step Verification plus passkeys, backup codes and cleanup is the right level.

## How we checked

We opened Google's 2-Step Verification help page and guides following Google's help pages as read in late 2026 on December 15, 2026, and took the steps, method guidance, and passkey requirements from them. Screens and labels change; if a step does not match, search Google Account settings by name. Work and school accounts may follow administrator policy instead. Internal links were checked live on December 15, 2026.

## Sources

1. Google Support, "Turn on 2-Step Verification", opened December 15, 2026. https://support.google.com/accounts/answer/185839?hl=en&co=GENIE.Platform%3DDesktop

## Read next

- [How to check if your email was in a data breach](/articles/how-to-check-if-your-email-was-in-a-data-breach)
- [Best backup software for home users 2026](/articles/best-backup-software-for-home-users-2026)
- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
