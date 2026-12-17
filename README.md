# Kwintel website

The Kwintel company website: **React 18 + TypeScript + Vite**, with React Router for the pages
and **Calendly** for booking consultations. Built from the final Kwintel design (logo option C).

## Pages

| Route | File |
|---|---|
| `/` | `src/pages/HomePage.tsx` |
| `/services` | `src/pages/ServicesPage.tsx` |
| `/salesforce` | `src/pages/SalesforcePage.tsx` |
| `/solutions` | `src/pages/SolutionsPage.tsx` |
| `/industries` | `src/pages/IndustriesPage.tsx` |
| `/expertise` | `src/pages/ExpertisePage.tsx` |
| `/about` | `src/pages/AboutPage.tsx` |
| `/contact` | `src/pages/ContactPage.tsx` |
| `/privacy` | `src/pages/PrivacyPage.tsx` |
| anything else | `src/pages/NotFoundPage.tsx` |

Shared pieces are in `src/components/`: `Header` (menu, Services dropdown, mobile menu),
`TopBar`, `Footer`, `Logo`, `BookingButton` (opens Calendly), `Scheduler` (Calendly embedded in the page),
`StatsSection`, `Layout` and `ScrollManager`. Team, technology, cloud and certification lists are in
`src/data/expertise.ts`.
Animations, cards, buttons and tabs live in `src/styles/design.css`; phone layouts and the
mobile menu are in `src/styles/global.css`.

## Run it in VS Code

1. Install **Node.js 20 or newer** from nodejs.org.
2. Unzip this folder, then in VS Code choose **File › Open Folder…** and pick `kwintel-website`.
3. Open the terminal (**Terminal › New Terminal**) and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the address it prints (usually http://localhost:5173). Changes you save appear instantly.

`npm run build` creates the production site in `dist/` (it also checks TypeScript and writes `sitemap.xml`).

## Deploy to Netlify

**Recommended: connect a GitHub repository** (every push redeploys automatically).

1. Create a new repository on GitHub and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Kwintel website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/kwintel-website.git
   git push -u origin main
   ```
2. In Netlify: **Add new project › Import an existing project › GitHub**, then pick the repository.
   The settings are read from `netlify.toml` (build command `npm run build`, publish folder `dist`).
3. Click **Deploy**.

## Turn on Calendly booking

Every "Book a consultation", "Get a free consultation", "Talk to our team" and "Discuss …" button opens
Calendly in a popup, and the Home and Contact pages show the scheduler in the page.

1. In Calendly, create the event (for example "Free 30-minute consultation") and connect your calendar
   and Google Meet or Zoom, so booked slots are blocked and the meeting link is sent automatically.
2. In the event's **Invitee questions**, add what the old enquiry form asked: company, what they need help
   with (full stack, Salesforce, cloud/QA, dedicated team, other), budget, project details and whether they
   want an NDA first.
3. Copy the event link and paste it into `CALENDLY_URL` in `src/lib/calendly.ts`, then push.

Until `CALENDLY_URL` is set, the buttons go to the Contact page and the scheduler shows an
"email us" card instead, so visitors can always reach you. Custom brand colours in the scheduler
need a paid Calendly plan; the free plan shows Calendly's default colours.

## When you buy a domain

1. Netlify: **Domain management › Add a domain**, and follow its DNS steps (HTTPS is automatic).
2. In Netlify **Site configuration › Environment variables**, add `SITE_URL` = `https://yourdomain.com`
   and redeploy, so `sitemap.xml` uses the new address.
3. Consider a domain email (for example hello@yourdomain.com) and update it in
   `TopBar.tsx`, `Footer.tsx`, `Scheduler.tsx` and the pages (search for `kwintelbusiness`).

## Hidden for now (add back later)

- Phone number and WhatsApp button
- LinkedIn links
- Terms page (optional). The Privacy Policy is at `/privacy` (`src/pages/PrivacyPage.tsx`); update its
  "Last updated" date whenever you change it, and have it reviewed before running ads.

## Editing content

All text is plain JSX inside the page files, so you can search for any sentence and change it.
The FAQ answers, the 30-day warranty, office hours, budget ranges and the About story are drafts:
check that they match how Kwintel works before launch.
