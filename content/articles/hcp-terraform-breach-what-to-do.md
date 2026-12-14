---
slug: hcp-terraform-breach-what-to-do
title: "HCP Terraform Breach: Checks to Run Now"
metaDescription: "HashiCorp suspended HCP Terraform on December 9, 2026 after unauthorized access and confirmed customer impact December 11. Here is what to check."
category: security-privacy
tags:
  - terraform
  - hcp
  - data-breach
  - cloud-security
  - credentials
hero: /images/articles/hcp-terraform-breach-what-to-do-hero.jpg
heroCredit: "Photo: Derrick Coetzee, Wikimedia Commons, CC0 1.0 (https://commons.wikimedia.org/wiki/File:ESnet_Network_equipment_at_NERSC.jpg)"
heroAlt: "Network equipment rack with bundled turquoise cables"
author: Ramy Radad
date: 2026-12-14
lastUpdated: 2026-12-14
---

<!-- Alternate title: HCSEC-2026-64: Terraform Teams, Start Here -->

If your team uses HCP Terraform, inventory what it holds for you now, from your own code and backups, and review activity logs for HashiCorp's indicators. This is the short answer from Technify, by Ramy Radad, based on sources opened December 14, 2026, after HashiCorp confirmed customer impact on December 11, 2026.

HashiCorp suspended HCP Terraform, the hosted service formerly called Terraform Cloud, on December 9, 2026 after detecting unauthorized access inside it. On December 11 it said a small subset of customers were impacted and had been notified directly, and the service remained offline with no restoration date as of December 12. Self-managed products are not affected. The table below sums up who is affected.

| You use | Status per HashiCorp, December 11, 2026 |
|---|---|
| HCP Terraform (hosted) | Suspended; small subset of customers impacted and notified |
| Terraform CLI, open source | Releases verified as authentic |
| Terraform Self Hosted | Not impacted |
| HashiCorp providers (AWS, Azure, Google) | Release integrity verified |
| Self-managed Vault, Consul, Packer, Nomad, Boundary | Not impacted |
| Community and partner providers | Outside HashiCorp's review |

## What happened, in plain words?

There are two incidents in one bulletin, and HashiCorp has not said whether they are connected. On December 5, 2026, two HashiCorp GitHub bot accounts pushed throwaway branches with secret-stealing workflows to 12 repositories, including Vault, Consul, Packer and the AWS, Azure, Google and HCP Terraform providers.

HashiCorp published security bulletin HCSEC-2026-64 on December 7, restricted new releases, and started rotating potentially affected credentials. On December 8 it said its review found no evidence that its signing key was compromised and no unauthorized release signing between December 4 and 8, and it verified published community and enterprise releases of six products as authentic. Then, on December 9, it reported unauthorized access within the HCP Terraform environment itself, suspended the service, and said it would notify any client where it found an impact. On December 11, it confirmed that a small subset of customers were impacted and had been notified directly. The incident page still showed a full outage on December 12 with no date for return.

What HashiCorp has not said matters as much. It has not said how the attacker got in, when the access started, whether the build-system incident and the HCP Terraform intrusion are connected, or whether customer data such as state files, workspace variables, provider credentials, or tokens was accessed. HCP Terraform can hold all of those, which is why the bulletin asks customers to review activity logs, including for its published indicators of compromise, pin dependencies with lock files, download providers only from official channels, and pause automated upgrades. Treat every unanswered question as open, not as reassurance, and plan on the basis that secrets stored in the service may need rotation once HashiCorp says what was reached.

## Why does this matter for a small team?

Because the hosted service is where the keys live. A team that runs infrastructure through HCP Terraform has plans and applies stuck since December 9, and, more importantly, has state files and provider credentials sitting in a service that someone entered without permission.

State files describe your infrastructure in detail. Workspace variables and provider credentials are often the actual cloud keys that can create, change, or delete resources. User, team and organisation tokens control who can run what. If any of that was accessed, the incident stops being HashiCorp's outage and becomes your cloud account's problem, on a timetable the attacker chooses. That is why the inventory cannot wait for the service to return: you cannot open workspaces while it is down, so the work has to happen from your own code repositories, CI configuration, and state backups, listing which workspaces existed, which credentials they held, and which cloud accounts those credentials can reach.

Example scenario (illustrative, not a real case): a six-person startup lists three HCP Terraform workspaces, finds AWS keys stored as workspace variables, and rotates those keys in AWS the same day, before HashiCorp confirms whether they were accessed. If the keys were never touched, the cost was an afternoon. If they were copied, the rotation is the difference between an incident report and a cloud bill for someone else's mining farm. The same logic applies to tokens: revoke and reissue what you can from your side, and write down what you cannot revoke until the service returns, so the list is ready the hour it does. Our [small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist) covers the account basics that make this kind of week survivable.

