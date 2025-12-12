# Greenfields Commerce Starter

Next.js ecommerce experience that is wired for Firestore inventory, EmailJS support forms, and Cloudinary asset uploads. Built with the App Router so it can be deployed straight to Vercel.

## Getting started

```bash
npm install
cp env.example .env.local
npm run dev
```

## Required environment

Populate `.env.local` with:

- Firebase web keys (`NEXT_PUBLIC_*`) for client-side SDK usage if needed later
- Firebase Admin keys (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) for Firestore reads/writes via API routes
- EmailJS keys (`EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`) for the contact form
- Cloudinary credentials (`CLOUDINARY_*`) for signed uploads

## Integrations

- **Firestore**: `src/lib/productService.js` powers `/api/products` and the product grid. When credentials are missing it falls back to sample data.
- **EmailJS**: `src/app/api/contact/route.js` calls the REST endpoint so requests stay server-side.
- **Cloudinary**: `src/app/api/cloudinary-signature/route.js` produces an upload signature that the client-side uploader consumes.

## Deploying to Vercel

1. Push the repo to GitHub.
2. Create a new Vercel project from that repository.
3. Add the environment variables from `.env.local` inside Vercel’s dashboard (Production + Preview).
4. Trigger a deploy — API routes become serverless functions automatically.

