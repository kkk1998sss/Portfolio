# Repository Audit

This is a read-only migration inventory for the current Create React App portfolio. It does not infer new copy or redesign decisions.

## Current stack

- **Framework:** Create React App (`react-scripts` 5.0.1)
- **Build tool:** webpack through `react-scripts`; development and production scripts use CRA
- **React version:** React and React DOM 18.2.0
- **Styling approach:** global CSS plus co-located component CSS files; no Tailwind or CSS-in-JS
- **Routing:** none. Navigation uses hash links and fixed section IDs in a single-page `App`
- **Entry points:** `public/index.html` provides `#root`; `src/index.js` calls `ReactDOM.render(<App />, ...)`; `src/App.jsx` composes the sections
- **Package manager:** npm, with `package-lock.json` lockfile version 3

### package.json scripts

- `npm start` - `react-scripts start`
- `npm run dev` - `react-scripts start`
- `npm run build` - `react-scripts build`
- `npm test` - `react-scripts test`
- `npm run eject` - `react-scripts eject`

### Direct dependencies

`@testing-library/jest-dom`, `@testing-library/react`, `@testing-library/user-event`, `bootstrap`, `emailjs-com`, `framer-motion`, `react`, `react-bootstrap`, `react-dom`, `react-icons`, `react-intersection-observer`, `react-scripts`, `swiper`, `web-vitals`.

## File inventory

| path | role | keep / rewrite / drop |
|---|---|---|
| `package.json` | CRA scripts and dependencies | rewrite |
| `package-lock.json` | npm dependency lock | rewrite |
| `README.md` | default CRA documentation | rewrite |
| `.gitignore` | repository ignore rules | keep, verify CRA/Next.js entries |
| `public/index.html` | CRA HTML shell and page title | drop; replace with Next.js app layout |
| `src/index.js` | React DOM entry point | drop; replace with Next.js entry layout/page |
| `src/index.css` | global variables, reset, typography, shared styles | rewrite into `app/globals.css` or scoped Tailwind-compatible styles |
| `src/App.jsx` | single-page section composition | rewrite into `app/page.tsx` and site components |
| `src/components/header/Header.jsx` | hero/header landmark | rewrite |
| `src/components/header/CTA.jsx` | CV download and contact actions | rewrite |
| `src/components/header/HeaderSocial.jsx` | LinkedIn, GitHub, Facebook links | rewrite after real URLs are confirmed |
| `src/components/header/header.css` | hero layout and animation styles | rewrite |
| `src/components/nav/Nav.jsx` | fixed in-page navigation | rewrite |
| `src/components/nav/nav.css` | navigation styles | rewrite |
| `src/components/about/About.jsx` | about section and statistics | rewrite |
| `src/components/about/about.css` | about layout styles | rewrite |
| `src/components/experience/Experience.jsx` | frontend and backend skill lists | rewrite |
| `src/components/experience/experience.css` | experience layout styles | rewrite |
| `src/components/services/Services.jsx` | frontend/backend service cards | rewrite |
| `src/components/services/services.css` | service card styles | rewrite |
| `src/components/portfolio/Portifolio.jsx` | portfolio cards, local state, add-project demo | rewrite; remove or replace demo mutation |
| `src/components/portfolio/portifolio.css` | portfolio card styles | rewrite |
| `src/components/testimonials/Testimonials.jsx` | Swiper testimonial records | rewrite; verify identities and reviews |
| `src/components/testimonials/testimonials.css` | testimonial/Swiper styles | rewrite |
| `src/components/contact/Contact.jsx` | contact options and EmailJS form | rewrite; move submission handling server-side |
| `src/components/contact/contact.css` | contact layout and form styles | rewrite |
| `src/components/footer/Footer.jsx` | footer links, social links, logo | rewrite |
| `src/components/footer/footer.css` | footer styles | rewrite |
| `src/components/testProgram/OUTLET_CAL.jsx` | unused outlet calculation experiment | drop |
| `src/components/testProgram/outlet_cal.css` | unused experiment styles | drop |

## Content inventory

Verbatim source-of-truth strings are listed below. Line ranges refer to the current repository files.

### Header

- `src/components/header/Header.jsx:10-20`
  - `"Hello I'm"`
  - `"Kundan Sharma"`
  - `"Full Stack Developer"`
  - `"Scroll Down"`
- `src/components/header/CTA.jsx:5-10`
  - `"Download CV"`
  - `"Let's Talk"`
- `src/components/header/HeaderSocial.jsx:9-11`
  - `https://linkedin.com`
  - `https://github.com`
  - `https://facebook.com`

