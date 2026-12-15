# Newsroom publication log — 2026

The version-controlled record of what is published on <https://www.ichr-international.org>.

Article **text** lives in Neon and is not in git, so this file and the `prisma/seed-*.mjs`
scripts are together the only tracked record of what went live and when. Source material
(originals, designed cards, supplied PDFs) lives in `press/`, which is gitignored and local
to one machine — richer per-item notes are in `press/<MONTH>/README.md`.

Every article exists in three locales, bound by one `translationKey`:

```
/news/<slug>        /ar/news/<slug>        /fr/news/<slug>
```

**Never regenerate a `translationKey`.** It is what binds the locales for the language
toggle, the `hreflang` alternates and the sitemap grouping.

---

## June 2026

| Date | Category | Slug | Seed |
|---|---|---|---|
| 02 Jun | Press Release | `eu-delegation-geneva-sudan-june-2026` | `seed-eu-delegation.mjs` |
| — | Press Release | `un-fact-finding-mission-sudan-geneva-june-2026` | `seed-un-ffm{,-ar,-fr}.mjs` |
| 29 Jun | Press Release | `ffm-head-meets-ichr-representative-geneva-june-2026` | `seed-ffm-head-meeting.mjs` |
| — | Statement | `62nd-session-palais-des-nations-june-2026` | `seed-62nd-translations.mjs` |

## July 2026

| Date | Dateline | Category | Slug | Src |
|---|---|---|---|---|
| 09 Jul | — | Statement | `procedural-bias-selective-handling-sudan-july-2026` | none |
| 16 Jul | — | Statement | `condemnation-cargo-trucks-el-fasher-al-koma-july-2026` | `JUL/press-1` |
| 22 Jul | — | Press Release | `upr-54th-session-procedural-bias-sudan-july-2026` | `JUL/press-3` |
| 23 Jul | **Paris** | Statement | `condemnation-qoz-al-dahish-blue-nile-july-2026` | `JUL/press-2` |
| 28 Jul | Geneva | Statement | `chemical-weapons-accountability-sudan-july-2026` | `JUL/press-4` |
| 31 Jul | **Brussels** | Statement | `condemnation-shirshar-north-kordofan-july-2026` | `JUL/press-5` |

**Datelines are read off the source statement, never assumed.** July alone used Paris, Geneva
and Brussels. The Brussels dateline on the Shirshar statement was queried and is **correct** —
the signed statement says `Brussels, 31 July 2026`.

Source folder numbering is receipt order, not publication order: `press-1` (16 Jul) precedes
`press-3` (22 Jul) precedes `press-2` (23 Jul).

## August 2026

| Date | Dateline | Category | Slug | Key | Src | Commit |
|---|---|---|---|---|---|---|
| 03 Aug | Geneva | Statement | `condemnation-al-zawiya-ghara-north-darfur-august-2026` | `7a57f6f3…` | `AUG/press-6` | `fd01325` |
| 23 Aug | Geneva | **News** | `womens-condition-violence-wartime-geneva-august-2026` | `526df883…` | `AUG/press-8` | `ea2bcba` |
| 25 Aug | Geneva | Press Release | `civil-society-panel-women-sudan-geneva-august-2026` | `0e88f954…` | `AUG/press-9` | `c6df9ba` |

`womens-condition-…` is the **first article in the `News` category**; its `/news` filter chip
went live with it.

### August changes to earlier articles

| Date | Target | Change | Commit |
|---|---|---|---|
| 23 Aug | `condemnation-shirshar-north-kordofan-july-2026` | PDF attached | `54342d3` |
| 23 Aug | `upr-54th-session-procedural-bias-sudan-july-2026` | inline PDF links → download card | `54342d3` |
| 23 Aug | `62nd-session-palais-des-nations-june-2026` | PDF attached | `04e1420` |
| 26 Aug | `womens-condition-violence-wartime-geneva-august-2026` | **Factual correction** — the event was held at the Club Suisse de la Presse, not the Palais des Nations; co-organisers were ICHR, EADM, TYFA and Post Versa, not CAP; the panel was 5, not 8. Poster replaced with the real event card. No correction notice, by client decision. | `c6df9ba` |
| 26 Aug | both August articles | Name normalised to **Abdelrahim Grein** — house spelling chosen by the client over the source RTF's "Abdel-Rahim". | — |
| 27 Aug | `civil-society-panel-women-sudan-geneva-august-2026` | **Retraction** — the UN Fact-Finding Mission "indicators of genocidal intent" paragraph removed from all three locales, per the client's polished source. Designed cards (card-1 … card-5) replace the generated covers and the photo gallery; card-1 is now the hero on all three locales; `statement.en.pdf` (1,286,066 B) attached. | `0c71e5d` |

