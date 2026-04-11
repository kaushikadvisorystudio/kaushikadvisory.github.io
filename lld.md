# Low-Level Design (LLD)

## Folder structure

- `src/`
  - `assets/` (optional image assets in future)
  - `components/` — layout and shared UI elements
  - `data/` — static product data used in Products page
  - `routes/` — routed page components
  - `styles.css` — global styles and layout rules

## Routing

The app uses `react-router-dom` with a single layout route:

- `/` → `Home`
- `/services` → `Services`
- `/about` → `About`
- `/products` → `Products`
- `/contact` → `Contact`

The `Layout` component contains the header, footer, and `Outlet` for page content.

## Components

- `Layout.tsx`
  - sticky navigation header
  - route-aware links
  - page wrapper and footer

- `Home.tsx`
  - hero section
  - about summary
  - product preview cards

- `Products.tsx`
  - filter controls for category and status
  - search input
  - responsive card grid
  - empty state when no products match filters

- `About.tsx`
  - company story text
  - differentiator list

- `Services.tsx`
  - service cards with short descriptions

- `Contact.tsx`
  - validated form fields
  - email send with EmailJS
  - user status messaging

## Data flow

- `products.ts` exports static data consumed by `Home` and `Products`
- `Products` uses `useMemo` to filter items by category, status, and search text
- `Contact` validates required fields in the browser and submits using EmailJS

## Email integration

`Contact.tsx` sends email using `emailjs.sendForm`

- service ID: `VITE_EMAILJS_SERVICE_ID`
- template ID: `VITE_EMAILJS_TEMPLATE_ID`
- public key: `VITE_EMAILJS_PUBLIC_KEY`

### Validation

Required fields:
- `from_name`
- `from_email`
- `subject`
- `message`

On failure, the user sees a clear message and can retry.

## Build and deployment

- `npm run dev` — local development
- `npm run build` — production build to `dist`
- `npm run preview` — preview built app locally

## Extensibility

Future improvements:
- convert `Products` to CMS-driven or JSON-based backend
- add route-level code splitting with lazy loading
- add image assets to `public/` and replace remote placeholders
- add a serverless form backend or Web3Forms integration
