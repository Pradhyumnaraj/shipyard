# ShipYard

A product catalog storefront built with Next.js, TypeScript, and the App Router.

## Live site

https://pradhyumnaraj.github.io/shipyard/

## Lighthouse

Mobile Performance: **99/100** (Lighthouse 13.7.0, production static export).

Largest Contentful Paint: 0.9 s. Cumulative Layout Shift: 0. The remaining
top opportunity is render-blocking requests (estimated savings: 150 ms).

![Lighthouse mobile report showing a Performance score of 99](./public/lighthouse/mobile-report.png)

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/shipyard/](http://localhost:3000/shipyard/).

Create the static production site with:

```bash
npm run build
```

The exported site is written to `out/`.
