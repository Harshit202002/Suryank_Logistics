# Suryank Logistic – Next.js website

Pan-India Truck Logistics & Godown Network for Gautam Choudhary (Suryank Logistic).

## Getting started
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Structure
```
src/
  app/            layout (metadata, fonts), page, robots, sitemap, icon, OG image, 404
  components/
    layout/       Header (mobile menu), Footer
    sections/     Hero, Stats, Services, Process, Quote
    ui/           Button, Container, Logo, SectionHeading, icons, SVG illustrations
    seo/          JsonLd (Organization + WebSite structured data)
  data/site.js    All copy, nav, stats, services, steps, contact details
  lib/cn.js       Class-name helper
tailwind.config.js  Brand colours and fonts
```

## Customising
- Edit `src/data/site.js` for name, copy, contact details and keywords. Replace the `[00]` placeholders.
- Brand colours live in `tailwind.config.js` (`teal`, `orange`, `ember`, ...).
- Set `NEXT_PUBLIC_SITE_URL` to the live domain so canonical URLs, sitemap and Open Graph are correct.

## SEO included
Metadata API (title template, description, canonical, Open Graph, Twitter), JSON-LD, `robots.txt`, `sitemap.xml`, generated OG image, semantic landmarks, one `h1`, skip link, `lang`, theme colour.
