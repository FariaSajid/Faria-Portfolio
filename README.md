# Faria Sajid — Portfolio 🎨

A personal portfolio website built with **React + Next.js (App Router) + TypeScript + Tailwind CSS**. It uses **Static Site Generation (SSG)** no backend or database. The entire site compiles into static HTML/CSS/JS at build time, so it can be deployed **anywhere (Vercel, Netlify, or GitHub Pages)** and loads very fast.

---

## 📋 About the Project

This is my personal portfolio website, showcasing all my projects, skills, and professional details in one place. It's designed to be a central hub where visitors recruiters, collaborators, or anyone curious can explore my work, learn about my background, and get in touch.

The site is built with a modern React stack and optimized for performance and SEO through static generation. All content is managed from a single configuration file, making it easy to update without touching any component code.

---

## ✨ Features

- **⚡ Static Site Generation (SSG)** — Fully static, no backend needed, blazing-fast loads.
- **🎯 Project Showcase** — All projects displayed with images, descriptions, tech stacks, and links (live demo + code).
- **🏷️ Category Filtering** — Projects organized by category (`web`, `cpp`, `ai`).
- **💼 Skills Section** — Skill categories with proficiency levels.
- **📱 Fully Responsive** — Mobile-friendly interface with a dedicated mobile menu.
- **🎨 Centralized Design System** — Colors and fonts managed via CSS variables in `app/globals.css`.
- **🔗 Social Links** — Consistent social icons across Hero and Footer, driven by a single data source.
- **📹 AI Project Demo Video Support** — Video URL field ready for AI project demos.

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **React** | Component-based UI |
| **Next.js (App Router)** | Framework, routing, and Static Site Generation |
| **TypeScript** | Type-safe code |
| **Tailwind CSS** | Styling and responsive design |
| **Vercel / Netlify** | Deployment (zero-config static export) |

---

## 📂 Project Structure

```
Faria-Portfolio/
│
├── app/                # Next.js App Router pages, layouts, and global styles
├── components/         # Reusable React UI components
├── data/
│   └── portfolio.ts    # ⭐ Single source of truth for all content
├── public/
│   └── projects/       # Project images
├── next.config.ts      # Next.js configuration (static export)
├── tsconfig.json       # TypeScript configuration
├── postcss.config.mjs  # PostCSS / Tailwind configuration
├── eslint.config.mjs   # ESLint configuration
├── package.json        # Dependencies and scripts
└── README.md           # Project documentation
```

---

## 🖊️ Editing Content (The Most Important Part)

All text, skills, and projects live in **one single file**:

```
data/portfolio.ts
```

Whether you want to add a new project, update a skill, or change your bio **just edit this file**. No need to touch components, CSS, or JavaScript logic.

### ➕ Adding a New Project

Inside the `projects` array in `data/portfolio.ts`, copy-paste a new block:

```ts
{
  title: "Project Name",
  description: "A one or two line description.",
  image: "/projects/my-project.png", // put image in public/projects/
  category: "web", // "web" | "cpp" | "ai"
  tech: ["React", "TypeScript"],
  liveUrl: "https://...", // remove this line if no live demo
  codeUrl: "https://github.com/...",
}
```

### 🖼️ Adding a Project Image

Place the image file in the `public/projects/` folder, then update the `image` path in the block above to match the filename.

### 🛠️ Updating Skills

In `data/portfolio.ts`, go to the `skillCategories` array and edit the `level` (0–100) or add/edit a new skill entry.

### 📞 Updating WhatsApp Number / Email / Socials

These are in the `personalInfo` object at the top of the same file — `whatsappNumber`, `email`, `socials.github`, `socials.linkedin`.

### 🔗 Updating Socials

All social icons (Hero, Footer) come from a single `socials` array in `data/portfolio.ts` add, remove, or reorder there, and everything updates automatically.

### 🏷️ Tech Stack Badges

These are in the `techStackBadges` array. Some badges (Docker, Kubernetes, TensorFlow, etc.) are generic-looking if you haven't actually practiced with them, it's better to remove them to avoid confusion in interviews.

### 📹 AI Project Demo Video

In the `projects` array, the AI project's `videoUrl` field is currently an empty string. When you have a demo video link (YouTube/Loom/Drive), add it there. Until then, clicking that card opens the GitHub code.

---

## 🎨 Design System

Colors and fonts are defined as CSS variables in `app/globals.css`. If you ever want to change the color scheme, you only need to update values there no need to hunt through the whole project manually.

---

## 🚀 Running Locally

### Prerequisites

- **Node.js** (v18 or later recommended) and **npm**

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/FariaSajid/Faria-Portfolio.git
   cd Faria-Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Building

To generate a static production build:

```bash
npm run build
```

Static files are generated in the `out/` folder ready to be hosted anywhere.

---

## 🌐 Deploying

### Vercel (Recommended — Easiest)

1. Push this project to GitHub.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. **"Import Project"** → select your repo → **Deploy**.
4. Every time you push to GitHub, it automatically redeploys.

### Netlify

1. Push to GitHub.
2. On [netlify.com](https://netlify.com), click **"Add new site"** → connect your GitHub repo.
3. Build command: `npm run build`, Publish directory: `out`.

### GitHub Pages

Since the project uses static export, you can also deploy the `out/` folder to GitHub Pages.

---

## ✅ TODO Before Going Live

- [ ] Add your real email in `data/portfolio.ts`
- [ ] Add your profile photo / resume PDF (if desired)
- [ ] Replace placeholder project images with actual project screenshots (`public/projects/`)
- [ ] Update `siteUrl` in `app/layout.tsx` to your actual deployed domain (for SEO)

---

## 🔮 Possible Future Improvements

- Add a dark/light theme toggle.
- Add a blog or "articles" section.
- Integrate a contact form with a service like Formspree.
- Add scroll-reveal animations for project cards.
- Add a downloadable resume (PDF) link.

---

## 👩‍💻 Author

**Faria Sajid**
- GitHub: [@FariaSajid](https://github.com/FariaSajid)

---

## ⭐ Show Your Support

If you liked this portfolio or found it useful as a template, please consider giving it a ⭐ on GitHub!

---

*Thanks for stopping by let's build something great together.* 💻✨
```

This README is based on the repository's existing content (which was written in a mix of Hindi/Urdu and English), translated and restructured into a polished, bilingual-friendly English format with emojis, tables, and clear sections. The project structure reflects the actual folders shown in the repo listing (`app/`, `components/`, `data/`, `public/`). I also noted the latest commit mentions "added Shan Bakery Website" you may want to add that to your projects list if it isn't already there.
