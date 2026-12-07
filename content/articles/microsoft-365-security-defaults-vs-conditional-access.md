---
slug: microsoft-365-security-defaults-vs-conditional-access
title: "Microsoft 365 Security Defaults vs Conditional Access: Which One Fits Your Tenant"
metaDescription: "Security defaults are free, but Microsoft says P1 or P2 holders should probably not use them. What each one does, which plans include Conditional Access, and how to switch."
category: Security & Privacy
tags: [Microsoft 365, Entra ID, Conditional Access, security defaults, MFA]
hero: /images/articles/microsoft-365-security-defaults-vs-conditional-access-hero.jpg
---

# Microsoft 365 Security Defaults vs Conditional Access: Which One Fits Your Tenant

Security defaults are the free, pre-set protections Microsoft turns on for new Microsoft 365 tenants, and Conditional Access is the rule-based control that replaces them once you hold Entra ID P1. That is the short answer from Technify, by Ramy Radad, after reading the Microsoft Learn pages on December 6, 2026.

If your tenant runs on Business Basic or Business Standard, stay on security defaults, because those plans do not include the license Conditional Access needs. If you pay for Business Premium, E3, or E5, switch to Conditional Access, because Microsoft says security defaults are probably not right once you hold P1 or P2.

Last updated: December 6, 2026.

![High-tech server rack in a data center with network cables](/images/articles/microsoft-365-security-defaults-vs-conditional-access-hero.jpg)

*Photo by Sergei Starostin on Pexels, under the Pexels License. Generic photo of a server rack in a data center; it is not a Microsoft 365 tenant.*

## What are security defaults?

Security defaults are a set of pre-set protections Microsoft makes available to every Microsoft 365 tenant at no extra cost. They require MFA registration for all users, MFA for admins, MFA when Microsoft decides it is needed, and they block legacy sign-in methods and device code flow.

Microsoft lists six controls. All users must register for MFA. Admins must do MFA every time they sign in; Microsoft lists 16 admin roles that face this rule. Users must do MFA when Microsoft decides it is needed, based on location, device, role, and task.

Legacy sign-in is blocked: old clients such as Office 2010, and old mail protocols such as IMAP, SMTP, and POP3. Microsoft says most sign-in attacks today use legacy authentication, which does not support MFA. Device code flow is blocked too, because a criminal can use it in phishing to get a user to type a code into a device the criminal controls. From July 1, 2026, every new Entra tenant has it off as part of security defaults.

Microsoft's own numbers are that MFA, together with blocking legacy sign-in, stops more than 99.9% of common identity-related attacks. MFA on its own can block over 99.2% of identity-based attacks.

New tenants get security defaults at creation, with a 24-hour grace period. Users register for MFA with the Microsoft Authenticator app, or any OATH TOTP app. Do not turn off authentication methods while using security defaults, because that can lock you out of your tenant. For the app, see our [top 5 free authenticator apps for 2026](/articles/top-5-free-authenticator-apps-2026), and for stronger methods, see our [guide to phishing-resistant MFA](/articles/phishing-resistant-mfa-passkeys-vs-codes). Passwords themselves belong in our [password manager guide](/articles/what-is-a-password-manager-which-to-use).

## What is Conditional Access?

Conditional Access is Microsoft's Zero Trust policy engine in Microsoft Entra ID. It turns sign-in rules into if-then statements: if a user wants a resource, then they must meet a condition, such as MFA, a compliant device, or a trusted location, before access is granted.

Conditional Access reads signals at sign-in and applies a rule: the user, group, or agent; the IP location; the device; the application; and risk, from Entra ID Protection and Defender for Cloud Apps.

A policy can block access, grant access, or grant access with a condition. The conditions Microsoft lists are MFA, authentication strength, a compliant or hybrid joined device, an approved client app, an app protection policy, a password change, and terms of use.

Using Conditional Access requires Entra ID P1 licenses. Business Premium includes Entra ID P1, so it can use Conditional Access too. Risk-based policies use sign-in risk and user risk, and require Entra ID Protection, an Entra ID P2 feature. Policies are enforced after first-factor authentication. Admins with at least the Security Reader role can view Conditional Access; the Conditional Access Administrator role is needed to create or change policies.

![Modern data server room with network racks and cables](/images/articles/microsoft-365-security-defaults-vs-conditional-access-1.jpg)

