# 🚀 Quick Start Guide

## Start Developing

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Opens at http://localhost:5173
```

## Build & Deploy

```bash
# Build for production
npm run build

# Preview before deploying
npm run preview
```

## What to Customize

### 1. Update Products
**File**: `src/data/products.ts`
- Add/edit product information
- Update image URLs
- Set live app URLs
- List features & use cases

### 2. Change Brand Colors
**File**: `src/styles.css`
Find and update:
```css
--color-primary: #00ffae;           /* Neon green - main accent */
--color-background: #0a0e27;        /* Dark blue - background */
--color-surface: #111a3a;           /* Lighter blue - cards */
```

### 3. Update About/Services
**Files**: 
- `src/routes/About.tsx` - Your mission & values
- `src/routes/Services.tsx` - Your service offerings

### 4. Configure Email
**File**: `.env.local` (create if doesn't exist)
```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Key Features Explained

### 🎨 Design Elements
- **Dark Mode**: Professional dark theme with neon accents
- **Glassmorphism**: Transparent cards with blur effects
- **Animations**: Smooth transitions on all interactive elements
- **Responsive**: Works perfectly on mobile, tablet, desktop

### 🛍️ Product Marketplace
- **Advanced Filtering**: Filter by category, status, search
- **Product Cards**: Beautiful cards with hover effects
- **Product Details**: Full showcase with features & use cases
- **Direct Links**: Launch apps or view code

### 💬 Contact Integration
- **EmailJS Integration**: Send emails without backend
- **Form Validation**: Automatic field validation
- **Success Messages**: User feedback on submission
- **Responsive Layout**: Works on all devices

### 🎬 Animations
- Every page has smooth transitions
- Hover effects on buttons & cards
- Staggered animations on lists
- Loading states supported

## Component Usage Examples

### Using ProductCard
```typescript
import { ProductCard } from '../components/product';

<ProductCard product={product} detailed={true} />
```

### Using Button
```typescript
import { Button } from '../components/ui';

<Button variant="primary" size="lg">
  Launch App
</Button>
```

### Using Badge
```typescript
import { Badge } from '../components/ui';

<Badge variant="success">Live</Badge>
```

## File Organization

```
src/
├── components/          # Reusable components
├── routes/             # Page components
├── data/               # Data (products, etc)
├── theme.ts            # Design tokens
├── styles.css          # Global styles
├── App.tsx             # Routes setup
└── main.tsx            # Entry point
```

## Common Tasks

### Add New Product
1. Open `src/data/products.ts`
2. Copy an existing product
3. Update fields with new info
4. Save - it'll auto-appear on the Products page

### Change Hero Title
1. Open `src/routes/Home.tsx`
2. Find the `<h1>` tag
3. Edit the text
4. Save - browser auto-refreshes

### Update Services
1. Open `src/routes/Services.tsx`
2. Edit the `services` array
3. Add/remove items as needed
4. Save - changes appear instantly

### Add Navigation Link
1. Open `src/components/Layout.tsx`
2. Edit the `navItems` array
3. Add `{ path: '/new-page', label: 'Label' }`
4. Create new route in `src/routes/`

## Styling Tips

### Add Custom Styles
Create a new CSS file in `src/` and import in your component:
```tsx
import './myStyles.css';
```

### Use Design System Variables
```css
background: var(--color-primary);
padding: var(--spacing-lg);
border-radius: var(--border-radius-lg);
transition: all var(--transition-base);
```

### Classes Available
- `.section-block` - Card with glass effect
- `.button.primary` - Primary button
- `.product-grid` - Product grid layout
- `.contact-form` - Contact form styling

## Environment Variables

Create `.env.local` for sensitive data:

```env
# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID=service_xxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxx
VITE_EMAILJS_PUBLIC_KEY=public_key_xxxxx

# Optional: API endpoints
VITE_API_URL=https://api.example.com
VITE_ANALYTICS_ID=xxxxx
```

## Troubleshooting

**Q: Page not updating when I save?**
A: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

**Q: Getting module not found error?**
A: Run `npm install` again

**Q: Form not sending emails?**
A: Check `.env.local` has correct EmailJS credentials

**Q: Styles not applying?**
A: Clear browser cache, restart dev server

**Q: Build fails?**
A: Delete `node_modules` and `dist`, run `npm install` again

## Performance Tips

1. Optimize images (compress before uploading)
2. Use lazy loading for heavy images
3. Avoid too many animations
4. Test on slow networks

## Deployment Checklist

- [ ] Update product information
- [ ] Configure EmailJS (if using contact form)
- [ ] Update About section with your story
- [ ] Update Services with what you offer
- [ ] Change brand colors if desired
- [ ] Test all links work
- [ ] Test contact form
- [ ] Test on mobile
- [ ] Build project: `npm run build`
- [ ] Deploy `dist/` folder

## Important Resources

- **Framer Motion Docs**: https://www.framer.com/motion/
- **React Router Docs**: https://reactrouter.com/
- **CSS Variables Guide**: https://developer.mozilla.org/en-US/docs/Web/CSS/--*
- **EmailJS Docs**: https://www.emailjs.com/

## Getting Help

1. Check the **TRANSFORMATION_GUIDE.md** for detailed docs
2. Review component source code (well-commented)
3. Look at existing examples in routes/
4. Check TypeScript errors - they help!

## Next Steps

1. Customize your products
2. Update your brand colors
3. Configure email (if needed)
4. Test locally: `npm run dev`
5. Build: `npm run build`
6. Deploy to GitHub Pages, Netlify, or Vercel

---

**That's it! You're ready to launch.** 🚀

For detailed information, see `TRANSFORMATION_GUIDE.md`