`54342d3` also introduced the download card itself (`src/lib/attachments.ts`,
`scripts/gen-attachments.mjs`, `src/generated/blog-attachments.json`). It is now the single
convention for attached documents — no inline markdown PDF links anywhere in the newsroom.

---

## September 2026

| Date | Dateline | Category | Slug | Key | Src | Commit |
|---|---|---|---|---|---|---|
| 13 Sep | Geneva | Field Update | `hrc63-session-sudan-advocacy-geneva-september-2026` | `fe1ffa60…` | `SEP/1` | `79a1aa9` |
| 22 Sep | Geneva | Press Release | `eu-delegation-geneva-sudan-september-2026` | `6cc35ded…` | `SEP/2` | `4ba9072` |
| 30 Sep | **Brussels** | Press Release | `european-parliament-sudan-advocacy-brussels-september-2026` | `1c1eccff…` | `OCT/1` | — |

`eu-delegation-…-september-2026` is a **follow-up** to the 2 June meeting with the same
official (`eu-delegation-geneva-sudan-june-2026`) and links to it from all three locales —
the first article body to carry an internal link (relative href; `renderMarkdown` keeps it).
The client's notes spell her "Tapiyo"; published as **Katarina Tapio** (كاتارينا تابيو), which
is what both supplied cards and the June article read. English-only source; AR and FR are
translations. The cards read "International coalition of Human Rights Organizations" — not
retouched; see "Open at end of August" item 1. On 25 Sep it gained one paragraph, from the
client's French (WhatsApp), on the Fact-Finding Mission mandate and a nationwide arms embargo;
EN and AR are translations, and the client's conditional mood is kept in all three.

## October 2026

| Date | Dateline | Category | Slug | Key | Src | Commit |
| ---- | -------- | -------- | ---- | --- | --- | ------ |
| 12 Oct | **Brussels** | Statement | `condemnation-airstrike-miners-north-wadi-october-2026` | `5b6ad0cc…` | text + YouTube Short | `b90f23b` |
| 13 Oct | **Brussels** | Press Release | `church-of-jesus-christ-meeting-brussels-october-2026` | `1ac5cac4…` | `OCT/2` | — |
| 16 Oct | **Paris** | Statement | `condemnation-nyala-livestock-market-october-2026` | `aa0a4ef9…` | text (chat) | — |
| 19 Oct | **Paris** | Statement | `condemnation-drone-strike-amiet-market-abyei-october-2026` | `fe150bab…` | `OCT/3` | — |
| 22 Oct | Geneva | Statement | `geneva-meeting-sudan-peace-coordination-october-2026` | `9ad5ea45…` | `OCT/5` | — |
| 21 Oct | Geneva | Press Release | `joint-petition-airstrike-sudanese-miners-october-2026` | `3f52b1af…` | `OCT/6` | — |
| 27 Oct | Geneva | Statement | `condemnation-airstrike-dumaya-market-nyala-october-2026` | `7cceea3b…` | `OCT/8` | — |

The first statement to name a state force: it **attributes the strike to the Egyptian air
force**, as the Coalition's own attribution, approved for publication by the client on
14 October. The death toll keeps its source ("according to information received by the
Coalition"). At the client's choice the body is a light copy-edit, not verbatim, identical to
the statement on its /media page (`sudan-miners-airstrike-north-wadi-2026`, `vertical` Short);
the body links to that video in each locale. Generated covers, no gallery. Arabic place name
وادي الشمال confirmed by the client.

`church-of-jesus-christ-…` (13 Oct): meeting with a delegation of The Church of Jesus Christ of
Latter-day Saints headed by Francesco Di Lillo, Director of EU & International Affairs. The
client's notes and cards say "The Church of Jesus Christ"; the article uses the full name on
first mention, at the client's choice. English-only source; AR and FR are translations. The
mention of the miners links to the 12 Oct statement (added text). A Dutch third-party article
on the strikes (indegazette.be) was offered and deliberately not used. Supplied square cards:
English card on en/fr, Arabic card on ar; no gallery.

`condemnation-nyala-…` (16 Oct, Paris): drone attack on the Nyala livestock market. The
statement **holds the Sudanese Armed Forces fully responsible** and calls it a "systematic
crime"; published as written, approved by the client on 18 October. The toll (thirty civilians)
keeps its source, "reports from local organisations contacted by the Coalition", in all three
languages. Light copy-edit at the client's choice (house name; the FFM and HRC calls set as a
list); house sign-off added. Generated covers, no gallery.

