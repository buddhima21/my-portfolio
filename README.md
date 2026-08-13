<h1 align="center">🌐 Buddhima Hewage — Personal Portfolio</h1>

<p align="center">
  <strong>A high-performance, visually immersive personal portfolio built with React 19, Three.js, GSAP, and Framer Motion.</strong>
</p>

<p align="center">
  <a href="https://github.com/Buddhima21" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-Buddhima21-181717?style=for-the-badge&logo=github" alt="GitHub"/>
  </a>
  <a href="https://www.linkedin.com/in/buddhima-hewage" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-Buddhima%20Hewage-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn"/>
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React 19"/>
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite" alt="Vite 8"/>
  <img src="https://img.shields.io/badge/Three.js-0.184-black?style=for-the-badge&logo=three.js" alt="Three.js"/>
</p>

---

## 📸 Overview

This portfolio is a cinematic, single-page application showcasing my skills, projects, and journey as a **Full-Stack Developer**, **Cloud Solutions Architect**, and **ML Enthusiast**. It features:

- A **WebGL shader background** (Three.js) on desktop with a CSS gradient fallback on mobile
- A **cinematic preloader** with animated entrance using Framer Motion
- **Lenis smooth scrolling** + **GSAP ScrollTrigger** for buttery scroll animations
- **Dark/Light theme** toggling with persistent CSS custom properties
- A **floating profile card** that morphs between the Hero and About sections (desktop only)
- A **click-spark** particle effect on every mouse click

---

## ✨ Features

| Section | Description |
|---|---|
| 🎬 **Preloader** | Animated cinematic intro before revealing the page |
| 🦸 **Hero** | Typewriter role animation, GSAP stagger entrance, WebGL/Shader background, parallax scroll |
| 👤 **About** | Character-split heading animation, bio, areas of focus |
| ⚡ **Tech Stack** | Infinite marquee carousel of 20 technologies with hover-lift cards |
| 🗂️ **Projects** | Glassmorphism 2×2 card grid with modal deep-dives & image galleries |
| 📅 **Timeline** | Academic & experience journey rendered as an animated timeline |
| 📬 **Contact** | Interactive 3D globe (Three.js + Rapier physics), email & social links |
| 🔗 **Sidebar** | Sticky dot-navigation for desktop — fades in after scrolling past the hero |
| 🌙 **Theme** | Dark/Light toggle, persisted via React Context |
| ✨ **Click Sparks** | Canvas-powered spark particles on every click |

---

## 🚀 Tech Stack

### Core

| Technology | Version | Role |
|---|---|---|
| **React** | 19 | UI framework |
| **Vite** | 8 | Build tool & dev server |
| **TypeScript types** | 19 | Type safety via `@types/react` |

### Animation & 3D

| Technology | Version | Role |
|---|---|---|
| **Three.js** | 0.184 | WebGL shader background, 3D globe |
| **@react-three/fiber** | 9 | React renderer for Three.js |
| **@react-three/drei** | 10 | Helpers & abstractions for R3F |
| **@react-three/rapier** | 2 | Physics engine for the Contact Globe |
| **GSAP** | 3.15 | Scroll-triggered animations, timelines |
| **Framer Motion** | 12 | Preloader & AnimatePresence transitions |
| **Lenis** | 1.3 | Smooth scrolling |
| **Meshline** | 3.3 | Line geometry for 3D globe arcs |

### Styling

| Technology | Role |
|---|---|
| **Tailwind CSS** | Utility classes |
| **Vanilla CSS** | Design tokens, custom properties, complex animations |
| **Google Fonts** | Fraunces · Sora · Inter · JetBrains Mono |

### Build & Dev

| Technology | Role |
|---|---|
| **vite-plugin-image-optimizer** | Compresses PNG/JPG/WebP assets at build time |
| **ESLint** | Linting with React Hooks & Refresh plugins |
| **PostCSS / Autoprefixer** | CSS vendor prefixing |

---

## 📁 Project Structure

