This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## November 2026 content restructure

Content comes from `../new file.md`. The existing fonts, colours, header, footer, hero composition, card styles, grids and animation components are retained. The specification's proposed redesign and transactional applications are outside this content update.

- Product content: `src/lib/data/products.ts` (seven products and seven V1 applications).
- Corporate content: `src/lib/data/company.ts`, `industries.ts` and `faqs.ts`.
- Innovation, Impact, Careers and Insights have dedicated `src/app/<route>/page.tsx` pages. These include the proposed innovation framework, product-by-product intended SDG alignment, career disciplines and insight topics. Careers and Insights retain explicit empty states until vacancies and articles are approved.
- Product status is unconfirmed; capability descriptions are planned. Product actions lead to enquiries, not unverified external applications.
- Existing logo/image assets are retained. Unconfirmed parent affiliation, leadership and live dashboard claims are removed from rendered pages. Confirm corporate domain and contact details before launch; the existing domain configuration is retained for compatibility.
- Online enquiries are only displayed when `RESEND_API_KEY`, `CONTACT_RECIPIENTS` and `CONTACT_FROM_EMAIL` are configured. `NEXT_PUBLIC_CONTACT_EMAIL` may hold an approved public contact email. The existing email delivery integration is retained; no messages were sent during this update.
- Legal pages are clearly labelled drafts and excluded from indexing and the sitemap. Careers and insights use honest empty states.
- The existing `/services` route is retained for compatibility; primary navigation now emphasizes industries and products. Remaining company pages are linked in the footer to preserve the compact header layout.

Validation: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
All three passed. Production HTTP checks passed for 32 routes, including all seven products, all seven V1 applications, corporate pages, enquiry interest content and unknown-route 404s. The build required network access for the existing Google Fonts. Visual/browser checks were unavailable because the browser access host could not be reached.
Deployment remains manual. Confirm launch status, domain, legal policies, approved contact channels and enquiry handling before publishing. No deployment was performed.
