# Bay Breakers Boxing Gym: website

A static marketing site for Bay Breakers Boxing Gym (2001 Van Ness Ave, San Francisco), built with **Astro** and plain CSS. It deploys to **Netlify**. There is no CMS: all copy lives in plain TypeScript data files in `src/data/`.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321  (TODO placeholders are visible in dev)
npm run build      # outputs /dist
npm run preview    # serve the production build
npm run images     # turn originals in /src-images into responsive WebP
npm run images -- --fetch   # first download the current Squarespace photos, then process them
```

Node 22 or newer.

## Deploy to Netlify

1. Push this folder to a Git repo and choose **Add new site → Import from Git** in Netlify. `netlify.toml` already sets the build command (`npm run build`), the publish folder (`dist`), redirects and cache headers.
2. **Forms:** Netlify detects the `contact` and `rental` forms when it builds the site. Under *Site configuration → Forms*, enable form detection and add an email notification to info@baybreakersboxing.com. Spam protection is a honeypot field (`company-website`).
3. **Domain:** add the custom domain and let Netlify issue the HTTPS certificate. Confirm that `site` in `astro.config.mjs` and `url` in `src/data/site.ts` match the primary domain (www or apex).
4. **Review build:** set the env var `PUBLIC_SHOW_TODOS=true` on deploy previews to see every TODO placeholder highlighted. Leave it unset in production.

## Where to edit things

| What | File |
|---|---|
| Phone, email, address, hours, socials, Mindbody links, GTM ID, hero video, star rating | `src/data/site.ts` |
| **Promo banner** (text, link, on/off, expiry date) | `src/data/site.ts` → `promo` |
| **Foundations start date**, price, times | `src/data/programs.ts` → `nextStart` |
| Class lineup and descriptions | `src/data/classes.ts` |
| Memberships, comparison table, policies | `src/data/pricing.ts` |
| Reviews | `src/data/reviews.ts` |
| Founders' story, values, coaches | `src/data/about.ts` |
| Parking, transit, entrance | `src/data/location.ts` |
| Copy, titles and meta descriptions for every page | `src/data/pages.ts` |
| Local SEO landing pages (add more here) | `src/data/local.ts` |
| Colors, fonts, spacing, buttons | `src/styles/global.css` |
| Photos | `/src-images` → `npm run images` (see `scripts/images.mjs` for slot names) |

### How TODOs behave
Any copy string containing `TODO` still needs input from the owner. In `npm run dev` (or with `PUBLIC_SHOW_TODOS=true`) these show on the page with a dashed outline. In a normal production build they are hidden automatically: the text from "TODO" onward is dropped, list items that are only a TODO disappear, unanswered FAQs are left out, and placeholder reviews are not shown. Nothing marked TODO can leak onto the live site, but the affected sections will look thin until they are filled in.

## What's built

**Pages:** `/`, `/new`, `/memberships`, `/schedule`, `/training` (with `#bootcamp`, `#personal-training`, `#small-group-training`), `/youth`, `/recovery` (`#sauna`, `#massage`), `/rental`, `/about`, `/contact`, `/thanks`, 404, plus `/beginner-boxing-san-francisco`, `/womens-boxing-san-francisco` and `/youth-boxing-san-francisco`.

**Conversion:**
- A "Start your $80 trial" primary button on every page: in the header (tablet and desktop), the hero, CTA bands, and the sticky mobile bar.
- Sticky mobile bottom bar with Start trial, Call and Text.
- `tel:` and `sms:` links wherever the phone number appears.
- Every purchase and booking link goes to Mindbody (studio 5742662).
- The promo banner is a slim strip in the page flow. It never covers content and is not a modal, and it hides itself after its expiry date.
- CTA clicks push `trial_click`, `call_click`, `text_click` and `mindbody_click` events to the GTM `dataLayer`, ready for GA4 conversions.

**SEO:** one H1 per page; a unique title, meta description and canonical tag per page; Open Graph and Twitter tags; `ExerciseGym` JSON-LD on every page (address, geo, phone, hours, sameAs, amenities); FAQPage JSON-LD where FAQs appear; an Event for Foundations and an OfferCatalog on the pricing page; `sitemap-index.xml` and `robots.txt`; 301 redirects from the old Squarespace URLs in `netlify.toml`.

**Performance:** no JS framework, about 20 KB of CSS, and self-hosted fonts limited to Inter Variable plus Oswald 600/700 in Latin. The hero poster is loaded eagerly with `fetchpriority=high` because it's the LCP image. The hero video loads only after the page has finished loading, and never with reduced motion or Data Saver turned on. Below-the-fold images are lazy-loaded, and srcset offers 480, 960 and 1600 px widths. Google Maps loads only when a visitor clicks it, and the Mindbody widget script loads only on /schedule. Estimated homepage weight with real photos is about 0.6 to 0.9 MB.

