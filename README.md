# VoltCare Electrician Service Booking Website

A complete production-ready electrician service booking website built with Next.js App Router, JavaScript/JSX, Tailwind CSS, Context API cart management, and Sonner toast notifications.

## Features

- Premium responsive light theme
- Sticky navbar with mobile menu and live cart badge
- Home page with hero, service previews, workflow, testimonials, FAQ, CTA, and footer
- About page with mission, vision, statistics, team, and customer satisfaction sections
- Services page with search, category filters, loading skeletons, realistic images, ratings, durations, prices, and add-to-cart buttons
- Cart page with quantity controls, remove actions, subtotal, automatic 10% discount for 3 or more services, final total, empty cart state, and full booking form
- Context API cart state with localStorage persistence
- Bottom-right toast notifications for add, remove, and booking submission
- SEO metadata for all pages
- Clean ZIP-ready folder structure

## Tech Stack

- Next.js App Router
- JavaScript and JSX only
- Tailwind CSS
- React Context API
- Sonner notifications
- Lucide React icons

## Project Structure

```text
app/
  about/page.js
  cart/page.js
  services/page.js
  layout.js
  page.js
components/
  CartClient.jsx
  Footer.jsx
  LoadingSkeleton.jsx
  Logo.jsx
  Navbar.jsx
  Providers.jsx
  ScrollToTop.jsx
  SectionHeading.jsx
  ServiceCard.jsx
  ServicesExplorer.jsx
context/
  CartContext.jsx
data/
  services.js
public/
  brand-mark.svg
  favicon.svg
styles/
  globals.css
utils/
  pricing.js
eslint.config.mjs
next.config.js
package.json
postcss.config.js
tailwind.config.js
README.md
```

## Installation

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Notes

- Service images are loaded from Unsplash remote URLs and are already allowed in `next.config.js`.
- Cart data persists in browser localStorage under `voltcare-cart`.
- The 10% discount is applied automatically when the total selected service quantity is 3 or more.
