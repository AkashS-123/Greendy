# Greendy — Digital Marketing Agency Site

A pixel-inspired recreation of the Greendy landing page, rebuilt as a full
React application with client-side routing and a light/dark theme toggle.

## Stack

- **React 18** + **TypeScript**
- **Vite 5** for dev server / bundling
- **Tailwind CSS 3** (class-based dark mode)
- **React Router 6** for routing
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev
```

The dev server prints a local URL (typically `http://localhost:5173`).

Other scripts:

```bash
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## Project structure

```
src/
  components/   Navbar, Footer, ThemeToggle, shared UI (CheckItem, SectionHeading, PageHero)
  context/      ThemeContext — light/dark mode with localStorage persistence
  lib/          Static content (services, stats, testimonials, strategy cards)
  pages/        Route-level pages (Home, Who we are, What we do, service detail, Reviews, Blog, Contact, 404)
  sections/     Reusable landing-page sections composed on the Home page
```

## Routing

| Path                     | Page                                   |
| ------------------------ | --------------------------------------- |
| `/`                      | Home — full landing page                |
| `/who-we-are`             | About the agency                        |
| `/what-we-do`             | Services overview                       |
| `/what-we-do/:slug`       | Individual service detail               |
| `/reviews`                 | Client reviews                          |
| `/blog`                    | Blog / articles listing                 |
| `/contact`                 | Free website review request form        |
| `*`                         | 404 fallback                            |

## Theming

Dark mode is implemented with Tailwind's `class` strategy. `ThemeProvider`
(in `src/context/ThemeContext.tsx`) reads the user's saved preference (or
system preference on first visit), toggles the `dark` class on `<html>`, and
persists the choice to `localStorage`. Every section uses `dark:` variants,
so toggling the sun/moon icon in the header re-themes the entire site
instantly.

## Images

Photography is pulled from Unsplash at request time via direct image URLs —
no local binary assets are bundled. An internet connection is required the
first time each image loads in the browser.

## Notes

This project was authored file-by-file in an offline sandbox (no npm
registry access), so dependencies have not been installed or built here.
Run `npm install` followed by `npm run build` after downloading to confirm
everything compiles cleanly in your environment; open an issue in your own
workflow if anything needs adjusting.
