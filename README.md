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
- Daily progress ring with overflow visualization when you exceed your goal
- Goal celebration animation when you reach your daily target
- Weekly calendar with bar chart
- Today's history with undo for individual entries
- Draggable dashboard layout (reorder cards and persist the order)
- Languages: Spanish, English, and Italian

## PWA (Add to Home Screen)

SipWave includes a web app manifest, app icons, and iOS meta tags for home screen installation.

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
| `sipwave-dashboard-card-order-v1` | Dashboard card order |

There is no account and no server: if you clear site data or switch devices, nothing syncs automatically.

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

UI icons live in `src/components/icons/` as **inline SVGs**. Illustrations in `src/components/illustrations/` (Sip mascot, ambient scene, onboarding hero) are original cartoon-flat SVGs.

## Hydration formula

The calculator uses **30–40 ml per kg** by age, with a light BMI adjustment:

- Adults (14–64): 35 ml/kg
- Children (<14): 40 ml/kg
- Seniors (65+): 30 ml/kg

Result is rounded to 50 ml, clamped between 1500 and 4000 ml/day.
