# Avinash Kumar — Portfolio

A modern, responsive, single-page **developer portfolio** built with **Next.js 14 (React)** and **Tailwind CSS**.
It introduces who I am, what I know, what I have built and where I have worked, and it lets visitors contact me
or book a call in one click.

It is a **frontend-only** project: there is no backend, no database and no environment variable that has to be set.
Messages from the contact form go straight to my email inbox (via Web3Forms) and meetings are booked through Calendly.

---

## Table of contents

1. [Features](#1-features)
2. [Tech stack](#2-tech-stack)
3. [Project structure](#3-project-structure)
4. [Getting started](#4-getting-started)
5. [What is currently on the site](#5-what-is-currently-on-the-site)
6. [Customization guide](#6-customization-guide)
7. [Contact form (Web3Forms)](#7-contact-form-web3forms)
8. [Schedule a meeting (Calendly)](#8-schedule-a-meeting-calendly)
9. [External services used](#9-external-services-used)
10. [Routes](#10-routes)
11. [Deployment](#11-deployment)
12. [Available scripts](#12-available-scripts)
13. [Troubleshooting](#13-troubleshooting)
14. [Notes: privacy, accessibility and performance](#14-notes-privacy-accessibility-and-performance)
15. [Author](#15-author)

---

## 1. Features

### 1.1 Sections of the home page (in order)

| # | Section | Anchor | What it shows |
|---|---|---|---|
| 1 | **Navbar** | — | Fixed pill-shaped navigation bar with links to every section, the initial logo and the theme switcher. |
| 2 | **Hero** | `#home` | Name, animated (typing) role, tagline, email (click to send a mail, small button to copy it), **Resume / CV / Let's Discuss (WhatsApp)** buttons, technology pills, profile photo with GitHub / LinkedIn / Email icons, and three stat cards. |
| 3 | **About** | `#about` | Photo card and a short professional summary with the animated role. |
| 4 | **Vision** | — | Six cards describing how I work (full-stack development, AI-enhanced workflows, clean and typed code, UI/UX with Tailwind, professional standards, target-driven solutions). |
| 5 | **Skills** | `#skills` | Eight skill-category cards with technology icons, plus a scrolling marquee of technology logos. |
| 6 | **Education** | `#education` | Education timeline (B.Tech, 12th, 10th). |
| 7 | **Training** | `#training` | Professional training program. |
| 8 | **Experience** | `#experience` | Job / internship timeline with role, company, description and key contributions. |
| 9 | **Projects** | `#projects` | Project cards with **category filter tabs** (Full Stack / Frontend / Python/ML), screenshot, tags, tech chips, and **Code** and **Live** buttons. |
| 10 | **Certificates** | `#certificates` | Certificate cards with a preview image. Clicking a card opens the original PDF. |
| 11 | **Achievements** | `#achievements` | Recognitions (TCS NQT, AWS badges) with a link to proof. |
| 12 | **GitHub Activity** | `#github` | Real GitHub contribution heatmap and total contributions for the last year, with a link to the GitHub profile. |
| 13 | **Schedule a Meeting** | — | Call-to-action band: *Schedule a Meeting* (Calendly) and *WhatsApp Instead*. |
| 14 | **Contact** | `#contact` | Contact details (location, email, phone, WhatsApp) and a working contact form. |
| 15 | **Footer** | — | About text, quick links, social links, contact details and an "Open to opportunities" badge. |

Navbar order: **Home → About → Skills → Education → Training → Projects → Experience → Certificates → Achievements → Contact**.

### 1.2 Interactive and UX features

- **Auto-rotating colour themes** — three accent themes (**Indigo, Teal, Rose**) that change automatically every 7 seconds.
  The arrows and dots next to the navbar switch the theme manually (this stops the automatic rotation). The Hero badge text
  also changes with the theme ("AVAILABLE FOR HIRE" / "OPEN TO COLLABORATE"). The chosen theme is not stored, so it resets on reload.
- **Typing role animation** on Home and About, cycling through *Software Developer, Full Stack Developer, Frontend Developer, Backend Developer*.
- **Live GitHub numbers** — the "Complete Projects Built" stat is fetched from the public GitHub API (public repository count)
  and falls back to the value in `data.js` if the request fails. The contribution heatmap is also loaded live.
- **Click-to-contact everywhere** — email opens the mail app (`mailto:`), the phone number opens the dialer (`tel:`),
  and the WhatsApp icon / number opens a WhatsApp chat (`wa.me`).
- **Resume and CV viewer pages** (`/resume`, `/cv`) with an embedded Google Drive preview and Download / Open buttons.
- **Project filter tabs** that filter the cards instantly, without a page reload.
- **Graceful fallbacks** — if an image is missing the site never breaks: a missing profile photo shows an initials avatar,
  a missing project image shows a gradient card with initials, and a missing certificate image shows an award icon.
- **Responsive design** — desktop navigation from 1280 px wide, a hamburger menu below that; all grids collapse to one column on phones.
- **Reduced-motion friendly** — floating and marquee animations are switched off for visitors who prefer reduced motion.
- **Static pages** — every route is pre-rendered at build time, which makes the site fast and cheap to host.

---

## 2. Tech stack

| Layer | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org) **14.2** (App Router) |
| UI library | [React](https://react.dev) **18.3** |
| Styling | [Tailwind CSS](https://tailwindcss.com) **3.4**, PostCSS, Autoprefixer, custom CSS variables for the themes |
| Icons | [react-icons](https://react-icons.github.io/react-icons/) (brand / technology logos) and [lucide-react](https://lucide.dev) (UI icons) |
| Fonts | [Sora](https://fonts.google.com/specimen/Sora) (headings) and [Inter](https://fonts.google.com/specimen/Inter) (body) through `next/font/google` |
| Contact form | [Web3Forms](https://web3forms.com) (emails the message; no server needed) |
| Booking | [Calendly](https://calendly.com) (30-minute Google Meet call) |
| Hosting | [Vercel](https://vercel.com) (any static/Next.js host works) |

Only five runtime dependencies are used: `next`, `react`, `react-dom`, `react-icons` and `lucide-react`.

---

## 3. Project structure

```
portfolio/
├── README.md
└── frontend/
    ├── app/
    │   ├── layout.jsx              # Root layout: fonts, page title / description, ThemeProvider
    │   ├── page.jsx                # Home page: renders every section in order
    │   ├── globals.css             # Global styles, glass-card, animations, CSS variables
    │   ├── cv/page.jsx             # /cv     -> CV viewer page
    │   └── resume/page.jsx         # /resume -> Resume viewer page
    ├── components/
    │   ├── Navbar.jsx              # Pill navbar, mobile menu, theme switcher
    │   ├── Hero.jsx                # Home section
    │   ├── About.jsx               # About section
    │   ├── Vision.jsx              # Vision cards
    │   ├── Skills.jsx              # Skill cards + technology marquee
    │   ├── Education.jsx           # Education timeline
    │   ├── Training.jsx            # Training section
    │   ├── Experience.jsx          # Experience timeline
    │   ├── Projects.jsx            # Project cards + category filter
    │   ├── Certificates.jsx        # Certificate cards (open the PDF)
    │   ├── Achievements.jsx        # Achievements with proof links
    │   ├── GithubActivity.jsx      # GitHub contribution heatmap
    │   ├── ScheduleMeeting.jsx     # "Schedule a Meeting / WhatsApp" band
    │   ├── Contact.jsx             # Contact info + contact form
    │   ├── Footer.jsx              # Footer
    │   ├── RotatingRole.jsx        # Typing animation for the role
    │   ├── DocumentPage.jsx        # Shared layout of /resume and /cv
    │   └── Icon.jsx                # Central icon map (name -> icon component)
    ├── lib/
    │   ├── data.js                 # ★ ALL site content lives here
    │   ├── contact-api.js          # Sends the contact form to Web3Forms
    │   └── theme-context.jsx       # Theme definitions + auto-rotation logic
    ├── public/
    │   └── images/
    │       ├── profile-home.jpg    # Hero photo
    │       ├── profile-about.jpg   # About photo
    │       ├── projects/           # One screenshot per project
    │       └── certificates/       # Certificate preview (.jpg) + original (.pdf)
    ├── .env.local.example          # Optional environment variable (see section 7)
    ├── jsconfig.json               # "@/..." import alias
    ├── next.config.js
    ├── postcss.config.js
    ├── tailwind.config.js          # Colours, fonts, shadows
    └── package.json
```

The import alias `@/` points to the `frontend/` folder, so `@/lib/data` means `frontend/lib/data.js`.

---

## 4. Getting started

**Requirements:** [Node.js](https://nodejs.org) **18.17 or newer** and npm. An internet connection is needed for the first build
(the Sora and Inter fonts are downloaded by `next/font`).

```bash
# 1. Go to the app folder
cd frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:3000**. Changes to any file are reflected instantly.

Production build:

```bash
npm run build     # creates an optimized build in .next/
npm start         # serves the production build on http://localhost:3000
```

---

## 5. What is currently on the site

### Projects (13)

Categories: Full Stack (5), Python/ML (4), Frontend (4).

| Project | Category | Tag | Tech | Code | Live |
|---|---|---|---|:---:|:---:|
| AttendAI | Full Stack | AI / ML | React.js, Node.js, Express.js, MongoDB Atlas, JWT, WebAuthn, AI/ML | ✅ | ✅ |
| COSMOS | Full Stack | FULL STACK | Next.js, TypeScript, Tailwind CSS, Groq LLaMA 3.3, Gemini API | ✅ | ✅ |
| Diabetes Prediction App | Python/ML | MACHINE LEARNING | Python, scikit-learn, Streamlit, NumPy, Pickle | ✅ | — |
| GitHub User Search Application | Full Stack | FULL STACK | Node.js, Express.js, React.js, JavaScript, Axios, HTML, CSS | ✅ | ✅ |
| Todo-List | Full Stack | FULL STACK | Node.js, React.js, JavaScript, HTML, CSS | ✅ | — |
| PetStore-Ecommerce Website | Full Stack | FULL STACK | Python, Django, HTML, CSS, JavaScript, MySQL | ✅ | — |
| Quiz-App | Frontend | FRONTEND | JavaScript, HTML, CSS | ✅ | ✅ |
| Image-Enhancer | Frontend | FRONTEND | Next.js, React.js, Tailwind CSS, JavaScript, HTML, CSS | ✅ | ✅ |
| Disney Plus-clone | Frontend | FRONTEND | JavaScript, HTML, CSS | ✅ | — |
| Comments-Section | Frontend | FRONTEND | React.js, JavaScript, HTML, CSS | ✅ | — |
| Pdf-Chatbot | Python/ML | AI / ML | Python, Streamlit, OpenAI | ✅ | — |
| Movie Recommendation System | Python/ML | MACHINE LEARNING | Python, Streamlit, Jupyter Notebook, TMDB API | ✅ | — |
| Calculator | Python/ML | PYTHON | Python, Tkinter | ✅ | — |

### Skills

| Category | Skills |
|---|---|
| Frontend | HTML5, HTML, CSS3, CSS, JavaScript, TypeScript, React, NextJS, TailwindCSS, Bootstrap, jQuery |
| Backend | NodeJS, Express, REST APIs, Python, Go |
| Frameworks & APIs | Django, Streamlit, TMDB API, OpenAI, Groq AI, Google API |
| Cloud & DevOps | AWS, Docker, Firebase, CI/CD, Git, Vercel, Railway, Render, Kubernetes |
| Databases | MySQL, MongoDB, SQL Server |
| Testing | Postman, API Testing |
| AI & ML | AI, ML, NLP |
| Tools | VS Code, Visual Studio, GitHub, IDLE, phpMyAdmin, MS Office, Notion |

### Experience

| Role | Company | Period | Focus |
|---|---|---|---|
| Full Stack Developer Intern | ModelSuite.ai | Aug 2025 | AI-Powered SaaS Platform |
| Full Stack Developer Intern | Brancosoft — Mobile App Development Company | May 2025 - June 2025 | Backend & API Development for HiHello |

### Education

| Qualification | Period | Institution |
|---|---|---|
| Bachelor of Technology (B.Tech) | Aug 2019 - May 2023 | RGPV, IES College of Technology |
| Higher Secondary (12th) | 2019 | P.C.P. College, Soharai, Biharsharif |
| Secondary School (10th) | 2016 | Kisan High School, Dharahara |

### Training

**Full Stack Web Development — Professional Training Program** — IT Vedant Education Pvt. Ltd., Bengaluru, India (2023 - 2024).

### Certificates

| Certificate | Issuer | Year |
|---|---|---|
| Software Engineering Job Simulation | JPMorgan Chase · Forage | 2025 |
| Advanced Software Engineering Job Simulation | Walmart USA · Forage | 2025 |
| Software Engineering Job Simulation | Wells Fargo · Forage | 2025 |
| Software Engineering Job Simulation | Electronic Arts · Forage | 2025 |
| Software Developer — IT Services | IT Vedant · Skill India / NSDC | 2024 |

Each card shows a preview image and opens the original PDF stored in `public/images/certificates/`.

### Achievements

| Achievement | Organisation | Proof |
|---|---|---|
| TCS NQT — IT Career Readiness Test | Tata Consultancy Services | Proof link (Google Drive) |
| AWS Cloud Computing Badges | Amazon Web Services | Proof link (Google Drive) |

### Vision cards

- Full Stack Development
- AI-Enhanced Workflows
- Clean & Typed Code
- Modern UI/UX with Tailwind
- Professional Standards
- Target-Driven Solutions

### Hero technology pills

Javascript, TypeScript, React, Next.js, Node.js, Python, Django

---

## 6. Customization guide

**Almost everything is edited in one file: [`frontend/lib/data.js`](frontend/lib/data.js).** No component needs to be touched
to change text, links, skills, projects or certificates.

| Export in `data.js` | Controls |
|---|---|
| `profile` | Name, roles (typing animation), tagline, email, phone, WhatsApp number, GitHub username, **`meetingLink`**, Resume / CV Google Drive links, location, experience length, About texts, photo paths. |
| `navLinks` | Navbar and footer quick links (`label` + `href` such as `#skills`). |
| `heroTechPills` | The technology pills under the Hero buttons. |
| `socialLinks` | GitHub, LinkedIn and email icons (Hero photo and footer). |
| `stats` | The three Hero stat cards. A stat with `live: "githubRepos"` is replaced by the live GitHub repository count. |
| `visionItems` | The Vision cards (icon, colour, title, description). |
| `frontendSkills`, `backendSkills`, `frameworkSkills`, `cloudSkills`, `databaseSkills`, `testingSkills`, `aiSkills`, `toolSkills` | The skill cards. |
| `marqueeIcons` | The scrolling technology logos. |
| `education`, `training`, `experience` | The three timelines. |
| `projectCategories`, `projects` | Project filter tabs and project cards. |
| `certificates` | Certificate cards. |
| `achievements` | Achievement cards. |
| `contactInfo` | Location, email and phone shown in the Contact section and footer. |

### Change basic information

Edit the `profile` object. Examples:

```js
email: "you@example.com",
whatsapp: "919876543210",                 // digits only: country code + number, no "+" or spaces
meetingLink: "https://calendly.com/you/30min",
resumeUrl: "https://drive.google.com/file/d/FILE_ID/view?usp=sharing",
cvUrl: "https://drive.google.com/file/d/FILE_ID/view?usp=sharing",
```

Keep `experienceLength`, `aboutShort`, `aboutLong`, `tagline` and the `stats` in sync when you update the years of experience.
The `socialLinks` array contains a `mailto:` link that has to be updated separately if the email changes.

### Add a project

1. Put a screenshot in `frontend/public/images/projects/` (a landscape image around 2:1, for example 960 × 470 px, fills the card best).
2. Add an object to the `projects` array:

```js
{
  title: "My New App",
  subtitle: "Optional one-line subtitle",
  tag: "Full Stack",                       // small badge on the image
  category: "Full Stack",                  // must match one of projectCategories
  gradient: "from-indigo-500 to-purple-600", // shown if the image is missing
  description: "What the project does and what problem it solves.",
  tech: ["React.js", "Node.js", "MongoDB"],
  image: "/images/projects/my-new-app.jpg",
  github: "https://github.com/your-username/my-new-app",
  live: "https://my-new-app.vercel.app",   // leave "" to hide the Live button
}
```

To add a new filter tab, add its name to `projectCategories` and use the same name in the project's `category`.

### Add a certificate

1. Put the certificate PDF in `frontend/public/images/certificates/` and a JPG preview next to it.
2. Add an object to `certificates`:

```js
{
  title: "Certificate name",
  issuer: "Issuer · Platform",
  date: "2026",
  image: "/images/certificates/my-cert.jpg",   // preview shown on the card
  url: "/images/certificates/my-cert.pdf",     // opened when the card is clicked (can also be an external link)
}
```

You can create the JPG preview from a PDF with `pdftoppm -jpeg -r 130 -singlefile my-cert.pdf my-cert`.

### Add a skill

Add the name to one of the skill arrays, for example `aiSkills = ["AI", "ML", "NLP", "Computer Vision"]`.

How the icon is chosen: the skill name is lower-cased and stripped of every character except letters and digits
(`"Next.js"` → `nextjs`), and that key is looked up in the `map` object in [`components/Icon.jsx`](frontend/components/Icon.jsx).
If no icon is registered for the key, a generic `</>` icon is shown. To give a new skill its own icon, import an icon
in `Icon.jsx` and add one line to `map`, for example `nlp: Languages`.

To add a **whole new skill category**, export a new array in `data.js`, import it in `components/Skills.jsx`
and add one line: `<SkillGrid title="My Category" accentClass="text-sky-400" items={mySkills} />`.

### Change photos

Replace these files (keep the names, or change the paths in `profile`):

- `frontend/public/images/profile-home.jpg` — Hero photo (shown in a 4:5 portrait frame)
- `frontend/public/images/profile-about.jpg` — About photo

### Change colours, fonts and themes

- **Themes** (accent colours and Hero badge text): `THEMES` array in [`lib/theme-context.jsx`](frontend/lib/theme-context.jsx). The rotation speed is the `7000` (milliseconds) value in the same file.
- **Base colours** (background, panels, text): `theme.extend.colors.base` in [`tailwind.config.js`](frontend/tailwind.config.js).
- **Fonts**: [`app/layout.jsx`](frontend/app/layout.jsx) (`Sora` for headings, `Inter` for body text).
- **Page title and description** (browser tab, search engines): `metadata` in [`app/layout.jsx`](frontend/app/layout.jsx).

### Add or remove a navbar link

Edit `navLinks`. The `href` must match the `id` of a section (for example `#skills` matches `<section id="skills">`).
The desktop navbar is sized for the current ten links. If you add more, shorten some labels or reduce the link padding in `Navbar.jsx`, otherwise the bar may not fit on one line.

---

## 7. Contact form (Web3Forms)

The form in the Contact section (name, email, subject, message) is sent to **[Web3Forms](https://web3forms.com)**, which emails every
message to the address the access key was created with. The visitor's name and email are included in that email so you can reply. No server or database is needed.

- Code: [`frontend/lib/contact-api.js`](frontend/lib/contact-api.js)
- The **access key is already set** in that file. Web3Forms access keys are designed to be public (like Firebase keys), so keeping it in the code is safe.
- To use a different key without editing code, set `NEXT_PUBLIC_WEB3FORMS_KEY` (in `frontend/.env.local`, or in Vercel → Settings → Environment Variables and redeploy). A value set there overrides the key in the code.
- Client-side validation checks that name, email and message are filled in. The form shows *Sending…*, a green success message, or a red error message
  (for example "Could not reach the server…" when the visitor is offline).
- Web3Forms keeps submissions for a limited time on the free plan, but every message is also delivered to the email inbox,
  so keep those emails if you need a permanent record.

**How to create your own key:** open web3forms.com → *Create Access Key* → enter your email → copy the key that arrives in your inbox.

---

## 8. Schedule a meeting (Calendly)

The **Schedule a Meeting** button opens `profile.meetingLink` (currently a 30-minute, one-on-one Google Meet event on Calendly)
in a new tab. If `meetingLink` is empty, the button simply scrolls to the contact form.

Checklist for a working booking flow:

1. In Calendly, create a 30-minute event type (the card on the site says *30 Min · FREE CALL · ONLINE*) and copy its **event link** (not the landing-page link).
2. Set your availability and **time zone** correctly (Calendly → Availability).
3. Connect Google Calendar so that a Google Meet link is created for every booking.
4. Paste the link into `meetingLink` in `data.js`.

---

## 9. External services used

The site talks to these public services from the visitor's browser. If one of them is down, only that small feature is affected.

| Service | Used for | If it fails |
|---|---|---|
| GitHub REST API (`api.github.com/users/<username>`) | Live public-repository count in the Hero stat | The fallback value from `data.js` is shown |
| GitHub contributions API (`github-contributions-api.jogruber.de`) | Contribution heatmap | The section shows an error state with a link to GitHub |
| Web3Forms (`api.web3forms.com`) | Sending contact-form messages | The form shows an error message |
| Calendly | Booking a meeting | The button opens a Calendly page (nothing is loaded until it is clicked) |
| WhatsApp (`wa.me`) | Opening a chat | — |
| Google Drive | Resume / CV preview and download | The buttons still open the Drive link |
| Google Fonts (`next/font`) | Sora and Inter fonts, **downloaded at build time** and served from your own domain | The build fails when there is no internet connection |

The project itself adds no analytics or tracking scripts. (The `/resume` and `/cv` pages embed a Google Drive preview, which is Google's own content.)

---

## 10. Routes

| Route | Page |
|---|---|
| `/` | The full portfolio (all sections above) |
| `/resume` | Resume viewer (no-photo version) with preview and download buttons |
| `/cv` | CV viewer (version with photo) with preview and download buttons |

The Resume and CV files themselves are stored on Google Drive; the links are `profile.resumeUrl` and `profile.cvUrl` in `data.js`.
Make sure the Drive files are shared as **"Anyone with the link can view"**, otherwise visitors cannot open them.

---

## 11. Deployment

### Vercel (recommended)

1. Push the project to a GitHub repository.
2. In Vercel choose **New Project** and import the repository.
3. If the repository contains the `frontend` folder, set **Root Directory** to `frontend`.
4. Click **Deploy**. No environment variables are required.

Every later `git push` to the main branch redeploys the site automatically. Environment variables (only needed if you want another
Web3Forms key) are added under *Settings → Environment Variables*, followed by a **Redeploy**, because `NEXT_PUBLIC_*` values are
baked in at build time.

### Any other host

`npm run build` followed by `npm start` runs the site on any host that can run Node.js.

---

## 12. Available scripts

Run these inside the `frontend` folder.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload on port 3000 |
| `npm run build` | Creates the optimized production build |
| `npm start` | Serves the production build |
| `npm run lint` | Runs the Next.js linter |

---

## 13. Troubleshooting

| Problem | Solution |
|---|---|
| I changed the code but the live site looks the same | Push the change to GitHub and let Vercel redeploy (or press **Redeploy**). Then hard-refresh the browser (Ctrl + Shift + R). Locally, delete the `.next` folder and restart `npm run dev`. |
| Contact form says "Something went wrong" / no email arrives | Check the spam folder first. Make sure the Web3Forms key is valid and belongs to the email you are checking. Open the browser console (F12) to see the exact error. |
| "Schedule a Meeting" only scrolls down | `profile.meetingLink` is empty in `data.js`. |
| A photo or project image does not appear | The file name or path is wrong or the file is missing. Paths start with `/images/...` and are relative to `frontend/public`. The site shows a fallback until the file is fixed. |
| A skill shows a generic `</>` icon | No icon is registered for it. Add one to `map` in `components/Icon.jsx` (see *Add a skill*). |
| `npm run build` fails with a Google Fonts error | The build needs internet access to download Sora and Inter. Run it on a connected machine. |
| VS Code warns that `baseUrl` is deprecated | The project's `jsconfig.json` already uses only `paths` (no `baseUrl`), which works with current and future TypeScript versions. |
| Resume / CV page shows "You need access" | Change the Google Drive sharing setting to "Anyone with the link". |
| The GitHub heatmap is empty | The third-party contributions API may be temporarily unavailable, or the GitHub username in `profile.githubUsername` is wrong. |

---

## 14. Notes: privacy, accessibility and performance

- **Everything in `public/` is public.** The certificate PDFs in `public/images/certificates/` can be opened by anyone who knows or finds the URL.
  Remove personal details you do not want online (for example ID numbers or family names on a certificate) before publishing.
- **Access key.** The Web3Forms key is public by design, but it can only be used to send messages to your own inbox. You can regenerate it at any time.
- **Accessibility.** Icon-only buttons and links in the navbar, Hero and footer carry `aria-label`s, interactive elements are real `<a>` / `<button>` elements, and animations are switched off for visitors who prefer reduced motion.
- **Performance.** Pages are pre-rendered, only five runtime dependencies are used, and no backend calls are made when the page loads except the two small GitHub requests.

---

## 15. Author

**Avinash Kumar** — Full Stack Developer (React, Node.js, MongoDB, Python).

- GitHub: https://github.com/avinash746
- LinkedIn: https://www.linkedin.com/in/avinash-kumar-085321222/
- Booking: https://calendly.com/anish95380/30min
