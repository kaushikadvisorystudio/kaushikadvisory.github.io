# Start Guide

## 1. Install dependencies

Open a terminal inside the `kaushik-advisory-studio` folder and run:

```bash
npm install
```

## 2. Set up EmailJS credentials

Create a `.env` file in the project root with these values:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Then configure EmailJS by signing into https://www.emailjs.com and creating:

- a Service (e.g. Gmail)
- a Template mapping `from_name`, `from_email`, `subject`, `message`
- a Public Key / user ID

## 3. Run locally

```bash
npm run dev
```

Open the URL shown in the terminal, usually `http://localhost:5173`.

## 4. Prepare for free deployment

### GitHub Pages

1. Build the site:

```bash
npm run build
```

2. Copy the contents of `dist/` to a `docs/` folder in your repository root,
   or deploy the `dist/` folder using a deployment service.

3. In GitHub repository settings, enable GitHub Pages from the `docs/` folder or `gh-pages` branch.

### Netlify / Vercel / Cloudflare Pages

- Connect your GitHub repository.
- Set the build command to `npm run build`.
- Set the publish directory to `dist`.

## 5. Update branding and content

- Replace the hero text in `src/routes/Home.tsx`
- Replace service descriptions in `src/routes/Services.tsx`
- Add real product entries in `src/data/products.ts`
- Replace the hero background image URL in `src/styles.css`

## 6. If you prefer Web3Forms instead of EmailJS

- Replace the email send logic in `src/routes/Contact.tsx` with a POST request to Web3Forms
- Use your free Web3Forms endpoint and form token
- Keep the same validation logic for required fields
