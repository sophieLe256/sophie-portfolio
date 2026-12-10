# Sophie Le — Software Engineering Portfolio

A responsive React portfolio for **Bao Nhi (Sophie) Le**, showcasing full-stack projects, enterprise application modernization work, and Azure credentials.

**[Live portfolio](https://sophie-portfolio-one.vercel.app/)** · **[GitHub profile](https://github.com/sophieLe256)** · **[LinkedIn](https://www.linkedin.com/in/sophie-le-1a2614201/)**

## What’s on the site

- **Selected Work:** Four project cards with real screenshots or artwork from their repositories. Select an image to open a larger version.
- **Experience & credentials:** Capgemini application modernization work, an Antra MEAN stack internship, Azure certifications, and a computer science degree from Georgia State University.
- **Résumé & contact:** A downloadable résumé and direct contact links.

## Featured projects

| Project | What it does | Stack |
| --- | --- | --- |
| [Aurelle Nail Lounge](https://github.com/sophieLe256/Aruelle-Nail-Louge) | Salon booking with live availability, conflict checks, and appointment management | React, TypeScript, Cloudflare D1, Drizzle ORM |
| [TrackTrek](https://github.com/sophieLe256/CSC-SWE-Group3) | Courier tracking capstone with map-based routes, delivery notifications, and authentication | React, Django, Google Maps |
| [Bad Rabbits](https://github.com/sophieLe256/Web-project) | E-commerce catalog with filtering, pagination, and a protected admin dashboard | React, Node.js, MySQL, AWS |
| [SoleFusion Hub](https://github.com/sophieLe256/mobile_final_app_project) | Mobile sneaker storefront with sign-in, favorites, a cart, and order history | Flutter, Dart, Firebase |

## Run locally

Use **Node.js 22** and npm, matching the GitHub Actions workflow.

```bash
git clone https://github.com/sophieLe256/sophie-portfolio.git
cd sophie-portfolio
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). No API keys or database are needed to run the portfolio itself.

## Test and build

```bash
npm test -- --watchAll=false
npm run build
```

The production build is written to `build/`. [Portfolio CI](.github/workflows/ci.yml) installs dependencies, runs the tests, and builds the app on pull requests targeting `main` and pushes to `main`. The live portfolio is hosted on Vercel.

## Source guide

| Path | Purpose |
| --- | --- |
| [`src/App.js`](src/App.js) | Page sections, project data, experience, and contact links |
| [`src/App.css`](src/App.css) | Portfolio styles and responsive layout |
| [`src/assets/`](src/assets/) | Portrait, project images, and résumé |