## What should you check today?

Inventory first, logs second, rotation third, and pause automated upgrades until HashiCorp finishes. HashiCorp's own advice is to review activity logs for its indicators of compromise, pin dependencies with lock files, download providers only from official channels, and pause automated upgrades.

Start with the inventory from your own records: workspaces, state backups, variables, provider credentials, and tokens, mapped to the cloud accounts they can reach. Then review activity logs in your cloud accounts and source control for the indicators HashiCorp published, and for anything you do not recognise around December 5 to 9. Rotate the credentials you control, starting with cloud keys stored in workspaces, and note every secret you cannot rotate while the service is down. If HashiCorp notified you directly, follow its instructions for your account and keep the notification with your incident record. If it did not, do not treat silence as clearance while the investigation is ongoing; the December 11 update confirmed impact for a small subset, and details may change.

For teams on self-managed products, the position is calmer but not idle. HashiCorp says self-managed Vault, Terraform, Packer, Boundary, Consul and Nomad are not impacted, Terraform Self Hosted and Vault Self Hosted customers are not affected, and published releases and HashiCorp providers were verified as authentic. Community and partner providers are outside that review, because they do not go through HashiCorp's build or signing process. Pinning provider versions with lock files and downloading only from official channels is cheap insurance either way. If you are weighing hosted against self-hosted tooling after this, [what is a VPN and do you need one](/articles/what-is-a-vpn-do-you-need-one) covers the network side of reaching your own systems safely, and the [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams) covers what to hand to hosted services in general.

While the service is down, resist the urge to rebuild your whole pipeline in a panic. Emergency migrations done without state discipline create the very exposure you are trying to avoid: duplicated resources, lost state, and credentials copied into new places under time pressure. The calmer sequence is inventory, log review, rotation of what you control, and a written list of what waits for the service to return. If HashiCorp's final report says customer secrets were not accessed, you will have spent an afternoon and gained a clean credential map. If it says they were, you will already have rotated the keys that matter most. Either way, the work is not wasted, because knowing exactly which secrets live in a hosted service, and which cloud accounts they unlock, is basic hygiene that most teams only learn during an incident like this one.

## FAQ

### Is HCP Terraform back online?

Not as of December 12, 2026. HashiCorp suspended the service on December 9 after detecting unauthorized access, confirmed on December 11 that a small subset of customers were impacted and notified, and the incident page still showed a full outage with no restoration date. Check HashiCorp's status page for the current position.

### Are self-hosted Terraform and Vault affected?

No, according to HashiCorp. Self-managed and on-premises Vault, Terraform, Packer, Boundary, Consul and Nomad are not impacted, and Terraform Self Hosted and Vault Self Hosted customers are not affected. Published releases and HashiCorp-maintained providers were verified as authentic. Community and partner providers are outside that review.

### Were customer secrets stolen?

HashiCorp has not said. It confirmed unauthorized access in HCP Terraform and impact for a small subset of customers, notified directly, but has not stated whether state files, variables, provider credentials, or tokens were accessed, how the attacker got in, or when access started. Rotate what you control anyway.

### What is the first thing our team should do?

Inventory what HCP Terraform holds for you, from your own code, CI configuration, and state backups, since workspaces cannot be opened while the service is down. Then review logs for HashiCorp's indicators, rotate cloud credentials stored in workspaces, pin provider versions, and pause automated upgrades until the investigation closes.

## How we checked

We opened reporting on HashiCorp bulletin HCSEC-2026-64, updated December 11, 2026, on December 14, 2026, and took the timeline, affected products, and customer advice from it, with HashiCorp's bulletin as the underlying source. Entry method, access start, connection between the two incidents, and whether customer secrets were accessed are not stated by HashiCorp and are reported here as unknown. Internal links were checked live on December 14, 2026.

## Sources

1. DEV Community, "HCP Terraform Breach (HCSEC-2026-64): What Happened and What Terraform Users Should Do", December 14, 2026, opened December 14, 2026. https://dev.to/dipak_suryawanshi_d17/hcp-terraform-breach-hcsec-2026-64-what-happened-and-what-terraform-users-should-do-37bd

## Read next

- [Small business cybersecurity checklist](/articles/small-business-cybersecurity-checklist)
- [AI tools privacy checklist for small teams](/articles/ai-tools-privacy-checklist-small-teams)
- [What is a VPN and do you need one?](/articles/what-is-a-vpn-do-you-need-one)
