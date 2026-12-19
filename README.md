# TEJESWAR DOOLLA® — Creative Portfolio

A personal portfolio showcasing AI-powered advertising, creative direction, and video editing.

**Live website:** https://tejeswar-portfolio-ten.vercel.app  
**Repository:** https://github.com/tejeswardoolla/PORTFOLIO-CREATIVE

---

## Overview

This portfolio brings together selected advertising and video projects, presenting the creative work through a cinematic, minimal interface. It is designed to highlight the finished work first, with a focused experience across desktop, tablet, and mobile screens.

## Featured Work

- **AI Advertising** — Selected promotional and brand campaigns.
- **Video Editing** — Editing work presented through a dedicated showcase.
- **Project Previews** — Video projects open in an interactive playback modal.
- **Editing Showcase** — A dedicated video presentation with an interactive timeline.

## Built With

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- GSAP
- Framer Motion
- Lenis
- Lucide React
- Three.js

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/tejeswardoolla/PORTFOLIO-CREATIVE.git
cd PORTFOLIO-CREATIVE
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Production build

```bash
npm run build
```

The production-ready site is generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
.
├── public/
├── src/
│   ├── config/
│   └── ...
├── compressed_videos/
│   ├── 01_Hero_Video/
│   ├── 02_AI_Advertisements/
│   └── 03_Video_Editing/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

The `compressed_videos/` directory contains optimized MP4 assets used by the website. Original, uncompressed source videos are kept separately and are not required for the production build.

## Deployment

The site is configured for deployment on **Vercel** and is connected to the `main` branch of this repository. New commits pushed to the connected branch can trigger a production deployment.

## Contact

For project enquiries, collaborations, or creative work, reach out through the contact links on the [live portfolio](https://tejeswar-portfolio-ten.vercel.app).

---

© TEJESWAR DOOLLA®. All rights reserved.
