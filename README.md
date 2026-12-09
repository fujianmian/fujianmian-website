# Fujianmian

Heng Jun Yong’s full-stack developer portfolio and résumé, built with Nuxt 4 and Vue.

## Local development

Use Node.js 26 LTS.

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). Run `npm run typecheck` to check the Vue and TypeScript code, and `npm run build` followed by `npm start` to preview the production build locally.

## Content

- Edit the profile, résumé, projects, and timeline in `app/data/`.
- Original photos and screenshots are in `public/`.
- The **Download résumé (PDF)** link on `/resume` serves `public/documents/heng-jun-yong-resume.pdf`. **Print web résumé** opens the browser’s print dialog.

## Vercel and Route 53

Import the repository into Vercel, or use the existing Vercel project. The repository sets the framework preset to Nuxt. Use the default Nuxt build settings with Node.js 26.x. If the old project has a custom build command or output directory, clear that override. [Vercel Node.js 26 support](https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel)

Add `fujianmian.com` in the project's Domains settings. In the public Route 53 hosted zone for `fujianmian.com`, enter the exact DNS record Vercel shows for the apex domain and any verification record it requests. Confirm that Vercel verifies the domain and provisions HTTPS. [Vercel custom domain setup](https://vercel.com/docs/domains/set-up-custom-domain)

The site uses `https://fujianmian.com` for canonical URLs and the sitemap.