*Photo by Brett Sayles on Pexels, under the Pexels License. Generic photo of a data server room with network racks and cables; it is not a Microsoft 365 tenant.*

## Which Microsoft 365 plans include Entra ID P1 and P2?

Entra ID P1 comes with Microsoft 365 E3, E5, E7, F1, F3, Enterprise Mobility + Security E3, and Business Premium, and it is also sold on its own. Entra ID P2 comes with Microsoft 365 E5 and E7, Enterprise Mobility + Security E5, and the Microsoft Defender Suite.

Entra ID Free comes with Microsoft cloud subscriptions such as Azure and Microsoft 365. Microsoft shows Conditional Access in P1 and P2 only, and risk-based Conditional Access in P2 only. Business Basic and Business Standard are not named in Microsoft's list of offers that include Entra ID P1.

Microsoft's Learn licensing page does not list prices for Entra ID P1 or P2.

## Security defaults vs Conditional Access: which should your tenant use?

Use security defaults if your tenant runs on Entra ID Free, which covers Business Basic and Business Standard. Move to Conditional Access if you hold Entra ID P1, which Business Premium and E3 include, and add risk-based policies only if you hold P2, which E5 includes.

The table below is Technify's decision guide, built from Microsoft's licensing page. The Decision column is our recommendation, not Microsoft's words.

| License tier | Entra ID tier | Security defaults | Conditional Access | Risk-based policies | Price | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| Microsoft 365 Business Basic / Business Standard | Free | Yes, free | No | No | Not stated | Stay on defaults |
| Microsoft 365 Business Premium | P1 | Available, not advised | Yes | No | Not stated | Switch to Conditional Access |
| Microsoft 365 E3 | P1 | Available, not advised | Yes | No | Not stated | Switch to Conditional Access |
| Microsoft 365 E5 | P2 | Available, not advised | Yes | Yes | Not stated | Conditional Access, risk-based |
| Entra ID P1 standalone | P1 | Available, not advised | Yes | No | Not stated | Switch to Conditional Access |
| Entra ID P2 standalone | P2 | Available, not advised | Yes | Yes | Not stated | Conditional Access, risk-based |

Read the table by your plan. Business Basic and Business Standard cannot switch, because they do not include Entra ID P1. Business Premium, E3, and E5 already include the license Conditional Access needs.

## How do you switch from security defaults to Conditional Access?

First, turn security defaults off, because Microsoft says the two are not meant to be combined. Then build your replacement policies in report-only mode, test them with a pilot group, exclude emergency access accounts, and turn each policy on only after a week of clean sign-in logs.

Turn security defaults off first. If your Conditional Access policies take the place of security defaults, Microsoft says you must switch security defaults off. To turn them off, sign in to the Microsoft Entra admin center as at least a Conditional Access Administrator, go to Entra ID, Overview, Properties, select Manage security defaults, set it to Disabled, and save.

Before you turn on any policy, set up emergency access accounts and leave them out of every policy, so a bad policy cannot lock out all admins. Test each policy with a non-admin test user and group. Microsoft's deployment plan runs in three phases over about four weeks: foundation, core authentication, and advanced protection, with risk-based policies last for P2.

Run each policy in report-only mode for at least one week, and read the sign-in logs. The limit is 240 policies per tenant. If a policy causes trouble, turn it off, exclude the affected user or group, or delete it. A deleted policy can be restored within 30 days.

Example scenario (illustrative, not a real case): A 10-person office on Business Premium turns security defaults off, creates two emergency access accounts, and turns on three policies in report-only mode: MFA for all users, block legacy authentication, and MFA for admin roles. After a week with no failed sign-ins, the admin turns the three policies on.

![Modern server room with network equipment and blue lights](/images/articles/microsoft-365-security-defaults-vs-conditional-access-2.jpg)

*Photo by panumas nikhomkhai on Pexels, under the Pexels License. Generic photo of a server room with network equipment; it is not a Microsoft 365 tenant.*

## What should you do now?

Check which plan your tenant pays for, then check whether security defaults or Conditional Access is on. If you hold P1 or P2 and still run security defaults, plan the switch in report-only mode. If you run on Entra ID Free, leave security defaults on and register every user for MFA.

Start with our [two-factor authentication setup guide](/articles/two-factor-authentication-setup-guide) to register every user, and use our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) for the rest.

