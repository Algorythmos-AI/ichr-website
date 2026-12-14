// News, Geneva, 14 December 2026 — announces the new /reports page and the four documents it
// opens with. Source: the documents themselves (press/DEC/4, received 14 December 2026); the
// page and its copy live in src/data/reports.ts.
//
// One file, three locales. The mechanism lives in prisma/lib/press-statement.mjs.
//
// Usage:
//   DRY_RUN=1   node --env-file=.env.local prisma/seed-news-reports-library-december-2026.mjs
//               node --env-file=.env.local prisma/seed-news-reports-library-december-2026.mjs   # DRAFT
//   PUBLISH=1   node --env-file=.env.local prisma/seed-news-reports-library-december-2026.mjs   # live
//   UNPUBLISH=1 node --env-file=.env.local prisma/seed-news-reports-library-december-2026.mjs
//
// Covers: FORCE=1 node scripts/gen-photo-card.mjs prisma/seed-news-reports-library-december-2026.mjs
//
// EDITORIAL NOTES (14 December 2026, decisions by the owner unless stated):
//  - Placement: a new Reports page in the main menu (/reports, /ar/reports, /fr/reports), plus
//    this one news item announcing it. The article links to the localized /reports page, never
//    straight to a PDF, so the content warnings on the page are always seen first.
//  - ATTRIBUTION: only the chemical weapons report and the Brussels poster are the Coalition's.
//    The Identity study is credited to the Darfur Victims Support Organization (DVSO) and Canabi
//    Congress, and the Kanabi report to the Sudanese Rural Community (SRC). Findings are stated
//    as each document's own, with their hedges ("allege", "it says", "attributes").
//  - The Identity study: the December print edition only (v11), cropped to its trim box (print
//    marks removed, content unchanged). The July landscape edition is not published.
//  - Graphic material: the Kanabi report and the poster sit behind a content warning on the
//    page, and their PDFs are served with X-Robots-Tag: noindex.
//  - Dateline Geneva and date 14 December 2026 (the day the documents were received and
//    published): an ASSUMPTION, not asked. The documents carry no dateline of their own;
//    Geneva is the Coalition's seat. Change both here if the owner decides otherwise.
//  - COVER: photo cards whose band is the four documents' own covers on navy (press/DEC/4/
//    reports-band.jpg, built from public/reports/*/cover.jpg). The covers are not altered.
import { pathToFileURL } from 'node:url';
import { publishStatement, envOpts } from './lib/press-statement.mjs';

export const SLUG = 'reports-library-violations-sudan-december-2026';
// Generated once, 14 December 2026. Never regenerate.
export const TRANSLATION_KEY = 'f41c4fdb-0bcf-48c4-9b24-67683eb66a15';

const EN_BODY = `The International Coalition of Human Rights Organizations (ICHRO) has opened a Reports page on its website, bringing together reports, studies and evidence material on violations against civilians in Sudan, from the Coalition and from its member and partner organisations. Each document can be downloaded in full, and each is credited to the organisation that produced it.

The page opens with four documents, all in English:

- **Documenting the Use of Chemical Weapons and Chlorine Gas in Sudan: A Comprehensive Report**, by the Coalition. It examines allegations, reported by intelligence, human rights and press sources, that the Sudanese Armed Forces developed and used chlorine-filled munitions from 2024, notes that no laboratory results identifying the agent were available at publication, and calls for an independent international investigation.
- **Kanabi and Wad Madani: Crimes Against Civilians**, a documentation report by the Sudanese Rural Community (SRC) on killings, arson and identity-based targeting of civilians in Al-Jazira State in January 2025, which the SRC attributes to the Sudanese army and allied forces.
- **Identity and Color-Based Violence in Sudan**, a study by the Darfur Victims Support Organization (DVSO) and Canabi Congress on attacks on the village of Campo Tayba, Gezira State, in January 2025.
- **Violations by the Sudanese Armed Forces (SAF) and Allied Militias Against Civilians**, the Coalition's poster from the Brussels Conference on Sudan of 4 December 2026, whose QR codes link to video evidence.

Two of these documents contain, or link to, graphic descriptions and footage of killings and mutilation. On the Reports page they are marked with a content warning and open only after the reader confirms.

[Visit the Reports page](/reports)

---

**INTERNATIONAL COALITION OF HUMAN RIGHTS ORGANIZATIONS**

Advancing Human Rights • Peace • Justice

Geneva, 14 December 2026`;

const EN_EXCERPT =
  'The Coalition has opened a Reports page with four documents on violations against civilians in Sudan: its own report on alleged chemical weapons use, studies by the Sudanese Rural Community and by the Darfur Victims Support Organization and Canabi Congress, and its Brussels Conference poster.';

