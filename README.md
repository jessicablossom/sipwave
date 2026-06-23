# SipWave

A web app to track your daily water intake. Glass iOS-inspired design with a playful, flat aesthetic.

## License

This project is licensed under the [MIT License](LICENSE).

## Acknowledgments

SipWave was built and deployed with help from the **Cursor AI agent** — an AI coding assistant in [Cursor](https://cursor.com) that assisted with implementation, refactoring, testing, and deployment workflows throughout the project.

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS 4**
- **localStorage** for local persistence
- **Vitest** for utility tests

## Features

- Onboarding with a manual or calculated goal (weight, height, age)
- Logging with a ±50 ml stepper and shortcuts (100 / 250 / 500 ml)
- Daily progress ring (with overflow visualization when you exceed your goal)
- Weekly calendar with bar chart
- Today's history with undo for individual entries
- Languages: Spanish, English, and Italian

## PWA (Add to Home Screen)

SipWave is an early-stage **Progressive Web App**:

| What we have | What's missing for a "full" PWA |
| --- | --- |
| `manifest.webmanifest` (name, colors, standalone) | Service worker / offline cache |
| App icon (`/icon`, `/apple-icon`) | Background sync |
| iOS meta tags (`appleWebApp`) | Push notifications |

**Add to home screen**

- **iPhone (Safari):** Share → *Add to Home Screen*
- **Android (Chrome):** Menu → *Install app* or *Add to home screen*

Data stays in the device's **localStorage**; installing the PWA does not upload anything to a server.

## Data and persistence

Everything is stored **only in the browser** (`localStorage`):

| Key | Contents |
| --- | --- |
| `aqua-track-state-v1` | Profile (daily goal) + water logs by day |
| `sipwave-locale-v1` | Selected language |
| `sipwave-last-stepper-ml-v1` | Last stepper amount |

There is no account and no server: if you clear site data or switch devices, nothing syncs automatically.

## Database (future)

Yes, you can connect one. Typical paths:

1. **Supabase / Firebase** — auth + Postgres/NoSQL; sync `AppState` per user
2. **Vercel Postgres + Prisma** — if you deploy on Vercel and want SQL
3. **Cloud backup only** — export/import JSON without login (simpler)

Recommendation: keep **local-first** (fast, offline) and add optional sync when the user creates an account.

## Analytics

To see if others are using the app (visits, not personal hydration data):

- **[Plausible](https://plausible.io)** — privacy-friendly, cookie-free, ideal for side projects  
  Enable on deploy: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com`
- **Vercel Analytics** — if you host on Vercel (page views, Web Vitals)
- **PostHog** — if you later want funnels (onboarding completed, etc.)

The `AppAnalytics` component already loads Plausible when you set that variable. It does **not** send how much water you drink—only aggregated site traffic.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tests

```bash
npm test
```

## Iconography

UI icons live in `src/components/icons/` as **inline SVGs**, with a rounded flat style aligned to the [Flaticon](https://www.flaticon.com) aesthetic.

**Illustrations** (`src/components/illustrations/`) — Sip mascot, ambient scene, and onboarding hero — are original cartoon-flat SVGs. You can replace them with Flaticon assets and record attribution below.

| App usage | Source | Flaticon author |
| --- | --- | --- |
| Drop / hydration | [Flaticon — Water drop icons](https://www.flaticon.com/search?word=water%20drop) | _Fill in after download_ |
| Glass / drinking water | [Flaticon — Water glass icons](https://www.flaticon.com/search?word=water%20glass) | _Fill in after download_ |
| Weekly calendar | [Flaticon — Calendar icons](https://www.flaticon.com/search?word=calendar) | _Fill in after download_ |

**Suggested attribution** (README footer or app "Credits" section):

> Icons by [Author Name] from [Flaticon](https://www.flaticon.com/)

The current SVGs in the repo are **original** (no Flaticon attribution required). Replace them with Flaticon exports when you pick a final set and update the table above.

## Hydration formula

The calculator uses **30–40 ml per kg** by age, with a light BMI adjustment:

- Adults (14–64): 35 ml/kg
- Children (<14): 40 ml/kg
- Seniors (65+): 30 ml/kg

Result is rounded to 50 ml, clamped between 1500 and 4000 ml/day.

## Path to the App Store

1. Package with **Capacitor** or convert to **React Native / Expo**
2. Add icons, splash screen, and minimal permissions
3. Consider iOS widgets and local reminders
4. Ship as a PWA first (Add to Home Screen) while building the native app

## Suggested next steps

- [ ] Edit daily goal from settings
- [ ] Notifications / reminders
- [ ] Streak of consecutive days meeting the goal
- [ ] Export data
- [ ] Automatic dark mode
- [ ] Final icon set from Flaticon + in-app attribution
