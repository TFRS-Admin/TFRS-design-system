# Readiness Checklist

> The things a real production site or app needs that are easy to not know about. Agents keep the status column honest and raise gaps to the owner in plain English. Statuses: `todo` · `doing` · `done` · `n/a` (say why) · `owner` (only the owner can do it). Copy-edit per project; delete rows that truly do not apply.

## Ownership and access
| Item | Why it matters | Status | Notes |
|---|---|---|---|
| Owner holds the admin login for GitHub, Base44, domain registrar, DNS, email, analytics | If an agent or vendor disappears, the owner is not locked out | todo | |
| Two-step sign-in (2FA) on every account above | Stops most account takeovers | todo | |
| Passwords in a password manager, not in docs or chat | Secrets in a repo are compromised | todo | |
| Domain renewal date and auto-renew confirmed | An expired domain takes the site down | todo | |

## Security
| Item | Why | Status | Notes |
|---|---|---|---|
| No secrets in the repo; GitHub secret scanning and push protection on | Leaked keys get abused within minutes | todo | |
| Dependency security alerts on | Warns about known-vulnerable software | todo | |
| Who can see or change which data is written down in `02-DATA.md` and tested | Signed-in is not the same as allowed | todo | |
| Forms protected from spam and abuse | Bots find forms fast | todo | |
| HTTPS everywhere | Browsers warn on plain HTTP | todo | |

## Privacy and legal (owner or counsel approves wording)
| Item | Why | Status | Notes |
|---|---|---|---|
| Privacy policy matches what the site actually collects | Required in most places; wrong claims create liability | todo | |
| Terms of use | Sets expectations | todo | |
| Cookie or tracking consent where required | Law varies by visitor location | todo | |
| Text-message (SMS) consent wording, if texting leads | Carriers and law require explicit opt-in language | todo | |
| Accessibility statement | Signals good faith | todo | |

## Accessibility
| Item | Why | Status | Notes |
|---|---|---|---|
| Works with keyboard only; visible focus | Many users cannot use a mouse | todo | |
| Text contrast and readable size | Legal risk and usability | todo | |
| Images have descriptions (alt text) | Screen readers | todo | |
| Forms have labels and clear error messages | Usability and compliance | todo | |

## Search visibility (SEO)
| Item | Why | Status | Notes |
|---|---|---|---|
| Unique page titles and descriptions | What Google shows | todo | |
| Sitemap and robots file; submitted in Search Console | Helps pages get found | todo | |
| Old URLs redirect; unknown URLs show a proper "not found" page | Keeps rankings, avoids dead ends | todo | |
| Business info (name, address, phone) consistent across site and Google Business Profile | Local search | todo | |
| Structured data (schema) for business and services | Rich results and AI answers | todo | |

## Performance
| Item | Why | Status | Notes |
|---|---|---|---|
| Pages load fast on a phone | Visitors leave slow sites; Google ranks on it | todo | |
| Images sized and compressed | Biggest speed win | todo | |

## Leads, forms, and email
| Item | Why | Status | Notes |
|---|---|---|---|
| Every form tested end to end with a real submission | "Looks fine" is not proof | todo | |
| Owner knows where each lead lands and who follows up | A lead nobody sees is lost money | todo | |
| Sending domain has SPF, DKIM, DMARC | Without them emails land in spam | todo | |
| Thank-you message and failure message exist | Visitors need to know it worked | todo | |

## Analytics
| Item | Why | Status | Notes |
|---|---|---|---|
| Analytics installed and verified on the live site | Without it you are guessing | todo | |
| Key actions tracked (form sent, call click) | Measures what pays | todo | |

## Backups, rollback, monitoring
| Item | Why | Status | Notes |
|---|---|---|---|
| Rollback target recorded before every deploy | Fast undo | todo | |
| Data export or backup exists and a restore was tried | A backup never restored is a guess | todo | |
| Uptime alert goes to the owner | Find out before customers do | todo | |
| Plain-English "what to do if the site is down" is in `STATUS.md` or `docs/` | Panic-proofing | todo | |

## Launch
| Item | Why | Status | Notes |
|---|---|---|---|
| Walk the whole site on a phone and a desktop | Catches what checks miss | todo | |
| Key pages return OK; wrong URLs return not found | Production smoke test | todo | |
| After launch: re-check the changed pages and watch for errors for 24 hours | Early failure window | todo | |
