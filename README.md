<div align="center">
  <img src="./assets/logos/maro-city-primary.svg" alt="Maro City" width="300">
  <h1>MARO CITY</h1>
  <p><strong>Play. Compete. Repeat.</strong></p>
  <p>A sports, gaming and training destination concept for Cairo, Egypt.</p>
  <p><a href="https://maro-city.vercel.app">Visit the live website</a></p>
  <p>
    <img alt="Static website" src="https://img.shields.io/badge/site-static-101010?style=flat-square">
    <img alt="HTML" src="https://img.shields.io/badge/HTML-semantic-B7FF32?style=flat-square&labelColor=101010">
    <img alt="CSS" src="https://img.shields.io/badge/CSS-responsive-B7FF32?style=flat-square&labelColor=101010">
    <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-vanilla-B7FF32?style=flat-square&labelColor=101010">
  </p>
</div>

---

## The brand

**Maro City** brings sport, play and community together in one energetic club experience. Its visual world pairs an ownable neon-lime **M** mark with confident typography, court-inspired geometry and candid, high-energy photography.

| Mission | Vision |
| --- | --- |
| Make it easy for people to play, train and spend time together. | Become a recognizable go-to destination for sport and entertainment in Cairo. |

**Personality:** modern · premium · sporty · futuristic · minimal · bold  
**Brand promise:** one destination, many ways to play.

### Logo

<div align="center">
  <img src="./assets/logos/maro-city-primary.svg" alt="Maro City primary logo on a light background" width="320">
  &nbsp;&nbsp;
  <img src="./assets/logos/maro-city-reversed.svg" alt="Maro City reversed logo on a dark background" width="320">
</div>

The supplied SVG lockups preserve the website's existing tilted lime **M** tile and MARO CITY wordmark concept. Use the dark-wordmark lockup on light surfaces and the reversed lockup on dark surfaces. See the [logo usage guide](./docs/brand-identity/logo-usage.md) before adapting either.

### Color system

![Maro City core palette](./assets/brand/brand-palette.svg)

| Color | HEX | Use |
| --- | --- | --- |
| Neon Lime Green | `#B7FF32` | Signature mark, calls to action and sparing highlights |
| Deep Black | `#101010` | Primary dark surfaces and text |
| Dark Charcoal | `#1B1B1B` | Secondary dark surfaces |
| Pure White | `#FFFFFF` | Reversed logo and high-contrast content |

Supporting neutrals and usage notes are in the [color guide](./docs/brand-identity/colors.md).

### Typography

- **Space Grotesk** — display headlines, wordmark and numeric emphasis.
- **DM Sans** — English body copy, navigation, labels and controls.
- **Cairo** — Arabic body copy and interface; the page switches to RTL with Arabic.
- System sans-serif fallbacks keep the interface readable if web fonts are unavailable.

Read the [typography guide](./docs/brand-identity/typography.md) for sizing and hierarchy.

## Experiences

| Experience | What it offers |
| --- | --- |
| Football | Two five-a-side pitches |
| Padel | Two courts |
| Gaming PCs | Gaming PC zone; final capacity and setup to be confirmed |
| PlayStation | PlayStation gaming zone; final setup to be confirmed |
| Gym | Fully equipped gym; membership pricing is not yet provided |

Each activity has a dedicated experience card, icon, description and booking entry point. Pricing shown in the prototype is **indicative**: it was converted from the prior MAD price table using a reference rate of `1 MAD = 5.330648 EGP` (4 Dec 2026), then rounded to the nearest 10 EGP. Confirm all rates, time bands and legacy room/package options with the club before publishing them as commercial details.

## Website features

- Responsive single-page site with activity, pricing, offers, visit and booking sections.
- English/Arabic language switch with right-to-left layout.
- Booking-request form with resource, duration, quantity, date and sample-time selection.
- Client-side price totals and indicative package calculations; promotional codes stay inactive until terms are confirmed.
- Device-local booking history, cancellation, booking references and `.ics` calendar export.
- WhatsApp confirmation link is enabled only after a real club number is configured.
- Sample times are not live availability. The site does **not** make a server-side reservation or guarantee a slot across devices. A backend is required for production inventory, customer accounts, payments or an admin dashboard.

The source project contained operational hours, equipment counts, room tiers and active-looking promotions that have not been independently confirmed. Unverified hours and counts are not presented as facts; offer codes are disabled. The booking schedule remains a clearly labeled sample until the club supplies real hours and shared availability.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Maro City desktop homepage](./assets/screenshots/homepage-desktop.png) | ![Maro City mobile homepage](./assets/screenshots/homepage-mobile.png) |

The social campaign layout is also available as an editable [SVG template](./assets/brand/social-post-template.svg).

## Technology

- Semantic HTML5
- CSS3 (custom properties, Grid, Flexbox and responsive media queries)
- Vanilla JavaScript (ES modules are not required)
- Browser `localStorage`, native `<dialog>`, `IntersectionObserver`, and `Intl`
- Google Fonts with system fallbacks

There is no build step or package manifest in the current project.

## Run locally

1. Clone or download the repository.
2. Open `index.html` directly, or serve the project root so browser storage and asset paths behave consistently.

For example, with Node.js available:

```bash
npx --yes http-server . -p 4173
```

Then open `http://localhost:4173`. In VS Code, the Live Server extension is another option.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── brand/
│   │   ├── brand-palette.svg
│   │   ├── court-line-pattern.svg
│   │   └── social-post-template.svg
│   ├── logos/
│   │   ├── favicon.svg
│   │   ├── mark.svg
│   │   ├── maro-city-primary.svg
│   │   └── maro-city-reversed.svg
│   └── screenshots/
│       ├── homepage-desktop.png
│       └── homepage-mobile.png
├── docs/
│   └── brand-identity/
│       ├── brand-guidelines.md
│       ├── brand-guidelines.html
│       ├── maro-city-brand-guidelines.pdf
│       ├── colors.md
│       ├── logo-usage.md
│       └── typography.md
└── README.md
```

## Brand documentation

- [Complete brand guidelines](./docs/brand-identity/brand-guidelines.md)
- [Designed guideline presentation](./docs/brand-identity/brand-guidelines.html)
- [Print-ready PDF](./docs/brand-identity/maro-city-brand-guidelines.pdf)
- [Color palette and accessible usage](./docs/brand-identity/colors.md)
- [Typography and hierarchy](./docs/brand-identity/typography.md)
- [Logo variants and clear-space rules](./docs/brand-identity/logo-usage.md)

## Roadmap

- [ ] Confirm real Egyptian contact, WhatsApp, Instagram and venue address.
- [ ] Confirm commercial prices, gym memberships, opening hours, equipment capacity and offer terms.
- [ ] Add a server-backed availability and reservation API with concurrency-safe holds.
- [ ] Add admin tools for schedules, resources, bookings and pricing.
- [ ] Add privacy notice, retention policy and consent before collecting customer data.
- [ ] Add production monitoring, automated browser tests and deployment workflow.
- [ ] Replace remote stock photography with approved, optimized Maro City photography.

## Contact and social

Business contact details have not been supplied. Add the official club phone, WhatsApp number, email and social handles before launch; the interface intentionally avoids publishing invented details.

| Channel | Status |
| --- | --- |
| Phone / WhatsApp | Not provided |
| Email | Not provided |
| Instagram | Official profile not provided; website link intentionally inactive |
| Venue address | Cairo, Egypt; exact address not provided |

---

<div align="center"><sub>MARO CITY · ONE CITY. EVERY KIND OF GAME.</sub></div>