`condemnation-drone-strike-amiet-market-abyei-…` (19 Oct, Paris): drone strike on Amiet market,
Abyei. The source's "Na'am market (Amit)" is published as **Amiet market** (AR سوق أميت), at the
client's choice. The SAF attribution is **reported, not made**: "according to a statement by the
Ministry of Foreign Affairs of South Sudan" — keep that hedge in any edit. `OCT/3` first held a
byte-identical copy of `OCT/2`; caught before publishing, and replaced by the client. On 21 Oct the client's
designed cards arrived (`OCT/4`): card-1 now heads the article on all three locales (the
terracotta covers retired), card-2 is the gallery image, and the 9.4 MB one-page PDF was rebuilt
from the two cards as a 0.46 MB `statement.en.pdf`. The cards are not retouched and still read
"…FOR Human Rights Organizations", "Na'am (Amit)" and "Denunciation:terms" — flagged to the
client.

`geneva-meeting-sudan-peace-coordination-…` (22 Oct): the Coalition's response to the sixth
consultative meeting on coordinating Sudan peace efforts (UN Geneva, 21 Oct). The source names no
city; **Geneva** at the client's choice. Meeting facts (sixth meeting, 22 countries, co-hosted by
Switzerland and the UN) are the client's account. "The record of violations committed by the
Sudanese army" published as written (client-approved); the chemical-weapons line asks for an
investigation and names no one — keep it so. Light copy-edit, three section headings added;
generated azure covers.

