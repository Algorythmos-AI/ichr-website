# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/). Article content is not versioned here — see
[`docs/press-log-2026.md`](docs/press-log-2026.md).

## [Unreleased]

## [1.0.66] — 2026-12-15

### Added

- H.E. Ahmed Tidiane Souaré's recorded address to the Brussels Conference on `/media`, in English,
  Arabic and French: the former Prime Minister of Guinea on chemical weapons in Sudan and extending
  the Darfur arms embargo to the whole country (16:03). Two entries, one for the English-subtitled
  version and one for the Arabic-subtitled version. Both link to the conference press release.

## [1.0.65] — 2026-12-15

### Added

- Covers and the gallery image for the statement condemning mass expulsion orders and the
  targeting of the Mahamid Arab tribe in Niger (EN/AR/FR). The article is seeded after this
  release is live.

## [1.0.64] — 2026-12-14

### Added

- Covers for the statement condemning the drone strike on civilians in Reheid Al-Birdi, South
  Darfur (EN/AR/FR). The article is seeded after this release is live.

### Fixed

- `scripts/release/preflight.sh` no longer reports a missing CHANGELOG section that is present,
  and can no longer pass while integration's checks are still running. Both tests piped into
  `grep -q`, which under `pipefail` fails with SIGPIPE when grep exits before its input ends.

## [1.0.63] — 2026-12-14

### Added

- A Reports page (`/reports`, `/ar/reports`, `/fr/reports`) in the main menu and footer: a library
  of downloadable documents, each credited to the organisation that produced it, with cover, page
  count and file size. It opens with four documents on violations against civilians in Sudan. The
  two graphic ones sit behind a content warning that works without JavaScript, and their PDFs are
  served with `X-Robots-Tag: noindex`. `src/lib/reports.test.ts` checks the registry.
- Covers for the news item announcing the page. The article is seeded after this release is live.

### Changed

- Desktop navigation spacing tightened so seven menu items fit in French at 1024 px.

## [1.0.62] — 2026-12-12

### Added

- A seventh Brussels Conference address on `/media`, in English, Arabic and French: Paulo Casaca,
  former Member of the European Parliament, presenting five legislative and policy proposals for
  the European institutions (10:13, in English). It links to the conference press release.

## [1.0.61] — 2026-12-10

### Added

- A sixth Brussels Conference address on `/media`, in English, Arabic and French: Al-Sadiq Rabih of
  the Sudanese-Belgian Friendship Organization on ending the war, protecting civilians and
  accountability for chemical weapons (9:24, in Arabic). It links to the conference press release.

## [1.0.60] — 2026-12-10

### Added

- A fifth Brussels Conference address on `/media`, in English, Arabic and French: Dr. Mohamed Ali
  of the Coalition on the indiscriminate bombardment of civilian areas in the Nuba Mountains,
  Kordofan and Darfur (8:48). It links to the conference press release.

## [1.0.59] — 2026-12-10

### Security

- Five moderate dependency advisories cleared, all in build-time packages: css-what 8.1.0 for
  `svgo` (GHSA-9j36-46c5-8qff, GHSA-2xp8-p559-r942, GHSA-4x64-245j-54h4) and glob 14.0.6 for
  `@vercel/nft` (GHSA-qxr8-q827-836c, GHSA-c6wh-w8c3-cv3g), both through scoped overrides.
  css-what 8 is ESM-only, which svgo already loads as ESM.

## [1.0.58] — 2026-12-10

### Added

- Four full addresses from the Brussels Conference on Human Rights in Sudan (4 December 2026) on
  `/media`, in all three languages: Andy Vermaut on external interventions in the war, Iulia
  Paskevska on Russia and the Islamic Movement within the Sudanese Armed Forces, Hamed Omer Hawi on
  rural communities and the Kanabi, and Paulo Casaca on a Sudan-wide arms embargo covering dual-use
  chemicals. Each links to the conference press release.

## [1.0.57] — 2026-12-10

### Added

- Covers (map photo cards, EN/AR/FR) and the client's signed PDF for the 8 December 2026
  statement condemning the shelling of civilians in Abu Sakin, North Darfur. The article is
  seeded after this release is live.

## [1.0.56] — 2026-12-09

### Added

