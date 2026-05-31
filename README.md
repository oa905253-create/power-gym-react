# 💪 Power Gym — CSCI390 Phase 2

> A fully responsive, React-based gym website converted from a Phase 1 Bootstrap/HTML project into a modern Single-Page Application (SPA) using **ReactJS (Vite)** and **vanilla CSS with CSS Custom Properties**.

---

## 📋 Project Overview

**Course:** CSCI390 — Web Programming  
**Phase:** 2 (React SPA)  
**Student:** Omar Ahmad  
**Theme:** Power Gym — a premium fitness centre website

The project migrates a four-page static HTML/Bootstrap website into a fully-functional React SPA with:

- Client-side routing via **React Router v6**
- Reusable global components (Navbar, Footer)
- Pure CSS design system (no framework — custom CSS variables)
- Responsive layout supporting all screen sizes
- Semantic HTML5 and accessibility-friendly markup
- Professional commit history documenting feature development

---

## 🗂️ Pages

| Route        | Component       | Description                                      |
|--------------|-----------------|--------------------------------------------------|
| `/`          | `Home.jsx`      | Hero, About, What We Offer, Trainers, Testimonials |
| `/programs`  | `Programs.jsx`  | Three training programs + Why Train With Us      |
| `/pricing`   | `Pricing.jsx`   | Three membership plans + FAQ accordion           |
| `/contact`   | `Contact.jsx`   | About Us, stats, CTA banner, contact form        |

---

## 🛠️ Tech Stack

| Technology       | Purpose                        |
|------------------|--------------------------------|
| React 18         | UI component library           |
| Vite 5           | Build tool & dev server        |
| React Router v6  | Client-side routing            |
| Vanilla CSS      | Styling (CSS Custom Properties)|
| Font Awesome 6   | Icon library                   |
| Google Fonts     | Inter + Bebas Neue typography  |

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18.x
- npm ≥ 9.x

### Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/powergym.git
cd powergym

# 2. Install dependencies
npm install

# 3. Add your images to the public/icons/ folder
#    (gym.png, powergym.png, man.png, ahmad.png,
#     michael.png, elie.png, client.png, client2.png,
#     body.png, flexibility.png, cardio.png, about.png)

# 4. Start development server
npm run dev

# 5. Open in browser → http://localhost:5173
```

### Production Build

```bash
npm run build      # Outputs to /dist
npm run preview    # Preview the production build locally
```

---

## 📁 Project Structure

```
powergym/
├── public/
│   └── icons/          ← Place all image assets here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx  ← Fixed top nav with mobile hamburger
│   │   └── Footer.jsx  ← Site-wide footer
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Programs.jsx
│   │   ├── Pricing.jsx
│   │   └── Contact.jsx
│   ├── App.jsx         ← Route definitions
│   ├── App.css         ← Global design system (CSS variables)
│   └── main.jsx        ← React DOM entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🖼️ Image Assets

Place these images inside `public/icons/` before running:

| Filename          | Used On          | Description               |
|-------------------|------------------|---------------------------|
| `gym.png`         | Navbar / favicon | Gym logo                  |
| `powergym.png`    | Home Hero        | Hero background image     |
| `man.png`         | Home About       | Athlete image             |
| `ahmad.png`       | Home Trainers    | Trainer photo             |
| `michael.png`     | Home Trainers    | Trainer photo             |
| `elie.png`        | Home Trainers    | Trainer photo             |
| `client.png`      | Testimonials     | Client avatar             |
| `client2.png`     | Testimonials     | Client avatar             |
| `body.png`        | Programs         | Bodybuilding card image   |
| `flexibility.png` | Programs         | Yoga card image           |
| `cardio.png`      | Programs         | Cardio card image         |
| `about.png`       | Contact CTA      | CTA banner background     |

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the /dist folder to app.netlify.com/drop
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

---

## 🎨 Design System

The project uses a single CSS file (`App.css`) built on CSS Custom Properties:

```css
--bg-primary:   #212529   /* Dark background    */
--bg-card:      #1c1f23   /* Card background    */
--accent:       #ffc107   /* Amber yellow       */
--text-muted:   #6c757d   /* Secondary text     */
--radius-pill:  50px      /* Pill-shaped buttons*/
--shadow-accent: 0 15px 35px rgba(255,193,7,0.18)
```

---

## ✅ Phase 2 Checklist

- [x] React + Vite environment
- [x] React Router v6 — 4 pages minimum
- [x] Reusable Navbar component (hamburger menu on mobile)
- [x] Reusable Footer component
- [x] No external CSS framework (no Bootstrap / no Tailwind)
- [x] All Phase 1 images referenced correctly
- [x] Responsive design (mobile / tablet / desktop)
- [x] Professional Git commit history
- [x] JSDoc / inline comments throughout
- [x] README with setup instructions

---

*© 2026 Power Gym. CSCI390 Phase 2 Project.*
