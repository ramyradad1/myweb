---
slug: ledger-taproot-flaw-move-funds
title: "Ledger Taproot Flaw: Update, Then Move Funds"
metaDescription: "A Ledger signing flaw can expose Taproot private keys. Ledger confirmed it December 11, 2026. Here is who is at risk and the exact order of steps to take."
category: security-privacy
tags:
  - ledger
  - taproot
  - bitcoin
  - hardware-wallet
  - private-keys
hero: /images/articles/ledger-taproot-flaw-move-funds-hero.jpg
heroCredit: "Photo: Derrick Coetzee, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:ESnet_Network_equipment_at_NERSC.jpg)"
heroAlt: "Network equipment rack with bundled turquoise cables and status lights"
author: Ramy Radad
date: 2026-12-13
lastUpdated: 2026-12-13
---

<!-- Alternate title: Ledger Bitcoin App Flaw: Who Must Move Funds -->

If you sent bitcoin from a Ledger Taproot account with a Bitcoin app older than version 2.6.0, update the app first, then move the funds today. This is the short answer from Technify, by Ramy Radad, based on sources opened December 13, 2026, following Ledger's confirmation on December 11, 2026.

Ledger says a flaw in its devices can allow an attacker to derive a private key once that key has signed enough transactions. It affects Taproot accounts that sent bitcoin using a Ledger Bitcoin app older than 2.6.0, plus seven other device apps. Recovery phrases are not affected. The table below sums up who is at risk.

| Question | Answer |
|---|---|
| At risk | Taproot (bc1p) accounts that sent bitcoin with Bitcoin app before 2.6.0 |
| Not at risk | Native SegWit (bc1q), nested SegWit, legacy, receive-only Taproot |
| Recovery phrase | Not affected, according to Ledger |
| Other apps | Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi, Solar |
| Fix order | Update first, then move funds to a new account |
| Nano S | Move Taproot funds now to a bc1q account |

## What exactly went wrong?

The cause is a randomness flaw in Ledger's software development kit, the shared code its device apps call when they sign. Some signature schemes need a secret random value used once per signature, and in the SDK those values were not spread evenly across their range.

Ledger's own words, reported December 12, 2026, are that the bias is small but with enough signatures from the same key, it can be exploited to recover that key. The fault lay in how the SDK converted the output of the device's Secure Element random number generator into values in the required range; the generator itself is not the cause, according to the company. Galaxy Research said a key appears to have been exposed after roughly 55 signed inputs from a single address were observed. Ledger gives no number for how many signatures are enough, and its instruction to move Taproot funds applies whatever the count. That is the right way to treat it: if the account sent with the old app, do not try to calculate whether you signed enough times to be safe.

Version 2.6.0 of the Bitcoin app contains the fix and is dated November 12, 2026 in the app changelog, which does not mention the signing change. Ledger told Cointelegraph the improvement was general security hardening rather than a response to any potential exploit, and it did not answer questions about when it first learned of the weakness or whether it told users in November to move funds. A user who installed 2.6.0 in November is still covered by the move instruction if the Taproot account sent bitcoin with an older version before that. Updating protects future signatures only. Past signatures stay public on the blockchain forever, so a key that can be derived from them stays at risk after the fix. Moving the funds puts them under a new key those signatures do not expose.

## Has anyone actually lost bitcoin?

Possibly, and the counts disagree with each other, which is normal when the blockchain cannot show which device or which wallet signed a given transaction. Ledger said it had found about 1 BTC in transactions consistent with potential exploitation and that the figure could change.

Outside firms report more. Galaxy Research found 25 withdrawals that fit the pattern, worth 5.67 BTC, including a 1.60 BTC withdrawal on November 24 that its owner reported. Bitquery found 22 Taproot addresses emptied over the 10 days before the public warning for 1.19 BTC, and counts 422 more Taproot addresses emptied into 10 new addresses since the warning, totaling 2.03 BTC, while noting the chain cannot prove these were thefts or show which device signed. Robert Clarke, co-founder of Satflow, warned publicly earlier in the week that he had spent several days helping people whose Taproot addresses had been emptied, with other balances under the same recovery phrase untouched. The two firms set upper limits of 1,211 BTC and 1,646 BTC on bitcoin at risk, counting heavily used Taproot addresses across wallet brands. Treat every one of these numbers as an estimate with a method behind it, not a settled total, and do not add them together, because the methods may overlap.