### About

- `src/components/about/About.jsx:10-52`
  - `"Get To Know"`
  - `"About Me"`
  - `"Experience"`
  - `"3+ Years Working"`
  - `"Clients"`
  - `"20+ Worldwide"`
  - `"Projects"`
  - `"10+ Completed"`
  - `"Dedicated professional with strong motivation and adaptability, excelling in both independent and team environments. Bringing a wealth of experience and a diligent work ethic to enhance business performance, drive objectives, and increase service value."`
  - `"Let's Talk"`

### Experience entries

- `src/components/experience/Experience.jsx:7-150`
  - Heading: `"What Skills I Have"`
  - Heading: `"My Experience"`
  - Frontend category: `"Frontend Development"`
  - `JavaScript` - `Experienced`
  - `TypeScript` - `Experienced`
  - `HTML/CSS` - `Experienced`
  - `Tailwind` - `Intermediate`
  - `BootStrap` - `Experienced`
  - `React` - `Intermediate`
  - `NextJS` - `Intermediate`
  - `Angular` - `Experienced`
  - `Angular Material` - `Intermediate`
  - Backend category: `"Backend Development"`
  - `Node JS` - `Experienced`
  - `SQL` - `Intermediate`
  - `MySQL` - `Experienced`
  - `Python` - `Experienced`
  - `PostgreSQL` - `Experienced`
  - `MongoDB` - `Experienced`
  - `Express.JS` - `Experienced`

### Services

- `src/components/services/Services.jsx:7-76`
  - `"What I offer"`
  - `"Services"`
  - `"Frontend Development"`
  - `"Modern UI/UX with React.js and Next.js for scalable applications"`
  - `"Responsive layouts using Tailwind CSS and styled-components"`
  - `"State management with Redux Toolkit and React Context API"`
  - `"Performance optimization and code splitting techniques"`
  - `"Integration of REST APIs and GraphQL endpoints"`
  - `"Automated testing with Jest and React Testing Library"`
  - `"Backend Development"`
  - `"AWS Lambda functions for serverless architecture"`
  - `"S3 bucket management for static and media file storage"`
  - `"API Gateway integration with Lambda functions"`
  - `"DynamoDB and RDS database implementation"`
  - `"CloudWatch monitoring and logging solutions"`
  - `"IAM roles and security best practices"`

### Project entries

- `src/components/portfolio/Portifolio.jsx:7-73`
  - Project 1
    - `image: https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg`
    - `title: Modern E-commerce Platform`
    - `description: Full-stack e-commerce solution with React and Node.js`
    - `github: https://github.com/yourusername/ecommerce`
    - `demo: https://ecommerce-demo.com`
    - `tech: React, Node.js, MongoDB`
  - Project 2
    - `image: https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg`
    - `title: AI-Powered Task Manager`
    - `description: Task management app with AI suggestions`
    - `github: https://github.com/yourusername/taskmanager`
    - `demo: https://taskmanager-demo.com`
    - `tech: React, Python, TensorFlow`
  - Project 3
    - `image: https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg`
    - `title: Social Media Dashboard`
    - `description: Analytics dashboard for social media metrics`
    - `github: https://github.com/yourusername/dashboard`
    - `demo: https://dashboard-demo.com`
    - `tech: React, D3.js, Firebase`
  - Add-project template at `src/components/portfolio/Portifolio.jsx:63-71`
    - `image: https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg`
    - `title: New Project`
    - `description: Description of your new project`
    - `github: https://github.com/yourusername/newproject`
    - `demo: https://newproject-demo.com`
    - `tech: React, Node.js`
    - Button copy: `Add New Project`
- Section labels at `src/components/portfolio/Portifolio.jsx:77-78`
  - `"My Recent Work"`
  - `"Portfolio"`

### Testimonials

- `src/components/testimonials/Testimonials.jsx:18-48`
  - `name: Tina Snow`
  - `review: I thrive on challenge and constantly set goals for myself, so I have something to strive towards. I am not comfortable with settling, and I am always looking for an opportunity to do better and achieve greatness. In my previous role, I was promoted three times in less than two years.”`
  - `name: Shatta wale`
  - The review text is repeated verbatim for Shatta wale.
  - `name: Kwame Despite`
  - The review text is repeated verbatim for Kwame Despite.
  - `name: John Smith`
  - The review text is repeated verbatim for John Smith.
  - `"Review from clients"`
  - `"Testimonials"`

### Contact

