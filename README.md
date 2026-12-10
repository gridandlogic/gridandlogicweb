# Grid & Logic website

The active website is the Next.js app in `app/`. Start it with `node node_modules/next/dist/bin/next dev --webpack` and open `http://localhost:3000/`. The website, catalog, social media and international client sections are in `app/sections/ClientWork.jsx`; the interactive demo is in `app/sections/Configurator.jsx`.

## Book a call email

The "Book a call" buttons open the contact form. Submissions go through `app/api/send/route.js` and are emailed to the address in `RESEND_TO_EMAIL`. For this site, set it to `info@gridandlogic.com`. Replies go directly to the visitor's email address through the message's Reply-To header. A request does not reserve a time until you confirm it with the visitor by email.

Set these environment variables in Vercel for the environments you deploy to, then redeploy:

- `RESEND_API_KEY`: a valid Resend API key (keep it private).
- `RESEND_FROM_EMAIL`: `Grid & Logic <info@gridandlogic.com>` after verifying `gridandlogic.com` in Resend.
- `RESEND_TO_EMAIL`: `info@gridandlogic.com`.

`.env.local` is only for local development; editing it does not change Vercel's settings. Use a valid local key when testing email locally. Visitors can use the direct email link if the online form is unavailable.

The notes below describe an earlier static prototype retained in this folder. They are not the current build or deployment instructions.

Static site (HTML, CSS, JS) plus one Vercel serverless function for the contact form. No build step.

## Folder map

- `index.html`: the home page (all sections, SEO tags and structured data)
- `privacy.html`, `404.html`: supporting pages
- `css/styles.css`, `js/main.js`: styles and behaviour (configurator, menu, form)
- `api/contact.js`: sends the contact form to info@gridandlogic.com through Hostinger SMTP
- `assets/`: logo mark (SVG), favicons, app icons, social share image
- `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`: search and AI-search files
- `source-logos/`: your original logo files (not deployed)
- `vercel.json`, `package.json`: Vercel settings and the one dependency (nodemailer)

## Deploy to Vercel

1. Put this folder in a GitHub repository (or use the Vercel CLI: `npm i -g vercel`, then run `vercel --prod` in this folder).
2. In Vercel: Add New, Project, import the repository. Framework Preset: Other. Leave build command and output directory empty. Deploy.
3. In the project: Settings, Environment Variables. Add `SMTP_USER` = `info@gridandlogic.com` and `SMTP_PASS` = the password of that Hostinger mailbox. Optional: `CONTACT_TO` to receive enquiries at a different address.
4. Redeploy (Deployments, three dots, Redeploy) so the variables take effect.
5. Settings, Domains: add `gridandlogic.com` and `www.gridandlogic.com`. Vercel shows the exact DNS records to add.
6. In Hostinger, open the domain's DNS zone and add only the records Vercel shows (usually an A record for `@` and a CNAME for `www`). Do not change nameservers and do not delete the MX records, or your email will stop working.
7. Wait for Vercel to show the domain as valid, then send a test message through the contact form.

## After launch

- Add the site in Google Search Console and Bing Webmaster Tools, then submit `https://gridandlogic.com/sitemap.xml`.
- Confirm the social links in the footer and in the structured data on `index.html` point to your real profiles.
- Rotate any token or password that was ever pasted into a chat.
