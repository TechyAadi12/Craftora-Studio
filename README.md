# ZORVANI Digital

ZORVANI Digital is a Next.js App Router website for web development, local SEO, social media management, and business software services. The site focuses on Varanasi, Gorakhpur, Prayagraj, Ballia, and Ghazipur, Uttar Pradesh.

## Development

```bash
npm install
npm run dev
```

Run the production checks with:

```bash
npm run lint
npm run build
npm start
```

## SEO routes

- Homepage: `/`
- Service pages: `/services/website-development`, `/services/seo-optimization`, `/services/social-media-management`, `/services/business-software-solutions`
- City pages: `/seo-website-development-varanasi`, `/seo-website-development-gorakhpur`, `/seo-website-development-prayagraj`, `/seo-website-development-ballia`, `/seo-website-development-ghazipur`
- Generated crawler files: `/robots.txt` and `/sitemap.xml`

Update the shared business details in `src/config/site.ts`, service content and indicative pricing in `src/config/service-pages.ts`, and city-specific copy and FAQs in `src/config/cities.ts`.
