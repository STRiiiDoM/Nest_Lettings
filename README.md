# Nest Lettings website

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4 and Framer Motion.

## Run it

```bash
npm ci
npm run dev                   # http://localhost:3000
npm run build && npm start    # production build
```

Contact enquiries go to `info@nestlettings.com` through [FormSubmit](https://formsubmit.co/) by default. No API key is needed. Submit a test from the contact page, open the activation email in the office inbox and click **Activate Form**. Verify delivery with a second test on the deployed site before accepting customer enquiries.

## Deploy with Node.js

Any Node host that runs Next.js works (for example Vercel on a paid plan, since the site is commercial).
Set these variables in the host's settings:

- `NEXT_PUBLIC_SITE_URL`: the live address, used for the sitemap and share previews.
- Optional `RESEND_API_KEY` and `ENQUIRY_FROM` (a verified sender) together select Resend instead of FormSubmit.

## Static preview

`./scripts/build-preview.sh` builds a plain HTML copy in `preview-out/` that works from any folder.
The contact form doesn't send in the preview.

## Where things live

- `src/data/properties.ts`: listings, branch contact details and the stats block.
- `src/data/services.ts`: landlord service tiers, process steps and compliance items.
- `src/app/landlord-fees`, `tenant-fees`, `complaints`, `privacy`: fees and legal pages.
- `src/app/globals.css`: brand colour tokens (navy, deep-blue, cream, soft-ivory, ivory, gold, champagne, brass,
  deep-green, bronze). Small uppercase labels use `text-eyebrow` (bronze, because gold text on cream is too faint to read).
- `public/videos/hero.mp4`: home page hero video.

## Still needed from Nest Lettings before launch

Search the code for `TODO(client)` and `To be confirmed`.

- Rent and deposit for each listing, and EPC and council tax bands checked against the certificates.
- Original, full-size photos of each property (the current ones are small) and confirmation of the editorial photos.
- Whether the hero video (stock footage of a villa, not a Nest Lettings home) is acceptable, or their own footage.
- Real figures for the stats block (it stays hidden until `SITE_STATS.verified` is set to true).
- Landlord fees including VAT, the tenant fee for changes to a tenancy, and the calculator percentages.
- Property Redress Scheme membership number, UKALA client money protection certificate number and ICO registration number.
- Complaints procedure timescales and email, privacy notice retention period.
- The live website domain.
