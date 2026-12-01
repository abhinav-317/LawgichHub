# LawgicHub

LawgicHub is a responsive React landing page for a legal intelligence workspace. It presents the product’s legal research, document review, AI insights, pricing, testimonials, and FAQ experiences in a polished single-page interface.

> This repository currently contains the frontend presentation layer. Search, authentication, payments, and document-processing actions are represented as UI flows and are not connected to a backend service.

## Features

- Responsive desktop and mobile navigation
- Hero section with legal research search UI
- Indian judgments and legal-workflow showcase
- Product feature cards and testimonials
- Pricing plans with a highlighted Pro tier
- Interactive FAQ accordion
- Scroll-reveal and ambient motion effects
- Reduced-motion support for accessibility
- Local image and SVG assets in `public/`

## Tech stack

- React 19
- Vite
- Tailwind CSS 3
- PostCSS and Autoprefixer
- React Icons
- ESLint

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

Clone the repository, move into the project directory, and install dependencies:

```bash
npm install
```

### Run locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project structure

```text
.
├── public/
│   ├── images/             # Hero and legal illustration assets
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/         # Page sections and reusable UI components
│   │   └── common/         # Buttons, cards, and section headings
│   ├── App.jsx             # Page composition and reveal observer
│   ├── index.css           # Tailwind layers and site visual system
│   └── main.jsx            # React entry point
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Customization

- Edit section content and navigation in `src/components/`.
- Update colors, layout, responsive behavior, and animations in `src/index.css`.
- Add or replace visual assets in `public/images/` and reference them with paths such as `/images/example.png`.
- Update page metadata and the browser title in `index.html`.

## Production build

Create the optimized static site with:

```bash
npm run build
```

The generated files are placed in `dist/` and can be deployed to any static hosting provider that supports single-page applications.

## License

No license has been specified for this project yet.
