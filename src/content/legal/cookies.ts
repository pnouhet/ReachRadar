import type { LegalDoc } from "./types";

export const cookies: LegalDoc = {
  slug: "cookies",
  title: "Cookie policy",
  updated: "December 1, 2026",
  readMinutes: 3,
  intro:
    "ReachRadar only uses the cookies it needs to sign you in and remember your cookie choices. We don't use analytics or advertising cookies today.",
  asideTitle: "Questions about cookies?",
  asideEmail: "privacy@reachradar.com",
  sections: [
    {
      id: "what-are-cookies",
      title: "What are cookies",
      blocks: [
        {
          kind: "p",
          text: "Cookies are small files stored by your browser. Some are essential to sign you in and keep your account secure. Others measure audience or personalise ads. Those need your consent, and we don't use any of them at the moment.",
        },
      ],
    },
    {
      id: "cookies-we-use",
      title: "Cookies we use",
      blocks: [
        {
          kind: "p",
          text: "All the cookies below are strictly necessary. They are set by ReachRadar on reachradar.com, are never used to track you on other sites, and don't need your consent.",
        },
        {
          kind: "table",
          head: ["Name", "Provider", "Purpose", "Duration"],
          rows: [
            [
              "sb-…-auth-token",
              "ReachRadar (via Supabase)",
              "Keeps you signed in. It may be split into several parts (.0, .1) when it is large.",
              "Until you sign out, 400 days max",
            ],
            [
              "sb-…-auth-token-code-verifier",
              "ReachRadar (via Supabase)",
              "Secures the link we email you to confirm your account or reset your password.",
              "Until the link is used",
            ],
            [
              "rr_consent",
              "ReachRadar",
              "Stores your cookie choices",
              "6 months",
            ],
          ],
        },
      ],
    },
    {
      id: "preferences",
      title: "Your preferences",
      blocks: [
        {
          kind: "p",
          text: "No analytics or marketing cookies are set today, whatever you choose. If we add any, we will list them here first, and they will only be set if you turn them on below.",
        },
        { kind: "preferences" },
      ],
    },
    {
      id: "third-party-cookies",
      title: "Third-party cookies",
      blocks: [
        {
          kind: "p",
          text: "ReachRadar doesn't set any third-party cookies. Supabase, our authentication provider, processes the sign-in cookies above on our behalf, under our instructions.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          kind: "p",
          text: "Questions about cookies? Write to privacy@reachradar.com.",
        },
      ],
    },
  ],
};