const AR_BODY = `أطلق التحالف الدولي لمنظمات حقوق الإنسان (ICHRO) صفحة للتقارير على موقعه الإلكتروني، تجمع تقارير ودراسات ومواد إثبات عن الانتهاكات المرتكبة بحق المدنيين في السودان، صادرة عن التحالف وعن المنظمات الأعضاء والشريكة. ويمكن تنزيل كل مستند كاملاً، ويُنسب كل منها إلى المنظمة التي أعدّته.

وتُفتتح الصفحة بأربعة مستندات، جميعها باللغة الإنجليزية:

- **توثيق استخدام الأسلحة الكيميائية وغاز الكلور في السودان: تقرير شامل**، من إعداد التحالف. يتناول ادعاءات، أوردتها مصادر استخباراتية وحقوقية وصحفية، بأن القوات المسلحة السودانية طوّرت ذخائر محشوة بالكلور واستخدمتها منذ عام 2024، ويشير إلى أنه لم تتوافر عند النشر نتائج مختبرية تحدد المادة المستخدمة، ويدعو إلى تحقيق دولي مستقل.
- **الكنابي وود مدني: جرائم ضد المدنيين**، تقرير توثيقي من إعداد منظمة مجتمع الريف السوداني (SRC) عن عمليات القتل والحرق والاستهداف على أساس الهوية التي طالت المدنيين في ولاية الجزيرة في يناير 2025، وتنسبها المنظمة إلى الجيش السوداني والقوات المتحالفة معه.
- **العنف القائم على الهوية واللون في السودان**، دراسة من إعداد منظمة دعم ضحايا دارفور (DVSO) ومؤتمر الكنابي عن الهجمات على قرية كمبو طيبة بولاية الجزيرة في يناير 2025.
- **انتهاكات القوات المسلحة السودانية والميليشيات المتحالفة معها ضد المدنيين**، ملصق التحالف في مؤتمر بروكسل بشأن السودان المنعقد في 4 ديسمبر 2026، وتقود رموز QR فيه إلى أدلة مصوّرة.

ويتضمن اثنان من هذه المستندات، أو يحيلان إلى، أوصافاً ومقاطع صادمة لعمليات قتل وتمثيل بالجثث. وهما معلَّمان في صفحة التقارير بتحذير بشأن المحتوى، ولا يُفتحان إلا بعد تأكيد القارئ.

[زيارة صفحة التقارير](/ar/reports)

---

**التحالف الدولي لمنظمات حقوق الإنسان**

النهوض بحقوق الإنسان • السلام • العدالة

جنيف، 14 ديسمبر 2026`;

const AR_EXCERPT =
  'أطلق التحالف صفحة للتقارير تضم أربعة مستندات عن الانتهاكات بحق المدنيين في السودان: تقريره عن الاستخدام المزعوم للأسلحة الكيميائية، ودراستين من منظمة مجتمع الريف السوداني ومن منظمة دعم ضحايا دارفور ومؤتمر الكنابي، وملصقه في مؤتمر بروكسل.';

const FR_BODY = `La Coalition internationale des organisations de défense des droits de l'homme (ICHRO) a ouvert sur son site une page Rapports qui réunit des rapports, des études et des éléments de preuve sur les violations commises contre les civils au Soudan, publiés par la Coalition et par ses organisations membres et partenaires. Chaque document peut être téléchargé en intégralité et est attribué à l'organisation qui l'a produit.

La page s'ouvre avec quatre documents, tous en anglais :

- **Documenter l'utilisation d'armes chimiques et de chlore au Soudan : rapport complet**, de la Coalition. Il examine les allégations, rapportées par des sources de renseignement, des organisations de défense des droits de l'homme et la presse, selon lesquelles les Forces armées soudanaises auraient mis au point et utilisé des munitions au chlore à partir de 2024, précise qu'aucun résultat de laboratoire identifiant l'agent n'était disponible à la publication et demande une enquête internationale indépendante.
- **Kanabi et Wad Madani : crimes contre les civils**, un rapport de documentation de l'Organisation de la communauté rurale soudanaise (SRC) sur les meurtres, incendies et ciblages fondés sur l'identité visant des civils dans l'État d'Al-Jazira en janvier 2025, que la SRC attribue à l'armée soudanaise et aux forces alliées.
- **La violence fondée sur l'identité et la couleur au Soudan**, une étude de l'Organisation de soutien aux victimes du Darfour (DVSO) et du Congrès des Kanabi sur les attaques contre le village de Campo Tayba, dans l'État d'Al-Gezira, en janvier 2025.
- **Violations commises par les Forces armées soudanaises (FAS) et les milices alliées contre les civils**, l'affiche de la Coalition présentée à la Conférence de Bruxelles sur le Soudan du 4 décembre 2026, dont les codes QR renvoient à des preuves vidéo.

Deux de ces documents contiennent des descriptions et des images éprouvantes de meurtres et de mutilations, ou y renvoient. Sur la page Rapports, ils portent un avertissement et ne s'ouvrent qu'après confirmation du lecteur.

[Consulter la page Rapports](/fr/reports)

---

**COALITION INTERNATIONALE DES ORGANISATIONS DE DÉFENSE DES DROITS DE L'HOMME**

Promouvoir les droits de l'homme • La paix • La justice

Genève, 14 décembre 2026`;