- Six more videos from the Brussels Conference on Human Rights in Sudan (4 December 2026) on
  `/media`, in all three languages: the conference overview and interviews with Andy Vermaut,
  Paulo Casaca (on extending the arms embargo to all of Sudan), Manel Msalmi, Iulia Paskevska and
  Amina Nsenga Lutumba Ndoy. Each links to the conference press release.

## [1.0.55] — 2026-12-06

### Changed

- Photo-card covers now carry the ICHRO emblem (the November 2026 redraw, as in the site
  header) in place of the client's old "ICHR" badge. The six covers of the two Brussels Conference
  articles of 4 and 5 December are re-rendered with it, at the same URLs; earlier covers are
  unchanged.

## [1.0.54] — 2026-12-06

### Changed

- The two Brussels Conference interviews (Paulo Casaca and a Sudanese participant) are listed on
  `/media`, now that the News article presenting them is live.

## [1.0.53] — 2026-12-06

### Added

- Two interviews from the Brussels Conference on Human Rights in Sudan (4 December 2026) on
  `/media`, in a new playlist, "Brussels Conference 2026": Paulo Casaca, former Member of the
  European Parliament, and a Sudanese participant. Shipped unlisted; they are listed once the
  News article that presents them is live.
- Photo-card covers (EN/AR/FR) for that article, from the client's photograph of the closing panel.

## [1.0.52] — 2026-12-06

### Added

- Covers and gallery photographs for the 4 December 2026 press release on the Brussels
  Conference on Human Rights in Sudan: photo cards in English, Arabic and French, built from
  the client's photograph of the conference, and eight event photographs. The article is seeded
  after this release is live.

## [1.0.51] — 2026-12-03

### Changed

- The contact page is live again, at the client's request: /contact, /ar/contact and /fr/contact
  return 200, and the header, footer, Locations call-to-action and sitemap link to it again. Its
  head offices follow the Locations page: Geneva and Paris by city name only, with no country or
  role line.
- The footer and the About page show the head offices the same way: Geneva and Paris by city
  name only, without a country, role line or description.

## [1.0.50] — 2026-12-03

### Changed

- Locations, at the client's request: the Juba, Sana'a and Cox's Bazar field missions no longer show a
  street address, email, phone number or description (all placeholders). The
  headquarters are shown by city (Geneva, Paris), the field missions by city and country.

## [1.0.49] — 2026-12-03

### Changed

- Locations: the Regional Presence introduction no longer mentions regional offices, which were
  removed in 1.0.48. It now reads "headquarters and field missions" (EN/AR/FR).

## [1.0.48] — 2026-12-03

### Changed

- The contact page is hidden temporarily, at the client's request: /contact, /ar/contact and
  /fr/contact return 404, and the header, footer, Locations call-to-action (now an email link)
  and sitemap leave it out. One switch, `CONTACT_PAGE_ENABLED` in `src/lib/features.ts`, brings
  it back.
- Locations page, at the client's request: the Geneva and Paris head offices show the city name
  only (no description, placeholder address or email), and the Kyiv and Bogotá regional offices
  are removed. The stats band and map legend leave out a category with no offices.

### Security

- Dependency advisories published on 2 December cleared: cross-spawn 7.1.2, minimatch 11.0.10
  (overrides), and tar 8.1.0 for `@mapbox/node-pre-gyp` (build-time only, via `@vercel/nft`). The
  picomatch allowlist entry is removed, as a fixed version is now in the lockfile.

## [1.0.47] — 2026-11-19

### Added

- Covers for the 18 November statement on the drone strike on a shelter for displaced families
  in Ghubaysh, West Kordofan (EN/AR/FR): map cards with Ghubaysh marked. The article is seeded
  after this release is live.

## [1.0.46] — 2026-11-19

### Added

- Covers for the 18 November News brief on the U.S. sanctions against a Lebanese relief
  association it accuses of serving as a Hezbollah front (EN/AR/FR). The article is seeded after
  this release is live.

## [1.0.45] — 2026-11-18

### Added

- The Abu Qalb video is listed on /media (EN/AR/FR), now that its article is live.

## [1.0.44] — 2026-11-18

### Added

- Covers for the 15 November statement on the airstrike on civilians in Abu Qalb, Kordofan
  (EN/AR/FR), and its video on /media, shipped unlisted. The article is seeded after this release
  is live; the video is listed in the next release.

### Changed