- `src/components/contact/Contact.jsx:21-55`
  - `"Get In Touch"`
  - `"Contact Me"`
  - `"Email"`
  - `"sharmakundan227@gmail.com"`
  - `mailto:sharma227kundan@gmail.com` (`sharma227kundan@gmail.com` is the link target, different from displayed text)
  - `"Send a Message"` (email, Messenger, WhatsApp)
  - `"Messanger"`
  - `"message us"`
  - `http://m.me/profile.php?id=100069877600496`
  - `"WhatsApp"`
  - `"Click me"`
  - `https://api.whatsapp.com/send?phone=9101045044`
  - `"You Full Name"`
  - `"You Email"`
  - `"Your Message"`
  - `"Send Message"`

### Footer

- `src/components/footer/Footer.jsx:13-32`
  - `"Home"`
  - `"About"`
  - `"Experience"`
  - `"Services"`
  - `"Portfolio"`
  - `"Testimonals"` (misspelled current copy)
  - `"Contact"`
  - `https://facebook.com`
  - `https://instagram.com`
  - `https://twitter.com`
  - `"©All Right Reserved"`

### Personal/document identity

- Name: `Kundan Sharma`, `src/components/header/Header.jsx:12`
- Displayed email: `sharmakundan227@gmail.com`, `src/components/contact/Contact.jsx:30`
- Mail target: `sharma227kundan@gmail.com`, `src/components/contact/Contact.jsx:31`
- WhatsApp target: `9101045044`, `src/components/contact/Contact.jsx:43` (phone formatting in link)
- Messenger profile ID: `100069877600496`, `src/components/contact/Contact.jsx:37`

## Assets

### Live imports

| asset | live use | intended destination in new site |
|---|---|---|
| `src/assets/avatarkunda.png` | Header portrait | `public/images/avatarkunda.png` or a validated final name under `public/images/` |
| `src/assets/kundan2.png` | About portrait | `public/images/kundan2.png` or a validated final name under `public/images/` |
| `src/assets/k.png` | Footer logo | `public/images/k.png` or a validated final name under `public/images/` |
| `src/assets/680-it-developer-outline.gif` | About nav icon | `public/images/680-it-developer-outline.gif`; decide whether to keep after migration |
| `src/assets/Kundan_Resume_final.pdf` | Download CV action | `public/resume.pdf` or `public/Kundan_Resume_final.pdf` after duplicate selection |
| `src/assets/avatar1.jpg` | Testimonials | `public/images/avatar1.jpg` |
| `src/assets/avatar2.jpg` | Testimonials | `public/images/avatar2.jpg` |
| `src/assets/avatar3.jpg` | Testimonials | `public/images/avatar3.jpg` |
| `src/assets/avatar4.jpg` | Testimonials | `public/images/avatar4.jpg` |

### Resume PDFs found

- `src/assets/cv.pdf`
- `src/assets/My Resume (1).pdf`
- `src/assets/KundanSharmaResume.pdf`
- `src/assets/Kundan_Resume_final.pdf`

Destination: choose one verified resume and copy it to `public/resume.pdf` or `public/Kundan_Resume_final.pdf`; do not ship duplicates until compared.

### Other image assets found

- `src/assets/20230322_173134.jpg`
- `src/assets/21-avatar-outline.gif`
- `src/assets/680-it-developer-outline.gif`
- `src/assets/avatarkunda.png`
- `src/assets/avatar1.jpg`
- `src/assets/avatar2.jpg`
- `src/assets/avatar3.jpg`
- `src/assets/avatar4.jpg`
- `src/assets/calculator.png`
- `src/assets/bg-texture.png`
- `src/assets/diginity.png`
- `src/assets/different.png`
- `src/assets/firrki.png`
- `src/assets/k.png`
- `src/assets/kundan2.png`
- `src/assets/Kundan.png`
- `src/assets/me.png`
- `src/assets/me-about.jpg`
- `src/assets/Om log.png`
- `src/assets/portfolio1.jpg`
- `src/assets/portfolio2.jpg`
- `src/assets/portfolio3.jpg`
- `src/assets/portfolio4.jpg`
- `src/assets/portfolio5.jpg`
- `src/assets/portfolio6.jpg`
- `src/assets/Social.png`

No direct source import was found for the unlisted assets above. Intended destination: `public/images/` only if selected after review.

## Risks

