---
slug: ransomware-recovery-plan-10-person-office-first-24-hours
title: "Ransomware Recovery Plan for a 10-Person Office: The First 24 Hours"
metaDescription: "A ransomware recovery plan for a 10-person office: isolate the affected machines, call for help, save evidence, report the attack, and restore only from clean offline backups in the first 24 hours, from CISA and NCSC guidance."
category: Security & Privacy
tags: [ransomware, recovery plan, small business, backup, CISA, NCSC]
hero: /images/articles/ransomware-recovery-plan-10-person-office-first-24-hours-hero.jpg
---

# Ransomware Recovery Plan for a 10-Person Office: The First 24 Hours

In the first 24 hours after a ransomware attack, a 10-person office should isolate the affected machines, call its IT contact and insurer, save evidence, report the attack, and restore only from clean offline backups. That is the short answer from Technify, by Ramy Radad, after reading the CISA #StopRansomware Guide and the NCSC ransomware guidance on December 6, 2026.

Last updated: December 6, 2026.

![Red padlock standing on the keys of a dark laptop keyboard](/images/articles/ransomware-recovery-plan-10-person-office-first-24-hours-hero.jpg)

*Photo by rupixen.com on Pexels, under the Pexels License. Generic photo, not an office in this article.*

## What should we do in the first hour?

Unplug the affected machines from the network or turn off their Wi-Fi, and take the whole network offline if several machines look hit. Do not wipe anything yet, and do not turn machines off unless you cannot disconnect them another way. Coordinate by phone; the attackers may be watching your email and chat.

Ransomware scrambles the files on a machine so the programs that need them stop working, and the attackers then ask for money to undo it. Some also copy data out and threaten to post it. Do not wipe a machine to clean it: that destroys both the evidence and the files. Keep talk about the attack off office email and chat.

## What does the first 24 hours look like?

The day runs in a set order: isolate, call for help, map what is hit, save evidence, report, close the way in, check backups, then rebuild. Each step protects the next one, so do not skip ahead while the attacker may still be inside. The table below turns the CISA checklist into that order.

The hours are our plan, built from the CISA checklist order. The exact hour for each step is not stated by CISA or the NCSC.

| Time | What to do | Source |
| --- | --- | --- |
| Hour 0-1 | Isolate machines; coordinate by phone | CISA |
| Hour 1-2 | Call IT contact and insurer; start a log | CISA |
| Hours 2-3 | List affected systems; pick what returns first | CISA |
| Hours 3-6 | Image and memory capture from a sample | CISA |
| Hours 6-8 | Report to CISA and FBI IC3 (US) or NCSC (UK) | CISA; NCSC |
| Hours 8-12 | Find the way in; disable exposed remote access | CISA |
| Hours 12-18 | Check offline backups; scan before restoring | CISA; NCSC |
| Hours 18-24 | Rebuild key systems first; reset passwords after cleanup | CISA |

Start with the systems that matter most for health and safety, revenue, or core services, plus the systems they depend on.

## Should we pay the ransom?

Do not pay as a first move. Law enforcement does not encourage or condone paying, and the NCSC says paying gives no guarantee of getting your data back, leaves the computer infected, and makes you more likely to be targeted again. Check your backups and ask law enforcement about free decryptors first.

The NCSC puts it plainly: police do not back paying a ransom. Paying does not promise your files back. The machine stays compromised, the money funds crime, and offices that pay tend to be hit again. Attackers may also threaten to post stolen files unless the office pays. Before you decide, check the backups and ask police whether a free decryptor exists. The No More Ransom Project also lists free decryption tools.

## How do we restore from backups without re-infecting the office?

Restore only from backups the attackers could not reach, on a network that is clean and separate from the infected one. CISA says to use a new network segment for recovery and to add only clean systems to it. Scan the backups for malware first, because ransomware can hide in a backup for a long time.

The NCSC treats current backups as the best route back after ransomware. Keep them away from the live network: offline, in a separate place, or in a cloud service built for backups. Keep several copies made with different tools and in different places.

![External hard drive connected to a laptop with a USB cable on a desk](/images/articles/ransomware-recovery-plan-10-person-office-first-24-hours-1.jpg)

*Photo by Arina Krasnikova on Pexels, under the Pexels License. Generic photo, not the backup in this article.*

Before any restore, connect the backups only to machines you know are clean, and scan them for malware. Test the restore, and keep offline, encrypted copies of the most important data. Rebuild in order of the most important services, using ready-made standard images where you have them. Put only clean systems on the new recovery network. Change passwords only once every system is clean and rebuilt.

For the routine, see our [3-2-1 backup rule guide](/articles/backup-3-2-1-rule-cloud-backup-guide).

## Who do we call, and what do we tell them?

Call your IT contact or provider first, then your cyber insurer, then law enforcement. In the US, CISA lists itself, your local FBI field office, the FBI Internet Crime Complaint Center, and your local Secret Service office. In the UK, the NCSC takes reports at its reporting site.

Follow the reporting steps in your incident plan, and bring in the internal and external teams who can help. Keep managers and senior leaders informed with regular updates. In the UK, the NCSC also points to the Report Fraud website. Tell your own staff early, in plain words: which systems are down, what work can continue on paper or by phone, and who is in charge.

## What would the first 24 hours look like in a 10-person office?

Example scenario (illustrative, not a real case)

This is a made-up story, not a real office and not a real attack. It shows how the steps in this plan fit together in one day for a 10-person office. Every fact about ransomware in this article comes from CISA and the NCSC, not from this story.

