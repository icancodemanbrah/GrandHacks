# GrandHacks

The website for GrandHacks, a free overnight hackathon for middle and high school students in San
Francisco, June 12–13, 2027. Live at **https://www.grandhacks.org**.

- Built with Next.js and hosted on Vercel (project `grandhacks-full`).
- Every push to `main` on this repository redeploys the live site.
- The Contact and Sponsor forms and the organizers' portal (`/portal/`) are already set up. See
  [docs/SETUP-FORMS.md](docs/SETUP-FORMS.md) for how they work.

To run it locally: `npm install`, then `npm run dev`, and open http://localhost:3000.

## Update ASAP: details families are waiting on

Each of these shows on [/parents](https://www.grandhacks.org/parents/) as grey placeholder bars. When one is
decided, open `app/content.ts`, find the question by the id in brackets, and add a `settled` line under
its `tbc`:

```ts
tbc: "the menu.",
settled: "Dinner is pizza, with vegetarian, vegan and gluten-free options.",
```

The bars are replaced by that text once it's pushed. Then update that page's date in `app/sitemap.ts`.

- [ ] **The venue, first:** fill in `venue` at the top of `app/content.ts`. It updates the parents' poster,
      "When and where is it?" and what Google reads. Also update `calendar.google` in the same file and
      `public/grandhacks.ics`.
- [ ] How is the event supervised? (`supervision`): staffing for the night. It depends partly on the venue.
- [ ] Is there a code of conduct? (`code-of-conduct`): the final wording. It’s published before the event.
- [ ] Can I reach my child during the event? (`reaching-your-child`): the contact for families to use if a student isn’t answering.
- [ ] Will there be photos? (`photos`): how event photos are used, and how families opt out.
- [ ] Where will students sleep? (`sleeping`): which rooms are for sleeping, how they’re divided and who supervises them. It depends on the venue.
- [ ] Does my child have to stay up all night? (`staying-up`): quiet hours and rest times.
- [ ] Can my child sleep at home and come back? (`sleeping-at-home`): whether students can leave overnight and come back in.
- [ ] Are meals provided? (`meals`): the menu.
- [ ] What about allergies or dietary needs? (`allergies`): the menu, and how allergies and diets are handled.
- [ ] What if my child has a medical need? (`medical-needs`): what first aid is on site, and how medication is stored. In an emergency, call 911.
- [ ] How do drop-off and pickup work? (`drop-off-and-pickup`): the address, the entrance, and who can sign a student in and out.
- [ ] Can my child arrive late or leave early? (`arriving-late-or-leaving-early`): the sign-in and sign-out procedure.
- [ ] Can parents visit or come to the awards? (`visiting`): whether families can come in for judging and the awards. It depends on space at the venue.
- [ ] What should my child bring? (`what-to-bring-along`): the final list, including anything the venue doesn’t allow.
- [ ] Does my child need their own laptop? (`laptop`): whether there are laptops or hardware to borrow.
- [ ] When do permission forms arrive? (`permission-forms`): the registration deadline.
- [ ] Are there prizes? (`prizes`): the full list of prizes.

### About us page

Also in `app/content.ts`:

- [ ] Each organizer's `role` in `organizers`.
- [ ] LinkedIn links for Alexander Cameron, Aadi and Prayag, and last names for Aadi and Prayag.
- [ ] `story` in `team`: a short paragraph about who's behind GrandHacks and why.

## Launch to-do

> **Reminder:** when an organizer says these items are done, remove this whole section,
> then commit and push.

### Get the site on search engines

Do these signed in with the **GrandHacks Workspace account** (on the `grandhacks.org` email domain),
not a personal Gmail, and add the other organizers as users in each tool.

- [ ] **Google Search Console.** Go to search.google.com/search-console and add `grandhacks.org` as a
      **Domain** property. Google gives you a TXT record: add it in Spaceship's DNS settings, then
      choose **Verify**.
- [ ] **Submit the sitemap** in Search Console: `https://www.grandhacks.org/sitemap.xml`. Then use
      **URL Inspection** on `https://www.grandhacks.org/` and choose **Request indexing**.
- [ ] **Bing Webmaster Tools.** At bing.com/webmasters, sign in with the same Google account and choose
      **Import from Google Search Console**. Bing also feeds DuckDuckGo, Yahoo and ChatGPT search.

### Get listed

- [ ] **Hack Club's hackathon list.** It's free, made for high school hackathons, and emails students
      nearby. Submit GrandHacks at https://dash.hackathons.hackclub.com/hackathons/submissions/new, then
      check that it shows up on https://hackathons.hackclub.com.
