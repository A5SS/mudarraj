# مدرّج · Mudarraj

منصة لإدارة التدريب التعاوني، تجمع الطالب وجهة التدريب والمشرف الجامعي في ملف واحد.

A co-op training platform built with Angular. The student, the host organisation and the university supervisor work on the same placement file, from application to final evaluation.

**[a5ss.github.io/mudarraj](https://a5ss.github.io/mudarraj/)**

![Mudarraj home page](docs/home.jpg)

## Features

- Opportunity search across 22 fields and 150 cities, grouped by the 13 regions of Saudi Arabia
- Three connected portals: an action in one moves the placement forward in the others
- Weekly timesheets, reports and a four-criteria evaluation
- Arabic, right-to-left layout for phone and desktop
- Every page prerendered, so it runs on static hosting

There is no backend. The opportunities are sample data, and the placement state resets when the page is closed.

## Getting started

Requires Node.js 24.

```bash
npm install
npm start
```

| Command               | Purpose                           |
| --------------------- | --------------------------------- |
| `npm start`           | Development server on port 4200   |
| `npm test`            | Unit tests                        |
| `npm run lint`        | ESLint                            |
| `npm run build`       | Production build                  |
| `npm run build:pages` | Production build for GitHub Pages |

## Structure

```
src/app
├── brand          logo, wordmark and patterns
├── home           landing page sections
├── identity       brand guidelines page
├── opportunities  regions, fields, search and results
├── placement      placement state shared by the portals
├── portals        student, host and supervisor
├── scenes         images and their responsive sizes
└── shell          header and navigation
```

## Notice

Mudarraj is an independent project and is not affiliated with any government or educational body.

## Copyright

© 2026 عبدالله العمراني. جميع الحقوق محفوظة.

© 2026 Abdullah Al-Omrani. All rights reserved. The code, design, name, logo and visual identity may not be copied, reused, modified or distributed without written permission. See [LICENSE](LICENSE).

The IBM Plex Sans Arabic typeface belongs to IBM and is used under the [SIL Open Font License](public/fonts/OFL.txt).

Built by [Abdullah Al-Omrani](https://s6.sa).
