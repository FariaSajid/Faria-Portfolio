# Faria Sajid — Portfolio

React + Next.js (App Router) + TypeScript + Tailwind CSS se bana hua portfolio.
Static Site Generation (SSG) use karta hai — koi backend/database nahi, poori
site build-time pe static HTML/CSS/JS mein compile ho jaati hai. Isliye ye
**Vercel, Netlify, ya GitHub Pages — kahin bhi** deploy ho sakti hai, aur
bohot fast load hoti hai.

## 🖊️ Content edit karna (ye sabse important hissa hai)

Saara text, skills, aur projects **ek hi file** mein hain:

```
data/portfolio.ts
```

Naya project add karna ho, skill update karni ho, ya bio change karni ho —
**bas isi file ko edit karo.** Koi component, CSS, ya JavaScript logic
touch karne ki zaroorat **nahi** hai.

### Naya project add karna
`data/portfolio.ts` mein `projects` array ke andar ek naya block copy-paste
karo:

```ts
{
  title: "Project Name",
  description: "Ek do line ka description.",
  image: "/projects/my-project.png", // image public/projects/ mein daalo
  category: "web", // "web" | "cpp" | "ai" mein se koi ek
  tech: ["React", "TypeScript"],
  liveUrl: "https://...", // agar live demo nahi hai, ye line hata do
  codeUrl: "https://github.com/...",
},
```

### Project image add karna
Image file ko `public/projects/` folder mein daalo, aur upar wale block mein
`image` path usi naam se update kar do.

### Skills update karna
`data/portfolio.ts` mein `skillCategories` array mein jaake `level` (0-100)
ya naya skill-entry add/edit karo.

### WhatsApp number / email / socials update karna
Same file ke top pe `personalInfo` object mein hai — `whatsappNumber`,
`email`, `socials.github`, `socials.linkedin`.

### Socials update karna
Sab jagah (Hero, Footer) jo social icons dikhte hain, wo `data/portfolio.ts`
mein ek hi `socials` array se aate hain — yahan add/remove/reorder karo, sab
jagah automatically update ho jayega.

### Tech stack badges
`techStackBadges` array mein hain — kuch badges (Docker, Kubernetes,
TensorFlow, etc.) generic-looking hain, agar tumne actually practice nahi
kiya inhe, hata dena behtar hai interview mein confusion se bachne ke liye.

### AI project ka demo video
`projects` array mein AI project ke `videoUrl` field mein abhi khaali string
hai — jab tumhare paas demo video ka link ho (YouTube/Loom/Drive), wahan
daal dena. Tab tak, us card pe click karne se GitHub code khulega.

## 🎨 Design system

Colors aur fonts `app/globals.css` mein CSS variables ki tarah defined hain
(agar kabhi color-scheme change karni ho, sirf yahan values badlni hongi —
poore project mein manually dhoondhne ki zaroorat nahi).

## 🚀 Local mein chalana

```bash
npm install
npm run dev
```
Phir browser mein `http://localhost:3000` kholo.

## 📦 Build karna

```bash
npm run build
```
Static files `out/` folder mein generate hongi.

## 🌐 Deploy karna

### Vercel (recommended, sबसे aasan)
1. Is project ko GitHub pe push karo.
2. [vercel.com](https://vercel.com) pe jaake GitHub se sign in karo.
3. "Import Project" → apna repo select karo → Deploy.
4. Har baar jab tum GitHub pe push karogi, automatically redeploy ho jayega.

### Netlify
1. GitHub pe push karo.
2. [netlify.com](https://netlify.com) pe "Add new site" → GitHub repo connect karo.
3. Build command: `npm run build`, Publish directory: `out`.

## ✅ TODO before going live
- [ ] `data/portfolio.ts` mein apna real email daalo
- [ ] Apna profile photo / resume PDF add karo (agar chahiye)
- [ ] Project placeholder images ko apne actual project screenshots se replace karo (`public/projects/`)
- [ ] `app/layout.tsx` mein `siteUrl` ko apne actual deployed domain se update karo (SEO ke liye)
