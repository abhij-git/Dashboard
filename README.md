## Student AI Initiative — Dashboard

Modern, demo-ready SaaS-style dashboard to visualize the progress of launching a student-led AI initiative from 0 → 1.

### Tech stack

- **Next.js (App Router) + React + TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components
- **Recharts** (interactive charts)
- **Framer Motion** (smooth animations)

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Pages

- **Overview**: key metrics, signup trend (line chart), event participation (bar chart), phase progress, timeline preview, and lessons learned
- **Initiative Timeline**: week-by-week milestones
- **Projects**: sample project table with categories/status/mentors
- **Insights**: domain breakdown (pie chart) + engagement/feedback metrics

### Notes

- All content uses **dummy data** (see `src/lib/demo-data.ts`).
- Charts are client-rendered to avoid SSR sizing warnings during builds.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy

Any Next.js-compatible host works (Vercel, Netlify, etc.). Build with:

```bash
npm run build
npm run start
```
