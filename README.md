# Casicoin — Crypto-Style Expense Tracker

A 5-page marketing + product website for **Casicoin**, a personal expense
tracker with a gold "crypto vault" aesthetic. Built with **React + Vite +
Tailwind CSS**, everything split into reusable components and files.

## Getting started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

> Requires Node 18+.

## Pages

| Route        | File                  | What it shows                                            |
| ------------ | --------------------- | -------------------------------------------------------- |
| `/`          | `pages/Home.jsx`      | Hero, stats, feature preview, how-it-works, testimonials |
| `/features`  | `pages/Features.jsx`  | Full feature grid + highlights                           |
| `/dashboard` | `pages/Dashboard.jsx` | Interactive expense dashboard (add/remove live)          |
| `/pricing`   | `pages/Pricing.jsx`   | Three plans + FAQ accordion                              |
| `/contact`   | `pages/Contact.jsx`   | Contact info cards + working contact form                |

## Project structure

```
src/
- components/        Reusable UI (Navbar, Footer, cards, charts, forms)
- pages/             The five routed pages
- data/
  - site.js          Brand info, nav, features, plans, FAQs, contact details
  - dashboard.js     Demo transactions, categories, budgets, chart data
- App.jsx            Layout + routes
- main.jsx           Entry (Router)
- index.css          Tailwind + fonts + base styles
```

## Brand & content

All brand details live in **src/data/site.js** - change them once and they
update everywhere:

- Phone: +91 8447659473
- Email: contact@casicoin.in
- Instagram: https://instagram.com/casi.coin

The coin logo is at public/casicoin-logo.png.

## Notable details

- Fonts: Bebas Neue (display), Manrope (body), JetBrains Mono (figures).
- Theme: dark + gold, configured in tailwind.config.js (colors, glows, animations).
- Dashboard uses recharts and live React state - adding or deleting a
  transaction recomputes the balance, charts, and budget bars instantly.
- Contact / Add-transaction forms are front-end only. Hook them to your
  API where the // TODO comment is in components/ContactForm.jsx.

## Notes

- The JS bundle is ~1.26 MB (mostly recharts). For production you can
  code-split the /dashboard route with React.lazy to trim initial load.
