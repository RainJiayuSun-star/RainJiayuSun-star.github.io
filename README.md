# Rain Sun — Personal Portfolio

Personal portfolio website for Jiayu (Rain) Sun, built with React and Vite.

## Requirements

- **Node.js** (LTS recommended) and **npm**

All project dependencies are defined in `package.json` and installed automatically with `npm install`:
- **Core**: `react` (`^19.1.1`), `react-dom` (`^19.1.1`), `react-router-dom` (`^7.12.0`)
- **UI & Styling**: `bootstrap` (`^5.3.7`), `react-bootstrap` (`^2.10.10`), `react-tabs` (`^6.1.0`), `react-icons` (`^5.5.0`)
- **Animation**: `framer-motion` (`^12.23.12`) *(installed in `package.json`, currently unused)*
- **Tooling**: `vite` (`^7.1.0`), `eslint` (`^9.32.0`)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/RainJiayuSun-star/RainJiayuSun-star.github.io.git
   cd RainJiayuSun-star.github.io
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be served at `http://localhost:5173` (note: `vite.config.js` sets `strictPort: true`, so port `5173` must be free).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across all `.js` and `.jsx` files |

## Project Structure

- `src/pages/` — Page-level views (`HomePage`, `CSProjectsPage`, `PhotographyProjectsPage`, `NotFoundPage`)
- `src/components/` — Reusable sections (`MyNavbar`, `AboutMe`, `Experience`, `CSProjects`, `Contact`)
- `src/data/` — JSON data files (`myProfile.json`, `myExperience.json`, `myProjects.json`)
- `src/style/` — Custom CSS stylesheets
- `public/` — Static assets (images and icons)