- The ICHRO definition in the footer, the home mandate and the About subtitle now uses the
  client's wording ("ICHRO/NGOs unites to defend fundamental rights…"), in all three languages.

## [1.0.43] — 2026-11-18

### Added

- The Al-Saada Al-Douma video is listed on /media (EN/AR/FR), now that its article is live.

## [1.0.42] — 2026-11-18

### Added

- Covers for the 17 November statement on reported violations against women in Al-Saada
  Al-Douma, Kordofan (EN/AR/FR), and its video on /media, shipped unlisted. The article is seeded
  after this release is live; the video is listed in the next release.

## [1.0.41] — 2026-11-16

### Changed

- The site describes ICHRO as an alliance of non-governmental organisations — a group of
  organisations, not a single organisation — at the client's request, in English, Arabic and
  French: the home mandate (the client's definition), the hero label, the About subtitle, the
  footer and the meta descriptions.

## [1.0.40] — 2026-11-16

### Added

- Covers for the press release on the Memorandum of Understanding signed at the European
  Parliament, Brussels, 13 October 2026: the client's English and Arabic cards. The article is
  seeded after this release is live.

## [1.0.39] — 2026-11-13

### Added

- Images for the 12 November press release on ICHRO and the Sudanese Rural Community
  Organization at the 89th Ordinary Session in Dakar: the client's four cards (cover and
  gallery). The article is seeded after this release is live.

## [1.0.38] — 2026-11-11

### Added

- Covers for the 9 November statement condemning the drone attack on Al-Nuhud, West Kordofan:
  photo cards in natural colour with the client's photograph of the town (EN/AR/FR). The
  article is seeded after this release is live.

## [1.0.37] — 2026-11-11

### Changed

- The covers of the 10 November Dutch-motion statement show the Binnenhof photograph in its own
  colours instead of the red tone, at the client's request. The photo card gains a
  `tone: 'natural'` band option for this; every other card is unchanged.

## [1.0.36] — 2026-11-11

### Added

- Covers for the 10 November statement welcoming the Dutch motion to ban the Muslim Brotherhood:
  photo cards with the client's photograph of the Binnenhof (EN/AR/FR). The article is seeded
  after this release is live.

## [1.0.35] — 2026-11-09

### Added

- Covers for the 8 November statement on Ahmed Haroun's reappearance: the client's own card
  (EN) and photo cards with the same portrait (AR/FR). The article is seeded after this release
  is live.

## [1.0.34] — 2026-11-09

### Removed

- The 5 November Mail Talks video on Sudan's gold is unlisted from `/media` at the client's
  request: it stays on the Coalition's YouTube channel only. Its newsroom article was returned to
  draft the same day. Nothing is deleted, so both can be restored.

## [1.0.33] — 2026-11-08

### Added

- Vercel Web Analytics (`@vercel/analytics`) on every reader-facing page, through
  `BaseLayout.astro`. It is cookieless and collects no personal data; the admin CMS is not
  tracked.

## [1.0.32] — 2026-11-07

### Added

- Photo-card covers (EN/AR/FR) for the "In the Press" summary of In de Gazette's 3 November
  analysis of Sudan's Red Sea offer to Russia: a map of Sudan with Port Sudan marked. The
  article itself is seeded after this release is live.

## [1.0.31] — 2026-11-05

### Added

- `/media` lists the 5 November Mail Talks (Daily Mail) video on Sudan's gold, with the
  Coalition's statement in English, Arabic and French. It shipped unlisted in 1.0.30 so that
  its link to the related article never pointed at a missing page.

## [1.0.30] — 2026-11-05

### Added

- The 5 November Mail Talks (Daily Mail) video on Sudan's gold, with the Coalition's statement
  in English, Arabic and French, shipped **unlisted** until the related article is live; and the
  article's photo-card covers.
- `docs/runbooks/video-statement.md`: the procedure for a video with a statement, in two releases.

### Fixed

- `scripts/add-video.mjs` no longer aborts when the channel feed returns an HTTP error; it falls
  back to the watch-page date, as its comment always said.

## [1.0.29] — 2026-11-05

### Changed

- The 4 November Ukraine statement's covers are redrawn as the client-style photo card, like
  the Dumaya market statement: a map of Sudan with El Obeid marked, the label, headline,
  Geneva dateline and a lead that keeps the statement's hedges, in English, Arabic and French.
  Same filenames, so the live article picks them up without a re-seed.