1. The portfolio section is sample/placeholder content: `yourusername`, `ecommerce`, `taskmanager`, `dashboard`, `newproject`, `ecommerce-demo.com`, `taskmanager-demo.com`, and `dashboard-demo.com` are not confirmed real projects.
2. The project cards and testimonial avatars use Pexels and local stock assets; external image hotlinks and placeholder identity need migration decisions.
3. Four testimonials repeat one review verbatim and use unverified public names. The quotes are therefore not a reliable source of real social proof.
4. Four resume PDFs exist. `Kundan_Resume_final.pdf` is used in CTA, but the three others are untracked by live imports and may be stale or duplicates.
5. Header, footer, and contact social URLs are generic domains or incomplete profile targets. They are not confirmed personal profiles.
6. Email text and mailto target disagree: `sharmakundan227@gmail.com` versus `sharma227kundan@gmail.com`.
7. Contact form uses `emailjs-com` with literal placeholders `YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID`, and `YOUR_USER_ID`; it cannot send successfully as written and secret handling must move server-side.
8. `OUTLET_CAL.jsx` contains a live external API fetch in an otherwise commented/dead module. It is not mounted, but may execute top-level JavaScript if unintentionally imported.
9. The footer link for `Testimonals` targets `#testimonals`, but the section ID is `testimonials`.
10. The app lacks reduced-motion handling, visible focus styling, and accessible image names/Swiper labels in several places.
11. The portfolio includes an `Add New Project` mutation in client state. It is not a persistent project workflow and likely should not migrate as product behavior.
12. Global CSS includes external Google Fonts and a fixed dark/glass visual system. Replacing CRA while preserving spacing can be done, but these styles are not tokenized.

## Migration mapping

| current file | new location |
|---|---|
| `public/index.html` | `app/layout.tsx` for metadata and document shell |
| `src/index.js` | `app/layout.tsx` and `app/page.tsx` |
| `src/index.css` | `app/globals.css` or Tailwind theme styles |
| `src/App.jsx` | `app/page.tsx` |
| `src/components/header/Header.jsx` | `components/site/header.tsx` |
| `src/components/header/CTA.jsx` | `components/site/header-cta.tsx` |
| `src/components/header/HeaderSocial.jsx` | `components/site/header-social.tsx` |
| `src/components/header/header.css` | Tailwind classes or `components/site/header.tsx`-adjacent styles in `app/globals.css` |
| `src/components/nav/Nav.jsx` | `components/site/site-nav.tsx` |
| `src/components/nav/nav.css` | Tailwind classes or `app/globals.css` |
| `src/components/about/About.jsx` | `components/site/about.tsx` |
| `src/components/about/about.css` | Tailwind classes or `app/globals.css` |
| `src/components/experience/Experience.jsx` | `components/site/experience.tsx` |
| `src/components/experience/experience.css` | Tailwind classes or `app/globals.css` |
| `src/components/services/Services.jsx` | `components/site/services.tsx` |
| `src/components/services/services.css` | Tailwind classes or `app/globals.css` |
| `src/components/portfolio/Portifolio.jsx` | `components/site/portfolio.tsx`; portfolio data to `content/portfolio.ts` |
| `src/components/portfolio/portifolio.css` | Tailwind classes or `app/globals.css` |
| `src/components/testimonials/Testimonials.jsx` | `components/site/testimonials.tsx`; testimonial data to `content/testimonials.ts` |
| `src/components/testimonials/testimonials.css` | Tailwind classes or `app/globals.css` |
| `src/components/contact/Contact.jsx` | `components/site/contact.tsx`; form submission through `app/api/contact/route.ts` |
| `src/components/contact/contact.css` | Tailwind classes or `app/globals.css` |
| `src/components/footer/Footer.jsx` | `components/site/footer.tsx` |
| `src/components/footer/footer.css` | Tailwind classes or `app/globals.css` |
| `src/components/testProgram/OUTLET_CAL.jsx` | drop; no target |
| `src/components/testProgram/outlet_cal.css` | drop; no target |
| `package.json` | root Next.js `package.json` |
| `package-lock.json` | replace after npm migration |
| `README.md` | `README.md` rewrite |
| `.gitignore` | `.gitignore` update |

## Open questions

1. Which real projects, GitHub repositories, live demos, and screenshots should replace the three placeholder portfolio entries?
2. Which resume PDF is authoritative, and may the other PDFs be deleted?
3. What are the real LinkedIn, GitHub, Facebook, Instagram, Twitter, Messenger, WhatsApp, and email targets?
4. Are the testimonials and names genuine, and if so can the review copy and avatar permissions be verified?
5. Should the contact form use an existing EmailJS account or be replaced by a server-side Next.js API route?
