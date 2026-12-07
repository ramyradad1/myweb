# Link insertions, 2026-12-07 (GSC Dec 1-7, 2026)

Applies to Supabase article bodies. The site team applies each insertion at
the quoted anchor sentence. No title or meta changes in this file.

## Rule evaluation

- Q3 "no internet secured windows 11": 22 impressions, 1 click, position 8.7,
  CTR 4.5%. No title edit (CTR is above the 2% threshold). No meta edit (the
  snippet is performing). The lever is position, via internal links.
- Q4 "microsoft learn answers entra app registration certificate expired":
  21 impressions, 0 clicks, position 4.7. No title edit (90-day rule: the
  ranking page was published Nov 30, 2026; and the page does not answer the
  query, so rewriting its title toward app-registration certificates would
  misrepresent it). No meta edit (21 impressions is too small a sample:
  at a 6% CTR, zero clicks in 21 impressions happens about 27% of the time).
- Q2 "password manager" is covered by PR B, not this file.

## Insertion 1 (Q3): slow-PC article links to the Wi-Fi fix

- Source article: `speed-up-slow-windows-11-pc`
  ("How to Speed Up a Slow Windows 11 PC: 8 Fixes That Work")
- Target article: `fix-no-internet-secured-windows-11`
  ("How to Fix \"No Internet, Secured\" on Windows 11 Wi-Fi")
- Anchor sentence (short answer, verbatim): "These four steps fix most slow
  Windows 11 PCs. If the PC also shows an activation watermark, check your
  Windows 11 activation status."
- Insert after that sentence: " If Wi-Fi connects but shows 'No internet,
  secured', see [how to fix No internet, secured Wi-Fi](/articles/fix-no-internet-secured-windows-11)."
- Note: the activation article (`check-windows-11-activation-status`) already
  links to the Wi-Fi fix (verified live Dec 7), so no insertion is needed
  there.

## Insertion 2 (Q4): M365 article links to the Entra breach guide

- Source article: `microsoft-365-security-defaults-vs-conditional-access`
- Target article: `entra-connect-health-breach-what-admins-should-check`
  ("Entra Connect Health Breach: What 365 Admins Should Check")
- Anchor sentence (verbatim): "Run each policy in report-only mode for at
  least one week, and read the sign-in logs."
- Insert after that sentence: " If you see unfamiliar admin sign-ins, check
  our [Entra Connect Health breach guide](/articles/entra-connect-health-breach-what-admins-should-check)."
- Note: apply after PR B merges. PR B edits a different paragraph of the same
  M365 file (the MFA paragraph), so this anchor is unaffected.

## Recommendation (not a file change): new article for the Q4 intent

The Q4 query is a real how-to intent ("renew an expired Entra app
registration certificate") that no current article answers. Suggested pipeline
target: a dedicated article, "How to renew an expired Entra app registration
certificate", sourced from Microsoft Learn. Do not retitle the breach article
to chase it.