```
my-portfolio/
├── public/                        # Static assets (favicon, etc.)
├── src/
│   ├── assets/                    # Images — profile photo, project screenshots
│   ├── components/
│   │   ├── HeroSection.jsx        # Typewriter + shader/parallax hero
│   │   ├── AboutSection.jsx       # Split-character heading + bio columns
│   │   ├── TechStackSection.jsx   # Infinite marquee tech grid
│   │   ├── ProjectsSection.jsx    # Glassmorphism project cards + modals
│   │   ├── ProjectModal.jsx       # Full-screen project detail modal
│   │   ├── TimelineSection.jsx    # Academic & experience timeline
│   │   ├── ContactSection.jsx     # 3D globe + contact form/links
│   │   ├── ContactGlobe.jsx       # Three.js / Rapier globe component
│   │   ├── Navbar.jsx             # Responsive navbar with theme toggle
│   │   ├── Preloader.jsx          # Cinematic animated preloader
│   │   ├── FloatingProfileCard.jsx # Morphing profile card (desktop)
│   │   ├── LineSidebar.jsx        # Sticky dot-nav sidebar (desktop)
│   │   ├── ShaderBackground.jsx   # WebGL fragment shader via R3F
│   │   ├── ClickSpark.jsx         # Canvas click-spark particle system
│   │   └── Footer.jsx             # Footer with links
│   ├── context/
│   │   └── ThemeContext.jsx       # Dark/Light theme provider
│   ├── hooks/
│   │   ├── useLenis.js            # Lenis smooth scroll hook
│   │   └── useGSAP.js             # GSAP + ScrollTrigger singleton
│   ├── App.jsx                    # Root layout, section orchestration
│   ├── main.jsx                   # React DOM entry point
│   └── index.css                  # Design tokens, global styles, animations
├── index.html                     # HTML shell with font preloads
├── vite.config.js                 # Vite + image optimizer config
├── tailwind.config.js             # Tailwind custom theme extension
└── package.json
```

---

## 🗂️ Featured Projects

### 🏠 RentEase

> Full-stack rental property management platform

- Interactive map-based property listings
- AI-powered chatbot for property discovery
- JWT auth with Role-Based Access Control (Admin, Owner, Tenant)
- Maintenance request workflows & digital agreement management
- **Stack:** React · Spring Boot · MongoDB · Tailwind CSS

🔗 [View on GitHub](https://github.com/buddhima21/RentEase)

---

### 📱 RentEase Mobile

> Full-stack mobile rental management (MERN)

- Full rental lifecycle — listings, bookings, agreements, wallet payments
- Push notifications & owner analytics dashboard
- **Stack:** React Native · Expo · Node.js · Express.js · MongoDB

🔗 [View on GitHub](https://github.com/buddhima21/RentEase-Mobile-App)

---

### 🏡 House Price Prediction

> Regression-based ML project

- Compared Linear Regression vs Gradient Boosting on the California Housing Dataset
- Evaluated with MSE, RMSE, and R² metrics
- **Stack:** Python · Scikit-learn · Pandas · NumPy · Jupyter

🔗 [View on GitHub](https://github.com/buddhima21/California-House-Price-Prediction)

---

### 🦷 Smile Dental

> Web-based Dental Clinic Management System

- Manages patient records, appointments, billing, and inventory
- JWT + Spring Security with 6 role-based dashboards
- **Stack:** Java · Spring Boot · Spring Security · MySQL · HTML · CSS

🔗 [View on GitHub](https://github.com/buddhima21)

---

## 🛠️ Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Buddhima21/my-portfolio.git
cd my-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

The optimized output will be in the `dist/` folder. Images are automatically compressed by `vite-plugin-image-optimizer`.

### Preview Production Build

```bash
npm run preview
```

---

## ⚡ Performance Highlights

- **Code splitting** — `ProjectsSection` and `ContactSection` are lazy-loaded via `React.lazy` + `Suspense`
- **Image optimization** — PNG/JPG/WebP compressed at build time (70–75% quality)
- **Mobile-aware rendering** — WebGL shader replaced with a CSS gradient on mobile to eliminate GPU overhead
- **Passive event listeners** — All scroll/mouse handlers registered with `{ passive: true }` for smooth performance
- **DNS prefetch** — Unsplash CDN domain prefetched to reduce gallery image latency

---

## 🎨 Design Decisions

- **CSS custom properties** power the entire design system — a single token swap flips between dark and light themes
- **No UI component library** — every component is hand-crafted for full creative control
- **GSAP context** pattern ensures all animations are properly cleaned up on component unmount
- **Lenis + GSAP ScrollTrigger** integrated via a shared singleton hook to avoid conflicts

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Connect

| Platform | Link |
|---|---|
| GitHub | [@Buddhima21](https://github.com/Buddhima21) |
| LinkedIn | [Buddhima Hewage](https://www.linkedin.com/in/buddhima-hewage) |

---

<p align="center">
  Made with ❤️ by <strong>Buddhima Hewage</strong> — Software Engineering Undergraduate at SLIIT
</p>