## [1.0.28] — 2026-11-05

### Changed

- The statement on the 4 November Ukraine video page carries a dated update (5 November) in
  English, Arabic and French, matching the newsroom article: a message attributed to the man
  in the video, reported as unverified, and a call for the investigation to cover any role of
  Sudanese diplomatic staff in the recruitment.

## [1.0.27] — 2026-11-04

### Added

- `/media` lists the 4 November video, footage that appears to show a Sudanese Armed Forces
  soldier fighting alongside Russian forces in Ukraine, with the Coalition's statement in
  English, Arabic and French. It shipped unlisted in 1.0.26 so that its link to the
  related article never pointed at a missing page.

## [1.0.26] — 2026-11-04

### Changed

- New ICHRO emblem, approved by the client: the full name, "The International Coalition of
  Human Rights Organizations", written once around the ring, "ICHRO" in the centre, a small
  world-map globe at the foot of the laurel, and the original centre artwork (scales, figures,
  light) redrawn as sharp vectors. Generated from code by `scripts/gen-logo.mjs`, with a
  compact header mark, an SVG favicon and an apple-touch icon. The Organization logo in
  structured data and `/logo.png` now serve the new emblem.
- Dependency updates: astro 7.4.4, @astrojs/react 7.1.2, @astrojs/vercel 11.0.17,
  lucide-react 1.64.0, marked 18.1.2.

## [1.0.25] — 2026-10-28

### Fixed

- Faint horizontal stripes across the Arctic on the Global Presence map: land shapes crossing
  the 180° meridian were drawn with an edge spanning the whole world. They are now unwrapped
  before drawing (`src/lib/antimeridian.ts`).

## [1.0.24] — 2026-10-28

### Fixed

- The Global Presence map showed "API KEY REQUIRED" tiles: CARTO's free basemap now requires
  a key. The map now draws its own basemap from Natural Earth land data (public domain,
  bundled with the site), with no tile server, no key and no third-party request. Maximum
  zoom is 6.

## [1.0.23] — 2026-10-28

### Added

- Client-style square photo card for text-only statements: red-toned image band (a supplied
  photo of the event, or a map of Sudan with the place marked), the client's badge, red
  headline, dateline and lead (`scripts/gen-photo-card.mjs`, `docs/runbooks/press/photo-card.md`).

### Changed

- The Dumaya market statement's covers (EN/AR/FR) re-rendered in the photo-card layout, with
  a map band marking Nyala.

### Fixed

- `gen-photo-card.mjs` resolves the repository path correctly from a checkout whose path
  contains a space.

## [1.0.22] — 2026-10-28

### Changed

