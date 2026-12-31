## v0.5.6

- Added localized top return links to privacy policy.
- Added manifest description, stable ID, orientation and desktop and mobile screenshots.
- Added favicon and improved offline navigation with URL parameters.
- Preserved existing service worker update flow and account/progress storage.

## v0.5.5
- Four-language privacy policy: horizontal language navigation, contents, expandable sections, print and inherited theme.
- Clarified supplementary educational purpose, voluntary sign-in, security, children and contact.
- Updated offline cache; existing learning and sync code unchanged.

## v0.5.3
- Compact desktop account button above language and theme controls; existing localized dialog reused.
- Desktop footer information and cookies left, update check right.
- Mobile layout unchanged.

## v0.5.2
- Calculator navigation icon.
- Accent-colored electrical symbols in theory.
- Compact mobile account button and localized account dialog; desktop account panel retained.

# v0.5.1
- Localized account controls and status messages (UA/CZ/EN/RU).
- Formula-specific calculators for all 11 existing lessons; responsive formula grid.
- Progress matrix and desktop category totals.
- Updated offline cache; existing storage keys retained.
- Live Firebase and device layout testing still required.

# v0.5.0 — sync preview
- Optional Google sign-in and Firestore progress union, local guest mode and account reset.
- Live Firebase and cross-device testing required before production release.

# v0.4.10
- Responsive desktop layout at 1100 CSS pixels: six navigation tiles, two-column theory and vocabulary, wider schemes and progress grid.
- Narrow layout, consent, analytics and learning storage retained.
- Offline cache updated.

# v0.4.9
- Initial mandatory cookie choice displayed in English, with explicit analytics cookie button labels and existing full privacy disclosure.
- Subsequent cookie settings remain localized.
- Offline cache updated; analytics, counter and learning functionality unchanged.
- Suggested commit: Electric CZ v0.4.9 - English Cookie Dialog

# v0.4.8
- Required initial analytics choice in a native modal; both choices unlock all learning features.
- Escape and backdrop do not dismiss the initial modal; prior choices remain valid.
- Four-language instructions; existing analytics, counter and learning data retained.
- Offline cache updated.
- Suggested commit: Electric CZ v0.4.8 - Consent Dialog

# v0.4.7
- Aggregate rejection counter: empty POST only on transition to explicit refusal; no credentials, referrer or additional storage.
- Four-language disclosure and Cloudflare privacy link.
- GA4, lessons, progress and design retained; offline cache updated.
- Offline or failed requests are not retried; counts are events, not unique people.
- Suggested commit: Electric CZ v0.4.7 - Privacy & Counter

# v0.4.6
- Consent-gated GA4 (G-BPL59MBD8B), advertising signals disabled.
- Four-language privacy/cookie controls; optional analytics and withdrawal.
- Lesson selection, language changes and stage completion events.
- Updated offline cache; existing lessons and progress keys unchanged.
- Suggested commit: Add consent-gated analytics to Electric CZ v0.4.6

### v0.4.9 mobile layout fix
- Keep both consent buttons visible; scroll privacy text independently. Refresh service worker cache.

## v0.5.4
- Four-language privacy policy and footer link.
- Account deletion with confirmation, Google reauthentication, Firestore document and Firebase Auth deletion.
- Deployment check: verify Firestore delete permission, test with a disposable account on two devices; server-side retention and stale-client protection require backend review.
