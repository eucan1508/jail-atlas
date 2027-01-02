# SEO audit

On-page and technical checks of the build from `main`, 2027-01-02. Sources: `content-audit.mjs`
crawl (259 addresses), the unit and browser tests, and manual checks at desktop and 375-pixel
widths.

## Fixed in this project

| Problem                                                          | Fix                                                                                   |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| County parent addresses (`/iowa/dallas-county/`) returned 404    | Permanent redirect to the custody page                                                |
| A county with stale data was set to noindex and left the sitemap | Stays indexable for 14 days with guide text and a data notice; no old records shown   |
| 44 near-duplicate charge terms pages                             | Central glossary plus distinct state pages; 0 pairs at 80% or 60%                     |
| State pages 58% template                                         | Rewritten per state; 14%                                                              |
| No `lastmod` based on real changes                               | `lastmod` only on pages with a real review date (guides, state pages, charge guides)  |
| No editorial content to link to                                  | `/guides/` hub and 13 articles, linked from header, footer, home, state, county pages |
| Guides would have been shared as generic pages                   | Open Graph type `article` with published and modified dates                           |
| Privacy text contradicted running scripts                        | Corrected                                                                             |
| Source links that had moved or died                              | 8 updated, 1 removed; link check workflow added                                       |

## Checked and sound

- **Titles and descriptions**: unique on every page; none missing. Guide titles are 60 characters or
  fewer and descriptions 110 to 160, enforced by test.
- **Headings**: one H1 per page, no skipped levels.
- **Canonical**: every page's canonical is its own address.
- **Sitemap**: matches the indexable pages in both directions. Noindexed pages are not listed.
- **robots.txt**: allows all pages; names the sitemap; blocks a short list of scraper bots.
- **Redirect chains**: none.
- **Internal links**: no broken internal link. Every guide is linked from the hub and from at least
  one other guide.
- **Breadcrumbs**: present with `BreadcrumbList` on county, state, glossary, guide, and policy
  pages.
- **Structured data**: `Organization` and `WebSite` site-wide; `CollectionPage` on hubs; `Article`
  on guides and jail guides with real dates and the site as author and publisher; `FAQPage` where
  the questions are visible on the page. No person is named as an author.
- **Rendering**: pages are rendered on the server; guide and policy pages are static.
- **Mobile**: no horizontal overflow at 375 pixels on the home page, a guide, and a county page.
- **Accessibility**: automated WCAG A/AA checks pass on the home page, a state page, a county page,
  the guides hub, a guide, the glossary, the editorial policy, and corrections, at desktop and
  mobile sizes.

## Not measured

- **Core Web Vitals (LCP, CLS, INP)**. These need field data from real visitors or a lab run against
  the live site. Neither was done: the changes are not live. Check PageSpeed Insights and Search
  Console after deployment.
- **Search Console data** (coverage, queries, manual actions). No access.
- **External links** on 166 county guides and 34 jail guides are not in the link check yet; it
  covers state guides, charge guides, and the 13 guides (206 links, 188 answered, 0 missing, 18
  refused the automated request).

## Open

- `/cdn-cgi/l/email-protection` returns 404 to crawlers on five pages. Turn off Email Address
  Obfuscation in the Cloudflare dashboard (Scrape Shield), or accept it.
- The main navigation is hidden on small screens by the existing design; on a phone, guides are
  reached from the home page and the footer.
- The build reports a known security advisory for the installed Next.js version and recommends an
  upgrade. Not done here; it is a dependency change outside this project's scope.
- Scheduled data refreshes on GitHub start several hours late. Freshness affects how often pages
  fall into the stale state.