**Accessibility:** skip link, visible focus rings, tap targets of at least 44 px, and labelled form fields. Every image takes its alt text from the data files. The video is decorative, has no audio and has a pause button. Hero text sits on a dark gradient overlay. Contrast has been checked: dark text on teal buttons is 6.4:1, and teal links on off-white use a darker `--teal-ink` at 5.3:1.

**Fixed from the old site:** the trial is the main CTA, the popup is now a banner, the "Trail" typo is gone because all copy was rewritten, the TikTok link has its `@`, there's no cart icon, the duplicate pages are removed, and the site now has a map, parking and Muni info, and a contact form.

## Pre-launch checklist (all TODOs)

### Must have before launch
- [ ] **Photos:** run `npm run images -- --fetch` to pull the 5 photos from the old site, then get originals from the owner. Each slot in `scripts/images.mjs` needs its own real photo, and the site currently uses gray placeholders. Several slots reuse the same old-site photo for now. No stock photos.
- [ ] **Coach headshots** for all 7 team members (`coach-*`, 4:5 crop, same background). *(about.ts)*
- [ ] **Logo:** export it as SVG and set `logo` in `site.ts`. A text wordmark is used until then. *(site.ts)*
- [ ] **Brand teal:** confirm the exact hex from the logo file and update `--teal` in `global.css`. If it gets lighter or darker, re-check contrast.
- [ ] **Hero video:** get the original training reel and export a 6 to 10 s muted loop (720p MP4 under about 1.5 MB, plus WebM) into `/public/video/`, then set `heroVideo` in `site.ts`. Until then the hero shows the poster photo.
- [ ] **Star rating and review count:** copy them from Google Business Profile, then set `rating.confirmed = true`. Only then does the rating appear on the live site and in the `aggregateRating` structured data. *(site.ts)*
- [ ] **Reviews:** replace all 6 entries with real reviews, word for word, with the reviewer's name and a link to the review. Two quotes are carried over from the old site's testimonials but need names and sources. *(reviews.ts)*
- [ ] **Google and ClassPass review links:** set the real URLs. *(site.ts → reviewLinks, reviews.ts)*
- [ ] **Policies:** cancellation, freezes, pack and trial expiry, and late-cancel fees. *(pricing.ts)*
- [ ] **Mindbody direct links:** Day Pass and 5-Class Pack product IDs, the Undercard youth membership, Foundations enrollment, bootcamp, personal training and massage booking. These currently open the right Mindbody tab rather than the exact product. *(site.ts)*
- [ ] **Mindbody schedule widget:** create it under Mindbody → Branded Web Tools and paste the widget ID into `scheduleWidgetId`. Until then /schedule shows a button that opens Mindbody. *(site.ts)*
- [ ] **Google Tag Manager:** add the container ID and set up GA4 plus conversion events in GTM. *(site.ts → gtmId)*
- [ ] **Domain:** confirm www vs. apex. *(astro.config.mjs, site.ts, public/robots.txt)*
- [ ] **Netlify Forms:** turn on email notifications after the first deploy.

### Content to confirm with the owner
- [ ] Training prices for bootcamp, personal training and small group, plus the bootcamp format and dates. The small-group size of "2 to 4 people" is assumed. *(pages.ts → training)*
- [ ] HIIT Boxing, Strength & Conditioning and Intro to Sparring descriptions and prerequisites. These were written new because the old site had none. *(classes.ts)*
- [ ] Whether 5-Class Pack holders can use the showers and sauna. *(pricing.ts)*
- [ ] Foundations maximum group size and the direct sign-up link. *(programs.ts)*
- [ ] Youth: upper age limit and age groups, maximum class size, whether the trial class is free, the parent viewing policy, the next camp dates and price, and camp director Bella's full name and bio. *(pages.ts → youth)*
- [ ] Sauna details, plus massage session lengths, prices and whether non-members can book. *(pages.ts → recovery)*
- [ ] Rental capacity, hourly rate and minimum booking. *(pages.ts → rental)*
- [ ] Contact form response time. *(pages.ts → contact)*
- [ ] Whether there are women-only classes. *(local.ts FAQ)*
- [ ] Entrance description and photo, the nearest garage and any validation, bike racks, and Muni stop names. *(location.ts)*
- [ ] Map coordinates against the Google Business Profile pin. *(site.ts → geo)*
- [ ] Coaches to approve their condensed bios. *(about.ts)*
- [ ] Check Search Console and the old sitemap for any other indexed Squarespace URLs, and add redirects for them. *(netlify.toml)*

### After launch
- [ ] Submit `sitemap-index.xml` in Google Search Console.
- [ ] Update the website link on Google Business Profile, Instagram, TikTok, Facebook, ClassPass and Mindbody.
- [ ] Run Lighthouse on mobile against the live URL. The targets are 90+ and LCP under 2.5 s, and real photos must go through `npm run images`.
- [ ] Each time a Foundations group starts, roll `nextStart` and `promo.expires` forward.
