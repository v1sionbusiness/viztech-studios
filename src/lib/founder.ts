// Founder introduction — editable profile for the Studio page.
//
// EDIT THIS FILE to personalize the studio's most important page:
//   • photo      — drop an image into /public/ (e.g. /founder.jpg) and set the
//                  path here. While it is empty, a clearly-labelled placeholder
//                  monogram is shown instead (never a stock photo).
//   • name       — shown as-is. Only the founder's first name is currently
//                  known publicly (it matches the studio's official email
//                  address); replace it with the full preferred name.
//   • role       — public role title.
//   • bio        — first-person introduction. What ships below is limited to
//                  what the studio has actually done — no invented history,
//                  schools, employers or years of experience. Personalize it
//                  freely.
//   • why / approach / perspective — short, first-person statements.

export const FOUNDER = {
  photo: "/founder.jpg", // owner portrait — 640x800 crop of the original upload
  photoAlt: "Portrait photograph of the founder of Viztech Studios",
  name: "Ancel",
  role: "Founder — Viztech Studios",
  initials: "A",

  bio: [
    "I run Viztech Studios and I build what it ships. The studio started with a simple frustration: too many tools want your data before they do their job. So the first thing I built, Aiserie Tracks, keeps every peso record on your own device — no account, no cloud, no tracking.",
    "I design the interfaces, write the code, cut the releases and answer the inbox. That is the whole point of a small studio: the person who scopes your project is the person who builds it, and the one who stands behind it after launch.",
    "Nineteen public releases of Aiserie Tracks shipped in November 2026 — each one a signed, installable build with notes written the same day. That cadence is not a marketing number; it is just how I work.",
  ],

  why: [
    "Viztech exists because useful software should not require a server farm, a subscription and your personal data. Most problems a small business or an individual has can be solved with a well-built app or a fast website that costs almost nothing to run.",
    "The studio's own products run on that idea — free hosting and GitHub Releases keep everything at ₱0 a month. Clients get the same engineering, not a demo of it.",
  ],

  wantsToBuild: [
    "Applications that solve one problem properly — a ledger that answers 'can I afford this today', a storefront that survives a drop, a tool that respects the person using it.",
    "Long-running products over one-off deliveries: things that ship, get feedback, ship again.",
  ],

  approach: [
    "Cut v1 to the bone and ship it. Real usage beats perfect planning — every release of Aiserie Tracks was shaped by what testers reported on real devices.",
    "Test the logic that matters. The finance engine behind Aiserie Tracks runs behind 48 assertions; the math that touches money does not get to be wrong.",
    "Default to the boring infrastructure. Free, proven platforms first — paid only when something genuinely earns it.",
  ],

  perspective: [
    "Privacy is an engineering decision, not a policy page. On-device storage is cheaper to run, easier to trust and simpler to maintain.",
    "Design is structure before it is decoration: typography, spacing and hierarchy that survive the next version — not a look that expires with the trend.",
  ],
} as const;