The practical point does not depend on the exact total. Addresses are being emptied in a pattern that fits the flaw, the flaw is confirmed by the maker, and the remedy is known. Waiting for a final theft count before acting would be the wrong order. Move first, then read the post-mortem when Ledger publishes the full technical report it has promised.

## What should you do, step by step?

Update first, move second, and verify the destination on the device screen. For a Taproot account that sent bitcoin with a Bitcoin app older than 2.6.0, on a Nano S Plus, Nano X, Nano Gen5, Flex, or Stax, Ledger's steps are clear and the order matters.

First, in Ledger Wallet, update the Bitcoin app to version 2.6.0, installing a Ledger OS update first if one is required to get that version. Only then move the Taproot funds. The recommended destination is a new recovery phrase generated on the device running version 2.6.0. At minimum, move the funds to a different Bitcoin account or to a bc1q address; the next address in the same Taproot account is not enough. Check the destination address on the device screen before you confirm. Nano S owners get a different instruction: move Taproot funds now to a Native SegWit bc1q account, with a fee high enough to confirm quickly, and do not use Taproot on the old account again. Holders of Ordinals, inscriptions, or Runes should first move those to a new recovery phrase with a wallet that supports Ordinals, then move the remaining bitcoin, so those assets are not permanently lost.

For the seven other apps, Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi, and Solar, install the Ledger OS update through Ledger Wallet and confirm on the device screen that it is genuine, reinstall the device apps and check each is the latest version, and if you signed many transactions from the same address with one of those apps, move those funds to a new account created after the update. Install updates only through Ledger Wallet. Ledger says it will never send a direct message or an update link, or ask for the 24-word recovery phrase, so any message offering a faster fix is a scam riding the news. Anyone who believes they have already lost funds is asked to contact Ledger support. For the account basics that prevent the next scare, see our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) and [what is a VPN and do you need one](/articles/what-is-a-vpn-do-you-need-one).

## FAQ

### Is my recovery phrase compromised?

No, according to Ledger. The flaw is in signing randomness in the SDK, not in the recovery phrase, and other balances under the same phrase were untouched in the reported cases. You still need a new account or, as Ledger recommends, a new recovery phrase for the moved Taproot funds, because the old Taproot key itself may be derivable from past signatures.

### I only received bitcoin to Taproot. Am I at risk?

No. Ledger says Taproot accounts that have only received bitcoin are not at risk, and neither are Native SegWit bc1q, nested SegWit, or legacy accounts. The risk needs signatures made with the older app, which happen when you send. If you are unsure whether an account ever sent, check its history in Ledger Wallet before deciding.

### I updated to 2.6.0 in November. Am I safe?

Only for new signatures. If the Taproot account sent bitcoin with an older version before you updated, Ledger's move instruction still applies to you, because the old signatures remain public. Update first if you have not, then move the funds to a new account or new recovery phrase, and verify the address on the device screen.

### How many signatures does an attacker need?

Ledger gives no number, and its move instruction applies whatever the count. Galaxy Research observed a key apparently exposed after roughly 55 signed inputs from a single address. Do not use that figure as a safety line. Address reuse puts more signatures on one key, which Ledger advises against in general.

## How we checked

We opened The Hacker News report on Ledger's confirmation, published December 12, 2026, on December 13, 2026, and took the affected versions, step order, and theft estimates from it, with Ledger's December 11, 2026 security update and Taproot guidance as reported there. Galaxy Research and Bitquery counts are attributed estimates with different methods, not settled totals, and the blockchain cannot show which device signed. We did not test any device or move any funds. Internal links were checked live on December 13, 2026.

## Sources

1. The Hacker News, "Ledger Urges Affected Users to Move Funds as Signing Flaw Risks Private Keys in 8 Crypto Apps", December 12, 2026, opened December 13, 2026. https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html

## Read next

- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
- [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams)
- [What is a VPN and do you need one?](/articles/what-is-a-vpn-do-you-need-one)