## FAQ

### Can I use security defaults and Conditional Access at the same time?

No. Once you create Conditional Access policies, you cannot turn security defaults on. If your Conditional Access policies replace security defaults, you must switch security defaults off.

### Does Microsoft 365 Business Premium include Conditional Access?

Yes. Business Premium includes Entra ID P1, so it can use Conditional Access features.

### Do I need Entra ID P2 for Conditional Access?

No, not for the core policies. Entra ID P1 is enough. P2 is needed only for risk-based policies, which use sign-in risk and user risk.

### What happens to my Conditional Access policies if my license expires?

When the licenses required for Conditional Access expire, policies are not automatically disabled or deleted. You can view and delete them, but you cannot update them.

### How much do Entra ID P1 and P2 cost?

Not stated. The Microsoft Learn licensing page does not list prices, so no price is given here.

## How we checked

Written on December 6, 2026. We opened the four Microsoft Learn pages on security defaults, Conditional Access, and Entra ID licensing, all on December 6, 2026, plus the technify.blog sitemap and the three Pexels photo pages.

What we did not verify: we did not check Microsoft's pricing pages, so no prices appear here; we did not test in a live tenant; we used no non-Microsoft Learn source for the facts.

## Sources

1. Microsoft Learn, "Configure Security Defaults for Microsoft Entra ID": https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults
2. Microsoft Learn, "Microsoft Entra Conditional Access: Zero Trust Policy Engine": https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview
3. Microsoft Learn, "Plan Your Microsoft Entra Conditional Access Deployment": https://learn.microsoft.com/en-us/entra/identity/conditional-access/plan-conditional-access
4. Microsoft Learn, "Microsoft Entra licensing": https://learn.microsoft.com/en-us/entra/fundamentals/licensing
5. Pexels photo, "Network Servers on an Enclosure" by Sergei Starostin: https://www.pexels.com/photo/network-servers-on-an-enclosure-6466141/
6. Pexels photo, "Server Racks on Data Center" by Brett Sayles: https://www.pexels.com/photo/server-racks-on-data-center-5480781/
7. Pexels photo, "Network rack" by panumas nikhomkhai: https://www.pexels.com/photo/network-rack-17323801/
8. technify.blog sitemap, opened December 6, 2026: https://technify.blog/sitemap.xml

## JSON-LD

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Microsoft 365 Security Defaults vs Conditional Access: Which One Fits Your Tenant",
      "description": "Security defaults are free, but Microsoft says P1 or P2 holders should probably not use them. What each one does, which plans include Conditional Access, and how to switch.",
      "author": {"@type": "Person", "name": "Ramy Radad", "jobTitle": "IT System Specialist"},
      "datePublished": "2026-12-06",
      "dateModified": "2026-12-06",
      "mainEntityOfPage": "https://technify.blog/articles/microsoft-365-security-defaults-vs-conditional-access"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I use security defaults and Conditional Access at the same time?",
          "acceptedAnswer": {"@type": "Answer", "text": "No. Once you create Conditional Access policies, you cannot turn security defaults on. If your Conditional Access policies replace security defaults, you must switch security defaults off."}
        },
        {
          "@type": "Question",
          "name": "Does Microsoft 365 Business Premium include Conditional Access?",
          "acceptedAnswer": {"@type": "Answer", "text": "Yes. Business Premium includes Entra ID P1, so it can use Conditional Access features."}
        },
        {
          "@type": "Question",
          "name": "Do I need Entra ID P2 for Conditional Access?",
          "acceptedAnswer": {"@type": "Answer", "text": "No, not for the core policies. Entra ID P1 is enough. P2 is needed only for risk-based policies, which use sign-in risk and user risk."}
        },
        {
          "@type": "Question",
          "name": "What happens to my Conditional Access policies if my license expires?",
          "acceptedAnswer": {"@type": "Answer", "text": "When the licenses required for Conditional Access expire, policies are not automatically disabled or deleted. You can view and delete them, but you cannot update them."}
        },
        {
          "@type": "Question",
          "name": "How much do Entra ID P1 and P2 cost?",
          "acceptedAnswer": {"@type": "Answer", "text": "Not stated. The Microsoft Learn licensing page does not list prices, so no price is given here."}
        }
      ]
    }
  ]
}
```
