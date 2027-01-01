# Matthew Eleazar — Portfolio
 
Personal portfolio site built with React + Vite. Home includes an expandable work history and six featured projects. Experience and Projects have dedicated pages.
 
**Live:** [matteleazar.tech](https://matteleazar.tech)
 
---
 
## Tech Stack
 
- **Framework:** React 19 + Vite
- **Routing:** React Router DOM
- **Styling:** IBM Carbon React, Carbon icons and Sass
- **Fonts:** IBM Plex Sans and IBM Plex Mono (self-hosted)
- **Deployment:** Vercel
 
---
 
## Getting Started
 
```bash
# Install dependencies
npm install
 
# Start dev server (http://localhost:5800)
npm run dev
 
# Preview on a trusted local network using the Network URL Vite prints
npm run dev -- --host 0.0.0.0

# Production build
npm run build
 
# Preview production build locally
npm run preview
```
 
---
 
## Project Structure
 
```
src/
├── components/
│   ├── Experience.jsx
│   ├── Certifications.jsx
│   ├── Skills.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
├── data/projects.js
├── pages/
│   ├── Home.jsx
│   └── Projects.jsx
├── portfolio.scss
├── App.jsx
└── main.jsx
```
 
---
 
## Customization
 
| What | Where |
|---|---|
| Personal info / bio | `src/pages/Home.jsx` |
| Experience & education | `src/components/Experience.jsx` |
| Projects | `src/data/projects.js` |
| Certifications | `src/components/Certifications.jsx` |
| Profile photo | `public/mesoph.jpg` |
| Color theme | Carbon Gray 100 in `src/portfolio.scss` |
 
---