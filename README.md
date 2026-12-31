# Matthew Eleazar — Portfolio
 
Personal portfolio site built with React + Vite. Features pages for Home, Experience (including certifications), and Projects.
 
**Live:** [matteleazar.tech](https://matteleazar.tech)
 
---
 
## Tech Stack
 
- **Framework:** React 19 + Vite
- **Routing:** React Router DOM
- **Styling:** Material UI, Material Icons and Emotion
- **Fonts:** Roboto (self-hosted via Fontsource)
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
│   ├── Certifications.jsx
│   ├── Halo.jsx
│   ├── Skills.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── Experience.jsx
│   └── Projects.jsx
├── styles/
│   └── Halo.css
├── theme.js
├── App.jsx
└── main.jsx
```
 
---
 
## Customization
 
| What | Where |
|---|---|
| Personal info / bio | `src/pages/Home.jsx` |
| Experience & education | `src/pages/Experience.jsx` |
| Projects | `src/pages/Projects.jsx` |
| Certifications | `src/components/Certifications.jsx` |
| Profile photo | `public/mesoph.jpg` |
| Color theme | `palette` in `src/theme.js` |
 
---