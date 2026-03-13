🌸 About This Project

A Single Page Application built with React + React Router v6, designed as a personal portfolio for Vaidehi Sharma — CSE student specialising in Artificial Intelligence & Machine Learning.


✨ Features
FeatureDescription🏠 Home PageHero section, AI/ML project cards, tech stack strip👤 About PageBio, interests, skill bars, React Router concepts, contact🔗 SPA NavigationNo full page reloads — instant transitions via Link🎨 White ThemeSoft purple/pink pastel, Plus Jakarta Sans font📱 ResponsiveWorks on mobile, tablet, and desktop🔴 404 PageCustom Not Found route

📁 Folder Structure
src/
├── pages/
│   ├── Home.jsx       ← Hero, projects, skills strip
│   ├── About.jsx      ← Bio, skill bars, concepts, contact
│   └── NotFound.jsx   ← 404 page
├── App.jsx            ← BrowserRouter + Navbar + Routes
├── main.jsx           ← Entry point
└── index.css          ← Global styles

⚛️ React Router Concepts Used
ConceptPurposeBrowserRouterWraps app with routing contextRoutesRenders first matching routeRouteMaps path → componentLinkSPA navigation without reloaduseLocationActive nav link highlightinguseNavigateProgrammatic navigation

🚀 Getting Started
bashgit clone https://github.com/vaidehi84/23BAI70334_PracticalMST.git
cd 23BAI70334_PracticalMST
npm install
npm run dev
```

Open `http://localhost:5173` in your browser 🎉

---

## 🤖 Tech Stack
```
⚛️  React 18          →  UI library
🔀  React Router v6   →  Client-side routing
⚡  Vite 5            →  Build tool & dev server
🎨  CSS Variables     →  Theming & design tokens
🔤  Plus Jakarta Sans →  Typography