`joint-petition-airstrike-sudanese-miners-…` (22 Oct): the joint petition (ten organisations, more
than seven countries) to the HRC, the EU and human rights institutions on the strike on Sudanese
miners. Source said only "Today": **Geneva, 22 Oct** at the client's choice. "The Egyptian
airstrike" is published **as written, unhedged** — the client's explicit choice, unlike the
12 Oct statement's attribution. The client's places (Jabal Al-Uwaidat, Al-Ansari market) are kept,
with "(the North Wadi region)" linking the 12 Oct statement; "Al-Uwaidat" is unconfirmed
(AR جبل العويدات). First cover in the light **pearl** theme (couture grey, the client's choice). Same day, the client's second
copy (`OCT/7`, identical text) dated it **Wednesday 21 October**: the date was corrected to 21 Oct and
the cover switched to the **unblue** theme (UN colours, at the client's request) — an update to this
article, not a second one. Its headline typo "International Justice 6th Bodies" is not reproduced.

`condemnation-airstrike-dumaya-market-nyala-…` (27 Oct): the 26 Oct strike on the "Tangoj Station"
night market, Dumaya area west of Nyala — **a different attack from the 16 Oct Nyala livestock-market
statement**, which it links. No city in the source: **Geneva** at the client's choice. **Names a
person**: "the SAF leadership, headed by Commander-in-Chief Abdel Fattah al-Burhan" is held
responsible — published as written, client-approved. Hedges kept in all three languages: "attributed
to the Sudanese Air Force"; the toll (200+ dead, 113+ injured) "not yet independently verified".
Arabic place names الدومايا / محطة تنقوج confirmed by the client on 28 Oct. Oxblood
covers.

## November 2026

| Date | Dateline | Category | Slug | Key | Src | Commit |
| ---- | -------- | -------- | ---- | --- | --- | ------ |
| 04 Nov | Geneva | Statement | `statement-sudanese-soldier-russian-forces-ukraine-november-2026` | `a80cd557…` | YouTube description | `9dc1ed5` |
| 05 Nov | Geneva | Statement | `statement-sudan-gold-financing-war-november-2026` | `4dd8002d…` | Mail Talks video | `6fdca70` |
| 07 Nov | Geneva | News | `in-the-press-sudan-russia-red-sea-november-2026` | `796eb03b…` | In de Gazette | `a86830d` |
| 08 Nov | Geneva | Statement | `statement-ahmed-haroun-reappearance-islamic-movement-november-2026` | `b8b3747d…` | `NOV/2` | `5741600` |
| 10 Nov | Geneva | Statement | `statement-dutch-motion-ban-muslim-brotherhood-sudan-november-2026` | `67dff542…` | X post, `NOV/3` | #157 |
| 12 Nov | **Dakar** | Press Release | `ichro-srco-89th-session-african-committee-dakar-november-2026` | `ca6b6d01…` | `NOV/5` | #166 |
| 13 Oct* | **Brussels** | Press Release | `mou-european-parliament-sudan-south-asia-brussels-october-2026` | `a2072e57…` | `NOV/6` | #169 |
| 15 Nov | **Paris** | Statement | `airstrike-civilians-abu-qalb-kordofan-november-2026` | `046e6b2b…` | `NOV/8` + Short `6DrASK2S4C0` | #182 |
| 17 Nov | **Brussels** | Statement | `condemnation-violations-women-al-saada-al-douma-kordofan-november-2026` | `5cf6f953…` | `NOV/7` + Short `SzgaCAsPSm8` | #177 |
| 18 Nov | Geneva | **News** | `us-sanctions-lebanese-relief-association-hezbollah-november-2026` | `2362febf…` | US State Dept (X post) | #186 |
| 18 Nov | Geneva | Statement | `condemnation-drone-strike-idp-shelter-ghubaysh-west-kordofan-november-2026` | `5b53032b…` | `NOV/9` | #188 |
| 09 Nov | **Paris** | Statement | `condemnation-drone-attack-al-nuhud-west-kordofan-november-2026` | `d34be752…` | `NOV/4` | #163 |

`statement-sudanese-soldier-russian-forces-ukraine-…` (4 Nov): footage received by the Coalition
that appears to show a man identified as a Sudanese Armed Forces soldier (the Hajanah unit, El
Obeid, as reported) fighting alongside Russian forces in Ukraine. **Nothing is stated as fact**:
"appears to show", "identified as", "according to the information received" and "has not
independently verified" are load-bearing in all three languages; no individual is named. The
text was **drafted by us** from the Coalition's YouTube description — the legal-concern
paragraph, the four demands and the closing appeal are added text, approved by the client.
Geneva at the client's choice. Identical to the statement on its /media page
(`sudanese-soldier-russian-forces-ukraine-2026`, portrait video). It shipped unlisted in 1.0.26 and
was listed in 1.0.27, after the article went live, because the detail page always links to it. Typographic unblue covers, so no frame of the
unverified individual appears in the OG image; the body links to the YouTube video. No gallery.

**Updated 5 Nov** (re-seeded in place, still published; the video page follows in 1.0.28): one
dated paragraph reports a message the client forwarded, attributed to the man in the video, in
which he states his unit and that staff of the Sudanese Embassy in Moscow helped recruit him into
the Russian forces. It is reported as his claim and marked unverified, and asks the investigation
to cover any diplomatic role. His remarks on his salary were left out. Approved by the client.

**Covers redrawn 5 Nov** (1.0.29) as the client-style photo card, at the client's request: map of
Sudan with El Obeid marked (city only, labelled "Kordofan"), no frame of the individual.

`statement-sudan-gold-financing-war-…` (5 Nov): on a Mail Talks (Daily Mail) report, shared on
the Coalition's channel, that Sudan's gold helps fund the Sudanese military and Russia's war in
Ukraine (~70 t produced in 2025, ~14 t recorded). **Every finding is the Daily Mail's** and marked
unverified; the third paragraph, four demands and closing appeal are added text, drafted by us.
Photo-card cover with a Reuters frame from the video (the client's choice), credited in the
body. Its /media page (`sudan-gold-russia-war-ukraine-2026`) shipped unlisted in 1.0.30 and was
listed in 1.0.31, after the article went live.

**Withdrawn 9 Nov** at the client's request ("only via YouTube"): the article returned to draft
in all three languages (`UNPUBLISH=1`) and the video unlisted in 1.0.34. Covers, poster, seed and
entry are kept, so re-publishing is `PUBLISH=1` plus deleting one line.

`in-the-press-sudan-russia-red-sea-…` (7 Nov): **not a statement** — an "In the Press" summary, in
our own words, of Andy Vermaut's 3 Nov analysis in *In de Gazette* of al-Burhan's Red Sea offer to
Putin (Kremlin, 30 Oct) and Sudan's military and intelligence ties with Russia. Every section of
the source is covered and **every claim is attributed to the article**, with all its own caveats
kept in all three languages; no allegation is tied to a named individual. Credited and linked at
the foot, with Vermaut's August panel role disclosed. The source's AP lead photo is **not used**:
photo-card covers with a map of Sudan, Port Sudan marked, labelled IN THE PRESS. Covers shipped in
1.0.32; article seeded and published the same day.

`statement-ahmed-haroun-reappearance-…` (8 Nov): the Coalition's statement on the media
reappearance of Ahmed Haroun, the National Congress Party leader wanted by the ICC, which it reads
as an attempt to return former-regime figures to power. **The client's own text**, sent with the
instruction "Please edit and publish along with the image. Leave the PDF file and the rest of the
images." Edited by us: five typing errors corrected (`iests`, `nterformal`, `humanhts … rig`,
`confrontingobstructed`, a dropped "obstructed") and a light copy-edit, all recorded in the seed's
editorial notes. The letter header became a short "Addressed to" list (EU Parliament, Commission,
EEAS, ICC, the UN fact-finding mission); the ICC street address and salutation were dropped. The
hedges on the summary-execution reports and on "individuals accused of collaborating" are kept in
all three languages. AR/FR translated in house and approved by the owner. **No gallery and no
PDF**, at the client's request. Covers: the client's card (EN), published as supplied although its
name line still reads "The International Coalition for Human Rights"; AR/FR are photo cards built
from his portrait. Covers shipped in 1.0.35; article seeded and published 10 Nov.

`statement-dutch-motion-ban-muslim-brotherhood-sudan-…` (10 Nov): the Coalition welcomes the
Dutch House of Representatives' motion urging the government to ban the Muslim Brotherhood, and
calls on the Netherlands and the EU to act on Sudan. **The client's text as posted on X**, with
one correction: the corrupted "obstructing cDepartment specifically identifying" became
"obstructing civilian rule, with the Department specifically identifying", matching the US
Treasury's designation of the Al-Baraa ibn Malik Brigade (12 Sep 2025). The source has no title or
dateline: the title is ours, and the dateline is Geneva, 10 Nov (the day it was posted), at the
owner's choice. The motion itself was adopted on 17 March 2026; the statement is published as
written, with the date only in the seed's notes. AR/FR translated in house. Photo-card covers in
all three languages from the client's Binnenhof photograph (480 × 321, upscaled into the band).

**Covers redrawn 11 Nov** (1.0.37) at the client's request ("the image is not clear"): the band
shows the photograph in its own colours instead of the red tone (`tone: 'natural'`, a new
photo-card option). Text unchanged.

`condemnation-drone-attack-al-nuhud-west-kordofan-…` (9 Nov, **Paris**): the Coalition condemns a
drone strike on Al-Nuhud, West Kordofan, which it attributes to the SAF (at least twenty civilians
killed), and calls on the OHCHR and the Fact-Finding Mission to investigate. **Published verbatim**
at the owner's choice: the attribution, "unlawful killing" and the Islamist-factions link are the
Coalition's own unhedged position. **Date not independently confirmed**: on 11 Nov no report of a
9 November strike was found, while OCHA reported one on Al-Nuhud on 9 October; published with the
client's date at the owner's choice. Photo-card covers in natural colour from the client's
photograph of the Al-Nuhud locality headquarters (a picture of the town, not of the strike).

`ichro-srco-89th-session-african-committee-dakar-…` (12 Nov, **Dakar**): ICHRO and its member, the
Sudanese Rural Community Organization, follow up on their participation in the 89th Ordinary
Session in Dakar (12–21 Oct), with calls on the AU and the EU. **"African Committee" kept** at the
owner's choice, so the text matches the client's four cards, although the body is the African
Commission on Human and Peoples' Rights (as the session backdrop shows). Dated the day the client
sent it. The client's cards are used as supplied: J4 the cover, J1–J3 the gallery, in every locale.

`mou-european-parliament-sudan-south-asia-brussels-…` (*dated 13 Oct, published 16 Nov):
signing of an international MoU at the European Parliament to support the human rights track and
protect civilians in Sudan and South Asia. **The client sent a headline only; the short body is
ours**, written from what the two cards show (place, date, purpose, the signatories' name plates)
and nothing more. Zilani Golam is named as Secretary General; his organisation's name is illegible
on the plate and left out. The client's EN card is the cover (EN/FR), the AR card the Arabic
cover.

`airstrike-civilians-abu-qalb-kordofan-…` (15 Nov, **Paris**): condemnation of the airstrike on
civilians in Abu Qalb, Kordofan, attributed by the client to the SAF air force "based on eyewitness
testimonies" (kept verbatim, owner's choice; AFP reported an army drone strike killing 15 that day).
On /media as the Short `abu-qalb-airstrike-kordofan-2026`. Cover band: a still from the video, at the
client's request — taken from YouTube's thumbnail, as the original file was not available. Shipped
with the client's new wording of the ICHRO definition (footer, home mandate, About).

`condemnation-violations-women-al-saada-al-douma-kordofan-…` (17 Nov, **Brussels**): condemnation
of reported violations against women in Al-Saada Al-Douma (Dar Hamar, Kordofan) after the entry of
the SAF-allied Joint Force; on /media as the Short `al-saada-al-douma-women-kordofan-2026`. The
client's text verbatim in substance, its hedges kept in all three languages. **Images, owner's
choice:** the cover band is the client's still, unblurred — it shows the faces of the women
described as alleged victims; this was raised before publishing. The /media poster is the English
cover card, not YouTube's frame. Two releases: covers + unlisted video, then the video listed.

`us-sanctions-lebanese-relief-association-hezbollah-…` (18 Nov, Geneva, **News**): the Coalition's
summary of a U.S. State Department statement (and the Treasury release it cites) sanctioning
Wa Ta'awanu, a Lebanese association it says posed as a relief group while serving Hezbollah, and a
gold and cash network. **Not a statement:** the client forwarded the post with no instruction; an
attributed brief at the owner's choice, every claim the State Department's, no Coalition position.
The forwarded card carries the Great Seal and is not used; navy house text covers. The State
Department's own URL was not found and is cited by title and date; the Arabic name spellings are
our transliterations.

`condemnation-drone-strike-idp-shelter-ghubaysh-…` (18 Nov, Geneva): condemnation of the drone
strike on the Musab bin Umair School, a shelter for displaced families in Ghubaysh, West Kordofan
(17 killed, 13 injured, per field information documented by the SRCO and local testimonies; SAF
attribution "local testimonies indicate"). **Verbatim in substance**, hedges kept; garbled source
phrases repaired ("perpetrators", "impunity", "the displaced"). **Not independently confirmed**: no
outside report of a November strike on a Ghubaysh school was found on 19 Nov (a May 2026 strike on
the Ghubaysh market was reported). Geneva at the owner's choice. No image supplied: map photo cards
with Ghubaysh marked.

---

## December 2026

| Date | Dateline | Category | Slug | Key | Src | Commit |
| ---- | -------- | -------- | ---- | --- | --- | ------ |
| 04 Dec | **Brussels** | Press Release | `brussels-conference-human-rights-sudan-december-2026` | `3ac1b20e…` | `DEC` | — |
| 05 Dec | **Brussels** | News | `brussels-conference-sudan-voices-december-2026` | `650dbcce…` | `DEC` | — |
| 08 Dec | Geneva | Statement | `condemnation-shelling-civilians-abu-sakin-north-darfur-december-2026` | `c5b4150d…` | `DEC/2` | #218 |
| 12 Dec | Geneva | Statement | `condemnation-drone-strike-civilians-reheid-al-birdi-south-darfur-december-2026` | `27a0a5a6…` | `DEC/5` | #237 |
| 14 Dec | Geneva | News | `reports-library-violations-sudan-december-2026` | `f41c4fdb…` | `DEC/4` | #234 |
| 14 Dec | Geneva | Statement | `condemnation-mass-expulsion-mahamid-arab-tribe-niger-december-2026` | `2110a10f…` | `DEC/6` | #240 |

`brussels-conference-human-rights-sudan-…` (4 Dec, **Brussels**): the Conference on Human Rights
in Sudan, held at the Press Club Brussels Europe. **Verbatim in substance**, light copy-edit only
(an Arabic comma in the English text, zero-width spaces, the "(NGOs)" sign-off replaced by the
house sign-off); "reported violations" kept in all three languages. The text has no signed date:
Brussels, 4 December (the conference day) at the owner's choice. The venue is named in the
captions only, not in the body; no speaker is named. Photo cards built from the client's photo of
a speaker at the podium, in natural colour, and a gallery of eight of the nine photographs. The
ninth, an exhibition poster of an injured child captioned with an attribution the text does not
make, is not used. The event was not found in outside reporting on 6 December.

`brussels-conference-sudan-voices-…` (5 Dec, **Brussels**, **News**): presents the two interviews
recorded at the 4 December conference and published on YouTube on 5 December, Paulo Casaca
(`-SJvfvyiDjI`) and an unnamed Sudanese participant (`6eKPBTk-y3M`), both on `/media`. Written by
us from the videos (transcribed and checked) and the client's conference conclusions (Casaca's
five proposals); every claim is attributed to the speaker. **Wording, owner's choice:** the
speaker says "the Islamic Movement" and the client's title says "Muslim Brotherhood"; both are
used, attributed, the movement described as having grown out of Sudan's Muslim Brotherhood. Photo
cards from the client's photograph of the closing panel, natural colour. Links to the conference
press release, which must be live first.

`condemnation-shelling-civilians-abu-sakin-…` (8 Dec, Geneva): condemnation of the shelling of three
vehicles carrying civilians and food supplies in the Abu Sakin area of North Darfur on 7 December
(about twenty killed, per the Darfur Victims Advocacy Organization, which attributed the attack to
the SAF). **Verbatim in substance**, hedges kept in all three languages. The body's source name
("Advocacy") differs from signatory 10 ("Darfur Victims Support Organization (DVSO)"); kept as
written, at the owner's choice. The ten co-signing organisations are listed as printed, and the
client's signed PDF is attached. Geneva at the owner's choice (the PDF names no city). **Not
independently confirmed** on 10 December. Abu Sakin's exact position is not established, so the
map cards mark North Darfur rather than a village pin.

`condemnation-drone-strike-civilians-reheid-al-birdi-…` (12 Dec, Geneva): condemnation of the
drone strike on residential neighbourhoods of Reheid Al-Birdi, South Darfur, on the evening of 11
December (ten civilians killed, six injured), attributed by the client to the SAF. **Verbatim in
substance**, direct attribution kept at the owner's choice; the title's "Shelling" became "Drone
Strike" to match the text. Outside reporting on 14 December differs: Assayha gives the same toll;
Darfur24 reports four killed, among them a local RSF deputy commander, and the army's
responsibility as local sources' belief. Geneva at the owner's choice (the text names no city).
House hashtags instead of the client's (#BrusselsConference, #Kordofan). Photo cards from the
client's photograph of the locality headquarters sign; the Ministry of Health photograph is not
used. Covers shipped in 1.0.64; seeded as draft and published on 14 December, after the release
was live.

`reports-library-violations-…` (14 Dec, Geneva, **News**): announces the new `/reports` page and
its four documents, and links to the localized page, never straight to a PDF. Written by us from
the documents; each finding is attributed to the organisation that published it. Only the chemical
weapons report and the Brussels poster are the Coalition's; the Kanabi report is the Sudanese Rural
Community's and the Identity study is DVSO's and Canabi Congress's. Owner's choices: a Reports page
in the main menu, the December print edition of the Identity study only (the July edition is not
published), and the two graphic documents behind a content warning. **Dateline and date are an
assumption** (Geneva, the day the documents were received), not asked. Photo cards from the four
documents' covers on navy.

`condemnation-mass-expulsion-mahamid-arab-tribe-niger-…` (14 Dec, Geneva): condemnation of the
Nigerien authorities' orders expelling members of the Mahamid Arab tribe. **Verbatim in
substance**; the content follows the client's A4 edition, at the owner's choice: the addressee
list, the statement, and the annex of ten published media sources with links and the client's
"not independently verified" note. The deaths in N'Guigmi are attributed to the Union of Arab
Tribes of Eastern Niger (statement of 12 December, not found online). The Interior Ministry radio
message (No. 812, 16/04/2026) is in the gallery with the client's caption, at the owner's choice,
although its authenticity is not established. Outside reporting supports the context (the African
Commission's urgent appeal in November; a 31 December deadline to leave). Photo cards from a
frame of the client's video of an excavator demolishing a house, natural colour; the watermarked
news images and the photograph of an injured child are not used. Covers shipped in 1.0.65; seeded as
draft and published on 15 December, after the release was live.

**Video, no article.** H.E. Ahmed Tidiane Souaré, former Prime Minister of the Republic of Guinea:
his recorded address to the 4 December Brussels Conference, on chemical weapons in Sudan and
extending the Darfur arms embargo to the whole country. Uploaded to YouTube on 15 December in two
versions of the same footage, English-subtitled (`W2mL_pg_uak`) and Arabic-subtitled
(`kuyVtl6sn6s`), both added to the Brussels Conference playlist. On `/media` as
`brussels-conference-ahmed-tidiane-souare` and `…-souare-arabic`, both linked to the conference
press release. Copy built from the client's caption and the on-screen card; it says "with
English/Arabic subtitles" because the spoken language was not checked. No dateline: the address was
recorded away from the venue. Shipped in 1.0.66 (#243), live on 15 December.

---

## Attached documents

| Article | File | Bytes |
|---|---|---|
| 62nd session | `statement.en.pdf` | 1,930,663 |
| Shirshar | `statement.en.pdf` | 1,223,980 |
| Al-Zawiya Ghara | `statement.en.pdf` | 1,090,633 |
| UPR-54 | `upr-54-joint-submission.pdf` | 5,768,269 |
| Geneva civil-society panel | `statement.en.pdf` | 1,286,066 |
| Abu Sakin | `statement.en.pdf` | 719,178 |

Language comes from the `<name>.<lang>.pdf` filename suffix, so no hand-maintained map can
drift. A document whose language differs from the page shows an "in English" note.

The 62nd-session PDF was rebuilt from 4.12 MB to 1.84 MB with **page 2's text layer spliced
through untouched** (1,472 characters). If it is ever regenerated, verify with `pdftotext`
before shipping. Shirshar and Al-Zawiya Ghara had no text layer and were rebuilt flat. So was the Geneva
panel PDF: 8.63 MB of five flattened pages rebuilt to 1.23 MB.

PDFs are **seed-only and never admin-uploadable.** The upload route has a raster allow-list
with magic-byte sniffing; adding PDF would widen that surface for no gain.

---

## Standing hazards

- **`AUG/press-7` is already published** under a June slug. Running the publish pipeline on it
  creates a duplicate article in three languages. See `press/AUG/press-7/NOTES.md`.
- **Never chain a re-seed behind a gate with `&&`.** On 23 Aug an `&&` chain broke at
  `npm run check`; the push never ran but a re-seed on the same block did, briefly leaving a
  live article's PDF unreachable.
- **The plain seed run is the only thing that writes text. `PUBLISH=1` only flips status
  draft → published, and never writes content.** So every content change needs a plain run —
  new story or correction alike; `PUBLISH=1` is needed additionally, and only when the article
  is not yet public. A `PUBLISH=1` run on a live article reports success and changes nothing.
  Observed 26 August 2026. Verify corrections by grepping the live pages for a string that
  must no longer appear, never by the script's exit code.
- **Never assume a push deployed.** See the 28 July incident in `docs/engineering/handbook.md`. Poll the live
  asset URLs for `200` before seeding.

## Open at end of August

1. **Organisation name is inconsistent in ICHR's own material.** Four of six source statements
   say "International Coalition **of** Human Rights **Organizations**"; the rest say
   "International Coalition **for** Human Rights". The site uses the latter throughout. This
   propagates into third-party material — the CAP event poster on the 23 Aug article names
   ICHR two different ways, neither matching the ICHR logo on the same poster. Needs an
   organisation-level decision.
2. **The `containsAiGeneratedContent: Yes` flag** on the press-7 Canva PDF is unconfirmed.
3. **No retrospective** is planned for the 25 August panel. If one is wanted it should be a
   new article, not an edit.
