# Moataz Elsayed Omar — Engineering Portfolio

Personal portfolio web application for **Moataz Elsayed Omar**, a Senior Full-Stack Software Engineer with 8+ years of experience building scalable web platforms, distributed microservices, and accessible enterprise UI systems across fintech, healthcare, mobility, and e-commerce.

## Features

- **Overview & Profile Hero:** Presents role, location (`Alexandria, Egypt · Open to Remote`), professional summary, experience highlights (`Goldman Sachs · Careem · Blink22`), and direct contact links.
- **Projects Carousel & Case Studies:** Responsive multi-card `Swiper` showcase covering 16 enterprise, client, and freelance projects, each linked to a dedicated detail page (`/project/:id`) with organization, role, timeline, technology stack, and project overview.
- **Project Visuals & Placeholders:** Renders project preview images from `public/images/projects/` and automatically falls back to a styled placeholder card (`ProjectImage`) when an image is not yet assigned.
- **Experience, Skills & Education:** Expandable accordion sections detailing work history (`Blink22`, `Goldman Sachs`, `Raptors LLC`), full technical stack, and B.Sc. in Computer Engineering (`Alexandria University`).
- **Contact:** Direct links for email, phone, LinkedIn, and location.

## Tech Stack

- **Framework:** React 19 + Vite 7
- **Routing:** `react-router-dom` v7
- **Carousel:** `swiper` v12
- **Linting:** ESLint 9

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Custom "MO" tab icon
│   └── images/projects/         # Project preview images
└── src/
    ├── components/
    │   ├── Accordion.jsx        # Reusable expandable section item
    │   ├── Contact.jsx          # Contact details and footer
    │   ├── Hero.jsx             # Overview section & metadata strip
    │   ├── Navbar.jsx           # Top navigation bar
    │   ├── ProjectImage.jsx     # Image renderer with placeholder fallback
    │   ├── ProjectsSlider.jsx   # Responsive projects carousel
    │   └── QA.jsx               # Experience, skills & education accordions
    ├── data/
    │   └── projects.js          # Personal info, social links & projects data
    └── pages/
        ├── Home.jsx             # Main landing page
        └── ProjectDetail.jsx    # Individual project detail page (/project/:id)
```

## Customizing Content & Project Photos

All portfolio data lives in `src/data/projects.js`:

- **Personal & Contact Info:** Edit `personalInfo` and `socialLinks` (adding `github` or `twitter` URLs will automatically display those links across the Hero and Contact sections).
- **Project Images:** Add `.jpg` / `.png` files under `public/images/projects/` and set the `image` path (e.g. `"/images/projects/your-image.jpg"`) for any project entry currently using a placeholder (`image: ""`).

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the codebase
