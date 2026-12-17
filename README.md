# Kwintel website

The Kwintel company website: **React 18 + TypeScript + Vite**, with React Router for the pages
and **Netlify Forms** for the contact form. Built from the final Kwintel design (logo option C).

## Pages

| Route | File |
|---|---|
| `/` | `src/pages/HomePage.tsx` |
| `/services` | `src/pages/ServicesPage.tsx` |
| `/salesforce` | `src/pages/SalesforcePage.tsx` |
| `/solutions` | `src/pages/SolutionsPage.tsx` |
| `/industries` | `src/pages/IndustriesPage.tsx` |
| `/about` | `src/pages/AboutPage.tsx` |
| `/contact` | `src/pages/ContactPage.tsx` |
| `/thank-you` | `src/pages/ThankYouPage.tsx` (shown after the form is sent) |
| anything else | `src/pages/NotFoundPage.tsx` |

Shared pieces are in `src/components/`: `Header` (menu, Services dropdown, mobile menu),
`TopBar`, `Footer`, `Logo`, `ContactForm`, `Layout` and `ScrollManager`.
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

## Turn on the contact form (one-time, after the first deploy)

1. In your Netlify project, open **Forms** and click **Enable form detection**.
2. **Redeploy** the site (Deploys › Trigger deploy). Netlify only finds the form on the next deploy.
3. In **Forms › Submission notifications**, add an **Email notification** for the `contact` form
   to **kwintelbusiness@gmail.com**.
4. Netlify sends a confirmation email to that address. **Open it and click Confirm**, or no
   notifications will arrive.
5. Send a test from the live site using a real-looking message (full sentences, a real email
   address). Very short test messages can be flagged as spam; check **Forms › Spam** if one is missing.

Every enquiry is also stored under **Forms** in Netlify, so nothing is lost even if an email is.

## When you buy a domain

1. Netlify: **Domain management › Add a domain**, and follow its DNS steps (HTTPS is automatic).
2. In Netlify **Site configuration › Environment variables**, add `SITE_URL` = `https://yourdomain.com`
   and redeploy, so `sitemap.xml` uses the new address.
3. Consider a domain email (for example hello@yourdomain.com) and update it in
   `TopBar.tsx`, `Footer.tsx`, `ContactForm.tsx`, `ThankYouPage.tsx` and the pages (search for `kwintelbusiness`).

## Hidden for now (add back later)

- Phone number and WhatsApp button
- LinkedIn links
- Privacy Policy and Terms pages: add these before running ads or collecting more data; the
  contact form collects personal details, so a privacy policy is strongly recommended.

## Editing content

All text is plain JSX inside the page files, so you can search for any sentence and change it.
The FAQ answers, the 30-day warranty, office hours, budget ranges and the About story are drafts:
check that they match how Kwintel works before launch.