A 10-person bookkeeping office opens on a Monday and finds a ransom note on three computers, while the shared drive will not open. The manager unplugs the three machines, turns off Wi-Fi, and tells the team to use phones, not office email. She calls the IT provider, who says to leave the machines on. By mid-morning the provider has listed what is hit and reports the attack. In the afternoon the provider finds the way in, a remote access account with no second factor, and the office disables it. The team scans the clean Friday backup and plans the rebuild for the next day. The office does not pay. The names and the day are all invented.

## What should a 10-person office have ready before an attack?

Keep offline, encrypted backups of the most important files and test a restore on a regular basis. Keep a printed incident plan with contacts, and a list of the systems that must come back first. The NCSC says to decide in advance how you will answer a ransom demand and a threat to publish data.

Write a basic incident response plan and a communications plan, and run through them on a regular basis. Keep a printed copy and an offline copy. Have the chief executive sign off in writing. The NCSC adds four more items: name your most important assets; plan for an attack even if it seems unlikely; write a communication strategy; and work out your legal duties on reporting incidents before you need them.

![Wireless keyboard and mouse on a wooden table in a bright workspace](/images/articles/ransomware-recovery-plan-10-person-office-first-24-hours-2.jpg)

*Photo by Avinash Kumar on Pexels, under the Pexels License. Generic photo, not an office in this article.*

Work through our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist). The CISA guide lists compromised credentials and social engineering among the common ways ransomware gets in, so also read our guide on [how to spot a phishing email](/articles/how-to-spot-a-phishing-email). A [password manager](/articles/what-is-a-password-manager-which-to-use) belongs in the same kit, so passwords reset after an incident are unique instead of reused.

## What should we do now?

If you have no plan yet, write the one-page version this week: who is in charge, who to call, and what comes back first. Test one restore from your offline backup and check that the copy is really separate from the network.

## FAQ

### Can we just pay the ransom and get our files back?

Paying gives no guarantee. The NCSC says that if you pay, there is no guarantee you will get access to your data or computer, your computer will still be infected, and you will be paying criminal groups. Check your backups first.

### Should we turn off the infected computers?

Only if you cannot disconnect them another way. CISA says to power down a device only if you are unable to disconnect it from the network, because turning it off wipes the evidence held in its memory.

### How do we know the backups are safe to restore?

Scan them for malware before you restore anything, and connect them only to devices you know are clean. The NCSC says ransomware may have been in your network over a period of time and copied itself into backups before it was found.

## How we checked

This article was written on December 6, 2026. We opened the CISA #StopRansomware Guide, the NCSC guidance "Mitigating malware and ransomware attacks", and the three Pexels photo pages named in Sources, all on December 6, 2026. We also opened three technify.blog articles to verify the internal links.

What we did not verify: we did not test a ransomware recovery or run any of the steps; the hours in the table are our plan, not stated hours; we did not open the NCSC disruption guide, the NCSC payment guidance, or the No More Ransom Project site; no notification deadline, recovery cost, or recovery time is stated in any source we opened; we did not check any specific variant or decryptor.

## Sources

1. CISA, "#StopRansomware Guide" (September 2023): https://www.cisa.gov/stopransomware/ransomware-guide
2. NCSC, "Mitigating malware and ransomware attacks" (version 3.0): https://www.ncsc.gov.uk/sites/default/files/2026-07/Mitigating-malware-and-ransomware-attacks_2.pdf
3. Pexels photo, red padlock on a laptop keyboard, by rupixen.com: https://www.pexels.com/photo/2784475/
4. Pexels photo, "Portable Drive Connected to Laptop" by Arina Krasnikova: https://www.pexels.com/photo/portable-drive-connected-to-laptop-5951759/
5. Pexels photo, "Close Up Photo of Keyboard on Wooden Table" by Avinash Kumar: https://www.pexels.com/photo/close-up-photo-of-keyboard-on-wooden-table-13328204/
6. technify.blog, "The 3-2-1 Backup Rule: How to Back Up and Test Restores", opened December 6, 2026: https://technify.blog/articles/backup-3-2-1-rule-cloud-backup-guide
7. technify.blog, "Small Business Cybersecurity Checklist: 10 Key Steps", opened December 6, 2026: https://technify.blog/articles/small-business-cybersecurity-checklist
8. technify.blog, "How to Spot a Phishing Email (and What to Do If You Clicked)", opened December 6, 2026: https://technify.blog/articles/how-to-spot-a-phishing-email

## JSON-LD

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Ransomware Recovery Plan for a 10-Person Office: The First 24 Hours",
      "description": "A ransomware recovery plan for a 10-person office: isolate the affected machines, call for help, save evidence, report the attack, and restore only from clean offline backups in the first 24 hours, from CISA and NCSC guidance.",
      "author": {"@type": "Person", "name": "Ramy Radad", "jobTitle": "IT System Specialist"},
      "datePublished": "2026-12-06",
      "dateModified": "2026-12-06",
      "mainEntityOfPage": "https://technify.blog/articles/ransomware-recovery-plan-10-person-office-first-24-hours"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can we just pay the ransom and get our files back?",
          "acceptedAnswer": {"@type": "Answer", "text": "Paying gives no guarantee. The NCSC says that if you pay, there is no guarantee you will get access to your data or computer, your computer will still be infected, and you will be paying criminal groups. Check your backups first."}
        },
        {
          "@type": "Question",
          "name": "Should we turn off the infected computers?",
          "acceptedAnswer": {"@type": "Answer", "text": "Only if you cannot disconnect them another way. CISA says to power down a device only if you are unable to disconnect it from the network, because turning it off wipes the evidence held in its memory."}
        },
        {
          "@type": "Question",
          "name": "How do we know the backups are safe to restore?",
          "acceptedAnswer": {"@type": "Answer", "text": "Scan them for malware before you restore anything, and connect them only to devices you know are clean. The NCSC says ransomware may have been in your network over a period of time and copied itself into backups before it was found."}
        }
      ]
    }
  ]
}
```
