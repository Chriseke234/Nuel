# NuelVisuals Portfolio Website

Welcome to the Next.js portfolio website for **NuelVisuals** — a premium single-page web app showcasing high-end video editing and graphic design work. 

The website blends a high-tech dark background grid with neon green accents, glowing organic orbs, and bold display poster headlines.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## 📂 Project Structure

- `src/app/`
  - `layout.tsx`: SEO metadata, Google Fonts loading (`Syne` & `Space Grotesk`), and global styling setups.
  - `page.tsx`: Single-page app structure stitching sections together.
  - `globals.css`: Tailwind configuration, animations keyframes, glassmorphism, and tech line/dot-grid overlay.
  - `api/contact/route.ts`: API route for receiving contact form submissions with client/server validation.
- `src/components/`
  - `Navbar.tsx`: Sticky transparent-to-solid navigation header with smooth-scrolling active status.
  - `Hero.tsx`: Dynamic poster layout with glowing floating background elements and text stroke styling.
  - `About.tsx`: Grid with portrait mockup (glowing frame), tools, and experience background details.
  - `Portfolio.tsx`: Rearranging workspace cards filterable by tabs (video players load dynamically on-demand).
  - `Testimonials.tsx`: Quote feedback cards with rating stars.
  - `Contact.tsx`: Client-validated message form & neon social link panel.
  - `Footer.tsx`: Brand wordmark, copyright, and smooth back-to-top button.
- `src/components/ui/`
  - `GlowCard.tsx`: Reusable cards with custom neon border glowing effects.
  - `CustomIcon.tsx`: Custom mapped vector inline SVGs (no external icon dependencies).

---

## ⚙️ Customization Guide

### 1. Adding/Editing Portfolio Projects
Open `src/components/Portfolio.tsx` and update the `projects` array at the top.
- **Graphic Design items** require an Unsplash image URL.
- **Video Editing items** require an Unsplash cover thumbnail URL AND a YouTube embed URL (e.g. `https://www.youtube.com/embed/VIDEO_ID`). 
- Videos are optimized to **only load the iframe upon user click**, preventing heavy page loads.

### 2. Updating Testimonials
Open `src/components/Testimonials.tsx` and modify the `testimonials` array to customize feedback quotes, client names, roles, and star ratings.

### 3. Updating Biography & Software Tools
- Edit the text values inside `src/components/About.tsx` to rewrite the bio paragraphs, background, and experience.
- The `tools` array matches mapped keys inside `src/components/ui/CustomIcon.tsx`. To add new software icons, add their SVGs inside the switch statement in `CustomIcon.tsx` and include them in the tools array.

### 4. Integrating Email Form / Contact
The contact form submits via POST request to `/api/contact/route.ts`. 
- Currently, this route logs submissions to the console after a 1.5s delay.
- You can easily connect this to **Resend**, **EmailJS**, **Formspree**, or **Supabase Database** directly in the route handler.

### 5. Swapping Images (Unsplash Configuration)
Next.js `<Image>` component is configured to allow domains matching `images.unsplash.com`. If you use different image hosting providers (e.g. Cloudinary, Imgur, or direct assets), add the hostnames under `images.remotePatterns` inside `next.config.ts`.
