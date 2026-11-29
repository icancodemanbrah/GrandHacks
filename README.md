# GrandHacks

The website for GrandHacks, a free overnight hackathon for middle and high school students in San
Francisco, June 19–20, 2027. Live at **https://www.grandhacks.org**.

- Built with Next.js and hosted on Vercel (project `grandhacks-full`).
- Every push to `main` on this repository redeploys the live site.
- The Contact and Sponsor forms and the organizers' portal (`/portal/`) are already set up. See
  [SETUP-FORMS.md](SETUP-FORMS.md) for how they work.

To run it locally: `npm install`, then `npm run dev`, and open http://localhost:3000.

## Launch to-do

> **Reminder for Claude:** when an organizer says these items are done, check them off or remove this
> whole section, then commit and push.

Do these with the **GrandHacks Google Workspace account**, not a personal one, so access stays with the
team when people change.

### Get found on search engines

- [ ] **Google Search Console.** Go to search.google.com/search-console and add `grandhacks.org` as a
      **Domain** property. Google gives you a TXT record: add it in Spaceship's DNS settings, then
      choose **Verify**.
- [ ] **Submit the sitemap** in Search Console: `https://www.grandhacks.org/sitemap.xml`. Then use
      **URL Inspection** on `https://www.grandhacks.org/` and choose **Request indexing**.
- [ ] **Bing Webmaster Tools.** At bing.com/webmasters, sign in with the same Google account and choose
      **Import from Google Search Console**. Bing also feeds DuckDuckGo, Yahoo and ChatGPT search.
- [ ] **Check the event data** at search.google.com/test/rich-results with `https://www.grandhacks.org/`.
      It should find one Event with no errors.
- [ ] **Turn on Web Analytics** in Vercel: project `grandhacks-full`, **Analytics** tab, **Enable**. The
      site already sends the data and needs only this switch.

### Get listed (links from other sites help Google trust a new domain)

- [ ] Apply to **MLH** (Major League Hacking) membership for the 2027 season.
- [ ] List the event on **Devpost**, **Hack Club**'s events list and **Hackathon.com**.
- [ ] Create the **Luma** registration page and put its link in `links.register` in `app/content.ts`.
- [ ] Ask sponsors, schools, CS clubs and libraries to link to grandhacks.org from their sites.

### Finish the site

- [ ] Add the **Instagram** and **Discord** links (`links.instagram`, `links.discord` in
      `app/content.ts`) and an **email** for the Contact form (`links.contact`, as a `mailto:` link).
- [ ] When the **venue** is confirmed, put its name and street address in the site's copy
      (`app/content.ts`) and in the event data (`location` in `app/page.tsx`).
- [ ] Use a team email address (from Workspace) for sending replies to messages from the portal.
