# 🚀 Senior-Level Interactive Developer Portfolio

A premium, modern, and highly interactive Personal Developer Portfolio designed for elite Product Architects. Inspired by design systems from Apple, Vercel, Linear, Stripe, and Raycast.

Built using React JS, Tailwind CSS v4, Framer Motion, and EmailJS.

---

## ✨ Design & Engineering Highlights

*   **Dark-First / Premium Aesthetic:** Fully customized CSS glassmorphism panels, floating interactive mesh rings, and tailored neon-glow cards.
*   **Physics-Based Particle Network:** A canvas-based node/web connection system that floats naturally and responds dynamically to user pointer locations.
*   **Tactile Magnetic Micro-interactions:** Mouse-follow physics pulling critical CTA buttons smoothly toward the cursor vector.
*   **3D Parallax Card Tilt:** Direct mouse-coord tilt matrix calculation on project showcases and tech-stack entries without bloated dependencies.
*   **Typwriter Cycles:** A customized hooks-driven typewriter effect for rotating title roles.
*   **Case Study Modals:** Highly detailed project overlays including overview summaries, learnings, and technical challenge deep-dives.
*   **Interactive Certifications Slider:** A responsive sliding card carousel supporting lightbox enlargements with verification redirects.
*   **Validated Forms & Honeypot Spam Traps:** Bulletproof contact validation via `react-hook-form` paired with a silent honeypot trap to capture bot submissions.
*   **Fully Accessible (WCAG AA):** ARIA labels, semantic markup hierarchy, and keyboard focus states.
*   **Speed & SEO Optimized:** Asynchronous metadata injecting, Open Graph, sitemaps, structured JSON-LD schemas, image lazy loading, and split-code lazy imports.

---

## 📂 Senior Architecture & File Structure

```text
src/
├── assets/                     # Core static images & SVG elements
├── components/
│   ├── common/
│   │   ├── CustomCursor.jsx    # Custom canvas mouse follower
│   │   ├── ErrorBoundary.jsx   # Error fallback system
│   │   ├── ScrollToTop.jsx      # Sticky scroll back button
│   │   └── SEO.jsx              # Helmet SEO and JSON-LD schema builder
│   ├── layout/
│   │   ├── Header.jsx          # Desktop navbar & mobile slider menu
│   │   └── Footer.jsx          # Social directories and scroll resetter
│   └── ui/
│       ├── Counter.jsx         # Viewport-triggered counting increments
│       ├── Magnetic.jsx        # Elastic mouse pull container
│       ├── ParticlesBg.jsx     # Hardware accelerated canvas node systems
│       └── Tilt.jsx            # 3D relative perspective tilt wrapper
├── context/
│   └── ThemeContext.jsx        # Light/Dark context with LocalStorage caching
├── data/
│   └── portfolioData.js        # SINGLE POINT OF STATIC DATA ENTRY
├── hooks/
│   └── useTypingEffect.js      # Typewriting cycle loops
├── pages/
│   ├── Home.jsx                # Layout & section aggregator
│   └── NotFound.jsx            # Glitched 404 fallback page
├── sections/
│   ├── Hero/                   # Introduction & CTAs
│   ├── About/                  # Bio stats & values
│   ├── Education/              # Alternating timeline nodes
│   ├── TechStack/              # Interactive grid of tools
│   ├── Skills/                 # Category skill progress fills
│   ├── Projects/               # Project grid and case study lightbox
│   ├── Certificates/           # Slider credentials & verification
│   └── Contact/                # Email form validation and honey traps
├── App.jsx                     # Router config and lazy page bundles
└── index.css                   # Global styles & Tailwind v4 configurations
```

---

## ⚙️ Quick Start & Setup

### 1. Clone & Install Dependencies
First, open your terminal inside the project directory and run:
```bash
npm install
```

### 2. Local Development Server
Launch the development build locally:
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Customize Content
To edit the copy, statistics, education timeline, projects, or credentials, modify the single static data manager file:
👉 **`src/data/portfolioData.js`**

*All components parse metadata directly from this file. No hardcoded markup is present in render containers.*

### 4. Configure Contact Form (EmailJS)
To enable active client-side email delivery, create an account on [EmailJS](https://www.emailjs.com/). 

Create a `.env` file in the root directory and add your keys:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

*Note: If no environment keys are detected, the contact form will automatically execute a simulated loading/success indicator after a short delay, logging form output details safely in the console for evaluation.*

### 5. Production Compilation
Bundle the codebase into high-performance distribution assets:
```bash
npm run build
```

This compiles optimized code chunks into the `dist/` folder, ready for direct hosting on Netlify, Vercel, or AWS S3.
