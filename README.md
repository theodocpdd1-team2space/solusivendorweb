# SolusiVendor.com

Static-first Next.js marketing website for SolusiVendor.com, a website creation service for event vendors.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React
- Static pages first, no database required for MVP 1

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## VPS Flow

```bash
git pull
npm install
npm run build
npm run start
```

For long-running deployment, run the app behind PM2, Docker, or Coolify, then expose it through Nginx reverse proxy and Cloudflare DNS/SSL.

## Content Notes

- Update `BRAND.whatsappNumber` in `lib/constants.ts` before launch.
- Public assets live in `public/` and are referenced as `/solusivendor.png`, `/banner1.png`, etc.
- MVP intentionally does not include auth, database, payment gateway, or a real admin panel.
