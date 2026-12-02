# PowerPro Contractors redesign handoff

This patch updates the existing Next.js project to follow the supplied PowerPro reference design. It is based on the public repository at commit `52b8935` (`master`) and has been built and checked in an isolated working copy. It has **not** been pushed to GitHub or deployed to Netlify.

## What is included

- Reworked the homepage, navigation, footer, contact, quote, about and service page styling to use the supplied red / charcoal / white design system and layout.
- Added the reference-style “Recent jobs” photo row to service detail pages, using the first three entries in `data/projects.ts`; replace or reorder those entries when the final job photos are ready.
- Added twelve service-area pages at extensionless routes such as `/electrician-luton` and `/electrician-harpenden`.
- Added `/areas` and wired location links through the homepage and footer.
- Kept `/electrical-services/...`, `/about-us`, `/contact-us` and `/request-a-quote`; added permanent redirects from the prior service and company URLs.
- Updated the sitemap to include all twelve service-area URLs.
- Kept the Netlify form name `quote-request` and the existing `name`, `phone` and `message` fields; the reference-style form also collects postcode, service and page-location. It is phone-first and does not collect a customer email. Existing Netlify submissions are not deleted by these code changes.

The supplied reference included placeholder review copy, example job content and a placeholder street address. Those have not been copied into the new pages. The location content and postcode coverage still need the client's final factual approval before launch.

## Apply the patch

1. Download `powerpro-redesign-files.zip`. Its contents are arranged as repository-relative paths. Extract it into the root of a fresh clone of `Kras-bot/electrician-site`, allowing changed files to overwrite their existing versions.
2. Create a working branch; do not edit `master` directly:

   ```bash
   git switch -c powerpro-redesign
   ```

3. Install dependencies and run the checks:

   ```bash
   npm ci
   npm run lint
   npm run build
   ```

4. Review the changes, then commit and push the branch:

   ```bash
   git add -A
   git commit -m "Apply PowerPro reference redesign and add service area pages"
   git push -u origin powerpro-redesign
   ```

5. Open a pull request from `powerpro-redesign` into `master`. Netlify should create a Deploy Preview for the branch/PR. Review the preview on desktop and mobile before merging.

## Netlify launch checklist

Before merging, check the Netlify site is still connected to this GitHub repository and confirm its configured production branch (expected to be `master`). Check that the preview build passes.

On the Deploy Preview, verify:

- The home page and all twelve extensionless `/electrician-*` pages load.
- Prior `.html` service and area URLs, plus `/index.html`, `/services`, `/about` and `/contact`, permanently redirect to their canonical destinations.
- `/sitemap.xml` lists only canonical URLs on `https://www.powerprocontractors.co.uk`.
- The quote form submits under the existing Netlify Forms name `quote-request`.
- In Netlify, open **Forms** and confirm the `quote-request` form is detected. Check **Form notifications** and confirm the existing recipient is still configured.
- Phone, email and WhatsApp links work; the mobile menu works.

When satisfied, merge the pull request into `master`. Netlify should automatically build and publish the production deploy. Confirm the deployed site URL in Netlify's **Deploys** tab rather than assuming a push went live.

After publishing, submit one clearly labelled test enquiry and verify it appears under **Forms → quote-request** and the existing notification reaches the intended inbox. Remove or mark the test submission as appropriate.

## SEO safeguards and follow-up

- Service, quote, contact and about pages have one canonical URL each; legacy service/company paths permanently redirect to them.
- Location pages have their own title, description, extensionless canonical URL, local introductory content, relevant service links and postcode coverage.
- The sitemap is updated at `/sitemap.xml`; submit that sitemap in Google Search Console after launch.
- Legacy `.html` area URLs permanently redirect to their extensionless canonical routes. Legacy root-level `.html` service URLs redirect to the corresponding `/electrical-services/...` pages.
- The canonical origin follows the reference site's `https://www.powerprocontractors.co.uk` domain. Set `NEXT_PUBLIC_SITE_URL` to the final production origin if it differs; keep it consistent with the site's www/non-www domain redirects.
- No ranking outcome can be guaranteed. Google may reassess pages when content and design change. Keeping existing URLs, preserving useful content and avoiding unnecessary redirects reduces migration risk, but monitor Search Console clicks, impressions and positions after launch.
- Before launch, the client should verify the stated 24/7 / same-day availability, postcode coverage, service claims, accreditations and any other business details. Don't add separate Google Business Profiles for towns unless they are genuine eligible staffed locations.

## Rollback

If the live deploy causes a serious issue, open **Netlify → Deploys**, select the previous known-good production deploy and choose **Publish deploy**. Then revert the merge commit in GitHub so the repository also returns to the previous version.