const FR_EXCERPT =
  "La Coalition ouvre une page Rapports avec quatre documents sur les violations commises contre les civils au Soudan : son rapport sur l'utilisation présumée d'armes chimiques, des études de la Communauté rurale soudanaise et de l'Organisation de soutien aux victimes du Darfour et du Congrès des Kanabi, et son affiche de la Conférence de Bruxelles.";

export const STATEMENT = {
  slug: SLUG,
  translationKey: TRANSLATION_KEY,
  category: 'News',
  date: '2026-12-14',
  hashtags: ['#international_coalition_for_h_rights', '#Sudan', '#HumanRights', '#Accountability'],
  locales: [
    {
      locale: 'en',
      title: 'New Reports Page: Four Documents on Violations Against Civilians in Sudan',
      excerpt: EN_EXCERPT,
      body: EN_BODY,
      location: 'Geneva',
      authorName: 'ICHRO Communications',
      coverImageUrl: `/blog/${SLUG}/cover.jpg`,
    },
    {
      locale: 'ar',
      title: 'صفحة جديدة للتقارير: أربعة مستندات عن الانتهاكات بحق المدنيين في السودان',
      excerpt: AR_EXCERPT,
      body: AR_BODY,
      location: 'جنيف',
      authorName: 'إعلام ICHRO',
      coverImageUrl: `/blog/${SLUG}/cover-ar.jpg`,
    },
    {
      locale: 'fr',
      title: 'Nouvelle page Rapports : quatre documents sur les violations commises contre les civils au Soudan',
      excerpt: FR_EXCERPT,
      body: FR_BODY,
      location: 'Genève',
      authorName: 'Communication ICHRO',
      coverImageUrl: `/blog/${SLUG}/cover-fr.jpg`,
    },
  ],
};

// Cover: photo card whose band is the four documents' covers on navy. Not committed (press/).
export const PHOTO_CARD_BAND = { photo: 'press/DEC/4/reports-band.jpg', tone: 'natural' };

export const PHOTO_CARDS = {
  en: {
    file: 'cover.jpg',
    label: 'NEWS',
    org: 'The International Coalition of Human Rights Organizations',
    headline: 'opens a Reports page on violations against civilians in Sudan',
    dateline: 'GENEVA',
    date: 'Date: 14 December 2026',
    lead: 'Four documents to download in full: the Coalition’s report on alleged chemical weapons use, studies by the Sudanese Rural Community and by DVSO and Canabi Congress, and the Brussels Conference poster.',
  },
  ar: {
    file: 'cover-ar.jpg',
    rtl: true,
    label: 'أخبار',
    org: 'التحالف الدولي لمنظمات حقوق الإنسان',
    headline: 'يطلق صفحة للتقارير عن الانتهاكات بحق المدنيين في السودان',
    dateline: 'جنيف',
    date: 'التاريخ: 14 ديسمبر 2026',
    lead: 'أربعة مستندات للتنزيل كاملة: تقرير التحالف عن الاستخدام المزعوم للأسلحة الكيميائية، ودراستان من منظمة مجتمع الريف السوداني ومن منظمة دعم ضحايا دارفور ومؤتمر الكنابي، وملصق مؤتمر بروكسل.',
  },
  fr: {
    file: 'cover-fr.jpg',
    label: 'ACTUALITÉS',
    org: "La Coalition internationale des organisations de défense des droits de l'homme",
    headline: 'ouvre une page Rapports sur les violations contre les civils au Soudan',
    dateline: 'GENÈVE',
    date: 'Date : 14 décembre 2026',
    lead: "Quatre documents à télécharger : le rapport de la Coalition sur l'utilisation présumée d'armes chimiques, des études de la SRC et de la DVSO avec le Congrès des Kanabi, et l'affiche de Bruxelles.",
  },
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  publishStatement(STATEMENT, envOpts()).catch((e) => {
    console.error(e.message ?? e);
    process.exit(1);
  });
}
