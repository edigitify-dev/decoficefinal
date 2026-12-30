# Decofice homepage

A responsive implementation of the [supplied Figma homepage](https://www.figma.com/design/5FryB9OuYDj3axeRY2VbtM/Decofice-Landing-Page?node-id=3181-1740), using Next.js App Router, React, TypeScript, and Tailwind CSS.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For production, run `npm run build`, then `npm start`.

## Project structure

```text
src/
  app/
    api/enquiries/     # Validates and forwards project enquiries
    fonts.ts           # Locally hosted design fonts
    globals.css        # Tailwind theme, tokens, and accessibility defaults
    home.css           # Homepage layouts, transitions, and responsive rules
    layout.tsx         # Root layout and page metadata
    page.tsx           # Homepage route
  components/
    home/
      sections/        # Independent homepage sections
      enquiry-dialog.tsx
      home-page.tsx    # Server-rendered page composition
    layout/            # Site header and footer
    ui/                # Shared controls
  config/              # Site settings and original asset manifest
  data/                # Typed homepage content
  hooks/               # Scroll sequence behavior
public/
  fonts/               # Original font families, hosted locally
  images/figma/        # Original exported images, masks, icons, and rules
tests/                 # Browser and interaction verification
```

Static sections use server components. Client components are limited to navigation, interactive prototype panels, the FAQ accordion, and the enquiry dialog. Assets are served locally; no temporary Figma asset URLs are used at runtime.

## Design and animation reference

The source desktop frame is **1440 × 17439**. The implementation uses the original assets and unfilled media placeholders. The “What we do” introduction, Residential, Resorts & Hotels, and Commercial share one interactive section; all duplicate discipline sections have been removed. Layouts reflow for mobile; the project gallery scrolls horizontally on small screens.

The hero adds subtle scroll parallax: the background moves more than the heading, with bounded travel to keep the text readable. Navigation, descriptive copy, and buttons retain their normal scroll positions. The effect reverses when scrolling upward and is disabled when reduced motion is preferred.

The Process section follows the supplied replacement screenshot for frame `3329:1684`: a five-step timeline (Discover, Design, Approvals, Build, Handover) with a green radial glow and a marked ruler. All five steps stay visible in fixed positions while the section is pinned. Scrolling changes only the active step's highlight and ruler marker; the timeline does not move horizontally. Smaller screens use a compact vertical arrangement. On short phone screens, all five step names remain visible with the active description below. Scrolling upward reverses the highlight sequence, and the panel releases after Handover has had a full viewport of reading time.

| Interaction                                                            | Trigger                       | Duration | Easing      |
| ---------------------------------------------------------------------- | ----------------------------- | -------- | ----------- |
| About introduction/details                                             | Click or keyboard activation  | 500 ms   | ease-in-out |
| Disciplines introduction → Residential → Resorts & Hotels → Commercial | Scroll through pinned section | 500 ms   | ease-in-out |
| Process: Discover → Design → Approvals → Build → Handover              | Scroll through pinned section | 500 ms   | ease-in-out |
| Services image contraction and type reveal                             | Click or keyboard activation  | 500 ms   | ease-in-out |
| Consultation row color and type enlargement                            | Hover or keyboard focus       | 300 ms   | ease-in-out |

The transition timing comes from the Figma prototype's Smart Animate interactions. The disciplines trigger has been adapted to scrolling: one viewport of scroll distance is allocated to each state, and the section stays pinned until the final Commercial card has been shown. The projects gallery then enters normally. Scrolling upward reverses the sequence. Native scrolling also supports touch and keyboard navigation. Reduced-motion preferences disable transition movement. The about section retains its two source snapshots.

## Enquiry delivery

Copy `.env.example` to `.env.local` and set `ENQUIRY_WEBHOOK_URL` to a trusted HTTPS endpoint that accepts JSON POST requests. Keep it server-side. The payload contains `name`, `email`, `phone`, `projectType`, and `message`.

The API validates inputs and only shows success after the delivery endpoint responds successfully. Without an endpoint, it returns an unavailable message; it does not pretend to send an enquiry. Restart the dev server after changing environment variables.

## Contact bookings

The contact page embeds the public [Decofice 30-minute consultation](https://cal.com/decofice-consult/30min). Cal.com manages availability, booking, and confirmations from the event settings. The inline embed requires only the public event link. The event path is set in `src/components/contact/meeting-scheduler.tsx`.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npm run test:e2e
npm run format:check
```

Browser checks use an installed Google Chrome. They reuse a running local server on port 3000 or start one when needed. Tests cover asset loading, the prototype state cycle and timings, hover behavior, keyboard interaction, enquiry feedback, validation, mobile navigation, and horizontal overflow.

## Content and integration notes

- The initial FAQ answer and testimonial text reproduce the design. Answers hidden in the source frame are provisional copy in `src/data/home.ts` and should be reviewed before launch.
- Blog, career, legal, and policy links are reserved routes for the rest of the site; this project implements the requested homepage only. Social account destinations were not supplied, so the source icons are displayed without fabricated profile links.
- Further Figma reads reached the source account's Starter-plan limit after the homepage, original assets, hero render, and transition variants had been retrieved. Full-resolution visual review was available for the hero; full-page visual review used the original overview and section measurements. A pixel-perfect sign-off for the entire page still requires a full-resolution reference export.

# decoficefinal
