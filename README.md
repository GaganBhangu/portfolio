# Gagandeep Kaur — Portfolio

A static, multi-page personal portfolio built with **React + Vite**. No backend required.

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, stats, domain expertise |
| `/about` | About — summary, education, languages, soft skills |
| `/skills` | Skills — grouped technology cards |
| `/experience` | Experience — timeline of roles and projects |
| `/projects` | Projects — freelance and personal project cards |
| `/contact` | Contact — email, phone, location, LinkedIn |

## Tech Stack

- **React 18** — UI
- **React Router v6** — client-side routing
- **Vite 5** — build tool and dev server
- **Plain CSS** — custom design system with CSS variables (no UI library)

## Project Structure

```
portfolio/
├── client/
│   ├── src/
│   │   ├── data/
│   │   │   └── portfolio.js       # all resume data (single source of truth)
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx
│   │   ├── index.css              # design tokens (CSS variables)
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── package.json                   # root scripts
```

## Getting Started

**Requirements:** Node.js v18+

```bash
# Install dependencies
cd client
npm install

# Start dev server (http://localhost:5173)
npm run dev
```

Or from the project root:

```bash
npm run dev
```

## Scripts

Run from the project root:

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server at `http://localhost:5173` |
| `npm run build` | Build for production → `client/dist/` |
| `npm run preview` | Preview the production build locally |

## Updating Content

All resume data lives in one file: [`client/src/data/portfolio.js`](client/src/data/portfolio.js)

Edit that file to update name, contact info, skills, experience, or projects. No other files need to change.

## Deployment

After running `npm run build`, the `client/dist/` folder contains static HTML, CSS, and JS ready to deploy to any static host:

- **Netlify** — drag and drop `client/dist/`
- **Vercel** — set root to `client`, build command `npm run build`, output `dist`
- **GitHub Pages** — push `client/dist/` contents to the `gh-pages` branch