- README and CONTRIBUTING give Node 22.23.4 as the minimum (Astro 7.4's floor); Node 24 is
  recommended, as in production.
- The Dumaya statement's editorial record notes the client's confirmation of the Arabic place
  names. Published text unchanged.

## [1.0.21] — 2026-10-28

### Added

- Newsroom covers for the 27 October 2026 statement condemning the airstrike on the Dumaya
  market in Nyala.

### Security

- zod and undici advisories patched (GHSA-mrhx-c7xc-m3w5; GHSA-xjj6-f33q-929c,
  GHSA-2m5v-pch6-74hx, GHSA-qrxm-fqhp-jwvm). Vercel's packages pinned an old zod; a scoped
  override puts every copy on 4.6.7.

### Changed

- Dependency updates: astro 7.4.2, @astrojs/vercel 11.0.16, @astrojs/react 7.1.1, lucide-react
  1.63.0, @astrojs/check 0.9.12, typescript-eslint 8.72.1; CodeQL action 4.39.1. Astro 7.4
  needs Node 22.23.4+ locally (production runs 24).

## [1.0.20] — 2026-10-22

### Changed

- Joint petition article: dated 21 October 2026 (the client's corrected date), and its covers
  re-rendered in UN blue — a new 'unblue' cover theme, deepened from the official UN blue so
  white text stays readable.

## [1.0.19] — 2026-10-22

### Fixed

- Article links inside a sentence stay inline again. A selector meant only for link-only
  paragraphs also matched sentences with a single link, pushing the link onto its own line.

## [1.0.18] — 2026-10-22

### Added

- Newsroom covers for the 22 October 2026 joint petition on the airstrike on Sudanese miners,
  in a new light 'pearl' theme (couture grey, near-black type, antique gold). The cover
  generator now supports light themes.

## [1.0.17] — 2026-10-22

### Added

- Newsroom covers for the 22 October 2026 statement on the Geneva meeting for coordinating
  peace efforts in Sudan.

## [1.0.16] — 2026-10-21

### Added

- The Amiet market statement now carries the client's designed cards: card 1 heads the article
  in all three languages, card 2 is in the gallery, and the statement is downloadable as a
  0.46 MB PDF (rebuilt from the supplied 9.4 MB file).

### Security

- Removed the nested vite 6.4.3 pulled in by @tailwindcss/vite (GHSA-587h-7wmj-h5pm,
  dev server only); the project now uses a single vite 8.3.5.

## [1.0.15] — 2026-10-20

### Changed

- Newsroom: the Amiet market cover moves from azure to a new terracotta theme, so the featured
  card on `/news` no longer blends into the site's navy.

## [1.0.14] — 2026-10-20

### Fixed

- Rename follow-up: the bold sign-offs in the seed files now carry the new organisation name, and
  the Shirshar statement no longer reads "…Organizations Organizations". The live articles were
  already corrected by re-seeding; this brings the source of record in line.

## [1.0.13] — 2026-10-20

### Changed

- The organisation is renamed **International Coalition of Human Rights Organizations (ICHRO)**
  across the site in all three languages, at the client's request: page text and titles,
  structured data, the header and footer, video copy, generated press covers (re-rendered) and,
  through a one-off script and the seeds, every newsroom article.
- Dependency updates: astro 7.4.0, @astrojs/vercel 11.0.15, @astrojs/react 7.1.0, react 19.3.1,
  sanitize-html 2.18.1, dompurify 3.4.17, zod 4.6.7, and tooling; GitHub Actions updates.

## [1.0.12] — 2026-10-20

### Changed

- Newsroom: generated press covers now come in seven colour themes, one per statement, instead of a
  single navy; the seven existing text-only covers are re-rendered in their own colours.
- Newsroom: the letterbox around portrait and square covers (on `/news` and the article hero) is a
  blurred copy of the cover, so the frame matches each card instead of a fixed navy fill.

## [1.0.11] — 2026-10-20

### Added

- Newsroom covers for the 19 October 2026 statement on Amiet market, Abyei (Paris).

## [1.0.10] — 2026-10-18

### Added

- Newsroom covers for the 16 October 2026 statement on the Nyala livestock market (Paris).

## [1.0.9] — 2026-10-16

### Added

- Newsroom artwork for the 13 October 2026 meeting with The Church of Jesus Christ of
  Latter-day Saints (Brussels).

## [1.0.8] — 2026-10-15

### Changed

- `/media`: Andy Vermaut's North Wadi video says "Egyptian army", as the client wrote.

## [1.0.7] — 2026-10-15

### Added

- `/media`: Andy Vermaut's appeal on the North Wadi airstrike (EN/AR/FR), linked to the
  statement article.

## [1.0.6] — 2026-10-14

### Changed

- `/media`: the North Wadi video page links to its newsroom article in all three languages.

## [1.0.5] — 2026-10-14

### Added

- Newsroom covers for the 12 October 2026 North Wadi airstrike statement (Brussels).

## [1.0.4] — 2026-10-14

### Added

- `/media`: the North Wadi statement video page now carries the full statement (EN/AR/FR),
  with the Coalition's demands as a list and a sign-off. Videos can optionally carry a
  `statement`; the build fails if it is missing in a locale or structured differently.

### Changed

- Dependency updates: astro 7.3.8, @astrojs/vercel 11.0.13, @astrojs/react 7.0.1,
  sanitize-html 2.18.0, marked 18.1.0, @neondatabase/serverless 1.2.0, @vercel/blob 2.8.1,
  lucide-react 1.54.0, and development tooling.

## [1.0.3] — 2026-10-14

### Added

- `/media`: the 12 October 2026 statement video on the North Wadi airstrike (EN/AR/FR), in a
  new "Statements 2026" playlist.
- Portrait (9:16) player for YouTube Shorts, via an optional `vertical` flag on a video;
  the build fails if a vertical video's poster is not portrait.

### Fixed

- The `/media` filter row offers only playlists that have a listed video, so an unlisted
  playlist no longer leads to an empty grid.

## [1.0.2] — 2026-10-02

### Added

- Newsroom artwork for the 30 September 2026 European Parliament press release (Brussels).

### Changed

- Dependency updates: minor and patch npm packages, and GitHub Actions.

## [1.0.1] — 2026-09-24

### Changed

- Branch protection: organisation admins can bypass only by merging a pull request, never by
  pushing directly to `main` or `integration`. Every pull request preview is now smoke-tested.
- ESLint 9 → 10 (`@eslint/js` 10, `eslint-plugin-astro` 3). `eslint-plugin-jsx-a11y` runs on
  ESLint 10 through an `overrides` entry until it declares support; all its rules verified to fire.

### Fixed

- Smoke test: a network failure now keeps the original error as `cause`.
- Draft stash: removed a dead initial assignment.

### Security

- `path-to-regexp` 6.1.0 → 6.3.0 under the Vercel adapter's route compiler (an `overrides` pin,
  same major; the generated routing config is byte-identical). Production dependencies now have
  no high or critical advisories, and the audit allowlist is empty.

## [1.0.0] — 2026-09-24

First versioned release, on moving the site to the Algorythmos-AI organisation with a gated
release process.

### Added

- Continuous integration on every pull request: type-check, `astro check`, unit tests on
  Node 22 and 24, and a production build.
- Security scanning: gitleaks (working tree on every change, full history weekly), CodeQL,
  actionlint, and a dependency audit with a reviewed allowlist.
- Pull request hygiene: Conventional Commit titles; production only accepts the trunk.
- Dependabot for npm and GitHub Actions, targeting `integration`.
- Repository policy: code owners, pull request and issue templates, security policy.
- `GET /api/health`: liveness and the deployed commit, without touching the database.
- `scripts/ci/smoke.mjs`: end-to-end production checks — every locale, the newest article and
  all its language versions, real 404s, the sitemap, robots and the admin `noindex`.
- Release pipeline (`release.yml`): after each merge to `main`, verifies the required checks,
  waits for production to serve the merge commit, runs the smoke test, then tags the release.
  Failures open an `incident` issue. Preview deployments are smoke-tested (`deploy-verify.yml`)
  and production every 30 minutes (`uptime.yml`).
- Branch and tag rulesets as code (`.github/rulesets/`, `scripts/ci/apply-rulesets.sh`) and a
  release preflight (`scripts/release/preflight.sh`).
- Runbooks for releasing and rolling back.
- ESLint (TypeScript, Astro, React hooks, jsx-a11y) and Prettier, enforced in CI by a `lint`
  job; `npm run verify` runs the full CI set locally.

### Changed

- Repository moved to `Algorythmos-AI/ichr-website`; `integration` is the default branch and
  `main` is production.
- Framework: Astro 5 → 7, `@astrojs/vercel` 8 → 11, `@astrojs/react` 4 → 7. Verified against
  production route by route (status, headers, text, head tags, JSON-LD): no differences.
- Dependencies: zod 4, marked 18, bcryptjs 3, lucide-react 1, `@vercel/blob` 2 (upload URLs keep
  their random suffix explicitly), TypeScript 5.9. marked 18 renders all published articles
  byte-identically; zod 4 validates identically.
- Tooling: npm 11 everywhere (CI, Dependabot, production); dependency install scripts are
  approved explicitly.

### Fixed

- Admin API client: responses are typed per endpoint instead of `any`.
- World map: the marker registry is captured for effect cleanup.
- Share buttons: modern variable declarations in the copy-link script.
- Article pages under Astro 7 on Vercel: `sanitize-html` and its dependency tree are bundled into
  the server build (Vercel cannot `require()` an ES module, and does not trace bundler
  `__require` calls). A post-build CI check (`scripts/ci/check-server-bundle.mjs`) guards it.

### Security

- Non-breaking dependency updates applied (`npm audit fix`), clearing the `tar`, `js-yaml`,
  `nanoid`, `postcss`, `brace-expansion`, `smol-toml`, `svgo` and `browserslist` advisories.
- The framework and dependency upgrades clear the Astro, sharp and undici advisories. One
  build-time `path-to-regexp` advisory (inside the Vercel adapter's route compiler) remains
  allowlisted with its reason, pending an adapter release.
