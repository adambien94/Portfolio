import type { ProjectDetail } from "./types";

export const inviteProject: ProjectDetail = {
  id: "invite",
  name: "Invite",
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "Tailwind",
    "Shadcn",
    "React Hook Form",
    "Zod",
    "Recraft.ai",
  ],
  accent: "#d8a7ca",
  headline:
    "SaaS for online wedding invitations and a guest wedding app - from a personal subdomain to published links and a QR code.",
  intro: [
    "This side project is for creating and hosting wedding invitation websites plus a lightweight wedding app guests open in the browser. A couple registers, picks a personal address like john-monica.appdomain.pl, edits content in a dashboard, and publishes invitation and app views their guests can open on any device.",
    "The app is multi-tenant: one Next.js deployment serves the marketing site, dashboard, and every public invitation. Middleware reads the hostname and routes each subdomain to the right page without a separate deploy per couple.",
    "Working today: the marketing site, registration with slug reservation, invitation and wedding-app configurators, overview dashboard, guest list with personal links, configurable RSVP questions, publication with per-guest URLs and QR export, and personalized RSVP on the live invitation.",
  ],
  highlight:
    "Next up: richer statistics in the dashboard and a host-facing gallery workflow so couples can curate guest uploads beyond the current limits and moderation basics.",
  screenshotIntro:
    "What the product looks like so far, from the landing page through the dashboard, configurators, RSVP builder, and publication:",
  heroImage: {
    src: "/projects/invite/hero.webp",
    alt: "Invite landing page hero with wedding invitation and gallery phone mockups and headline about a wedding site filled with guest memories",
    caption:
      "Landing hero with invitation and gallery previews plus a clear path to create a site.",
  },
  sections: [
    {
      title: "Landing Page & Product Story",
      paragraphs: [
        "The landing page presents the full idea: create an account, customize the invitation and wedding app, pick a personal address, and share links or a QR code with guests. Phone mockups show both the formal invitation and the shared photo gallery guests contribute to.",
        "A features section explains that couples can use the online invitation, the wedding app, or both from one creator. Copy highlights RSVP synced to the guest list, day plan and countdown, templates, and individual links per guest or group.",
      ],
      image: {
        src: "/projects/invite/features.webp",
        alt: "Landing features section describing the online wedding invitation and wedding app with template mockups and capability bullets",
        caption:
          "Features for the invitation and wedding app, usable together or on their own.",
      },
    },
    {
      title: "Guest List & RSVP on the Marketing Site",
      paragraphs: [
        "Another landing block focuses on the couple's panel: every RSVP lands in one list instead of a spreadsheet. Mockups show live counts, per-guest status, and a feed when someone confirms.",
        "Signup still opens from the landing page. Couples continue with Google or email, pick a slug like monika-rafal, see a live availability check, and preview the final URL before the slug is reserved in Supabase.",
      ],
      image: {
        src: "/projects/invite/rsvp.webp",
        alt: "Landing section about one guest list for all RSVP answers with phone mockups of guest list, stats, and live confirmation feed",
        caption:
          "Marketing story for personal links, live RSVP counts, and guest photos in the panel.",
      },
    },
    {
      title: "Wedding Dashboard",
      paragraphs: [
        "After signup, the overview summarizes the wedding at a glance: invited guests, confirmed and declined RSVPs, and how many responses are still pending.",
        "Recent activity lists guest and RSVP changes, a QR code links to the wedding app for print or offline sharing, and a preview toggles between the published invitation and the guest app.",
      ],
      image: {
        src: "/projects/invite/preview.webp",
        alt: "Wedding overview dashboard with RSVP counts, activity feed, guest app QR code, and invitation versus wedding app preview",
        caption:
          "Overview with RSVP stats, activity, QR code, and live site previews.",
      },
    },
    {
      title: "RSVP Question Builder",
      paragraphs: [
        "Hosts configure the RSVP form in the dashboard. Attendance is always first; additional questions toggle on, reorder with drag handles, and can target everyone or selected guests.",
        "Each question opens in a modal where couples edit prompt copy, menu options, yes or no wording, and whether to ask for dietary notes - the list on the left updates as settings are saved.",
      ],
      images: [
        {
          src: "/projects/invite/rsvp-configurator.webp",
          alt: "RSVP settings screen with draggable questions for attendance, menu choice, transport, and disabled accommodation options",
          caption: "Enable, reorder, and scope RSVP questions from one list.",
        },
        {
          src: "/projects/invite/rsvp-configurator-modal.webp",
          alt: "Modal for editing a menu choice RSVP question with options, suggestions, and dietary notes toggle",
          caption: "Edit question copy, choices, and extra fields in a modal.",
        },
      ],
    },
    {
      title: "Invitation Creator",
      paragraphs: [
        "The invitation creator separates look and content across Theme and Sections tabs. Couples pick a base template, set header photo and height, choose heading fonts, and tune colors against a live preview.",
        "Desktop and mobile preview modes on the right keep copy and layout readable on phones - the screenshot shows a botanical template with couple names and theme controls on the left.",
      ],
      image: {
        src: "/projects/invite/invite-configurator.webp",
        alt: "Invitation creator with theme tab, header photo, font picker, and mobile preview of Julia and Mateusz invitation",
        caption:
          "Theme controls with template, photo, fonts, and a live mobile preview.",
      },
    },
    {
      title: "Wedding App Configurator",
      paragraphs: [
        "The wedding app reuses invitation content but lets hosts turn sections on or off and cap how many photos each guest may upload from their phone.",
        "The preview shows the gallery grid with camera and library actions, and copy reflects the selected limit so couples know what guests will see before publishing.",
      ],
      image: {
        src: "/projects/invite/wedd-app-configurator.webp",
        alt: "Wedding app configurator with section toggles, guest photo limit chips, and mobile gallery preview",
        caption:
          "Toggle app sections and set per-guest photo limits with a live preview.",
      },
    },
    {
      title: "Publication",
      paragraphs: [
        "Publication is where invitation and wedding app go live. The screen surfaces draft versus published state, a republish action when the creator changes, and side-by-side phone previews for both surfaces.",
        "Hosts open the public invitation or app from here, copy personalized links from the guest list to send manually, and download a PNG QR code for place cards or signage.",
      ],
      image: {
        src: "/projects/invite/publikacja.webp",
        alt: "Publication screen with republish action, invitation and wedding app phone previews, and downloadable QR code",
        caption:
          "Publish or republish both surfaces and grab invitation, app, and QR assets.",
      },
    },
  ],
  closing: [
    "Built with Next.js, React, TypeScript, and Supabase (Auth, PostgreSQL, RLS). Forms use React Hook Form and Zod. UI is Tailwind and Shadcn.",
    "Still evolving: deeper analytics on guest activity and a fuller gallery workflow for hosts curating uploads from the wedding app.",
  ],
};