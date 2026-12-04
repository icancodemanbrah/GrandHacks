# GrandHacks

The website for GrandHacks, a free overnight hackathon for middle and high school students in San
Francisco, June 12–13, 2027. Live at **https://www.grandhacks.org**.

- Built with Next.js and hosted on Vercel (project `grandhacks-full`).
- Every push to `main` on this repository redeploys the live site.
- The Contact and Sponsor forms and the organizers' portal (`/portal/`) are already set up. See
  [SETUP-FORMS.md](SETUP-FORMS.md) for how they work.

To run it locally: `npm install`, then `npm run dev`, and open http://localhost:3000.

## Launch to-do

> **Reminder for Claude:** when an organizer says these items are done, remove this whole section,
> then commit and push.

### 1. Set up the GrandHacks Google Workspace email first

Everything below should be owned by the **GrandHacks Workspace account** (on the `grandhacks.org`
email domain), not a personal Gmail, so access stays with the team when people change. Wait until that
account exists, then do the rest. Add the other organizers as users in each tool.

### 2. Then get the site on search engines

- [ ] **Google Search Console.** Go to search.google.com/search-console and add `grandhacks.org` as a
      **Domain** property. Google gives you a TXT record: add it in Spaceship's DNS settings, then
      choose **Verify**.
- [ ] **Submit the sitemap** in Search Console: `https://www.grandhacks.org/sitemap.xml`. Then use
      **URL Inspection** on `https://www.grandhacks.org/` and choose **Request indexing**.
- [ ] **Bing Webmaster Tools.** At bing.com/webmasters, sign in with the same Google account and choose
      **Import from Google Search Console**. Bing also feeds DuckDuckGo, Yahoo and ChatGPT search.
- [ ] **Check the event data** at search.google.com/test/rich-results with `https://www.grandhacks.org/`.
      It should find one Event with no errors.

### 3. Look at the "GRANDHACKS Doc"

- [ ] Review the **GRANDHACKS Doc**.
