// Statement, Geneva, 8 December 2026 — "Statement Condemning the Shelling of Civilians in Abu
// Sakin, North Darfur".
// Source: press/DEC/2 (the client's signed two-page A4 PDF, ICHRO_Statement_Abu_Sakin_North_
// Darfur_8Dec2026_A4.pdf, with a text layer, and two JPEG renders of its pages; received
// 10 December 2026). AR and FR are translations.
//
// One file, three locales. The mechanism lives in prisma/lib/press-statement.mjs.
//
// Usage:
//   DRY_RUN=1   node --env-file=.env.local prisma/seed-statement-abu-sakin-north-darfur.mjs
//               node --env-file=.env.local prisma/seed-statement-abu-sakin-north-darfur.mjs   # DRAFT
//   PUBLISH=1   node --env-file=.env.local prisma/seed-statement-abu-sakin-north-darfur.mjs   # live
//   UNPUBLISH=1 node --env-file=.env.local prisma/seed-statement-abu-sakin-north-darfur.mjs
//
// Covers: FORCE=1 node scripts/gen-photo-card.mjs prisma/seed-statement-abu-sakin-north-darfur.mjs
// Variants: node scripts/gen-image-variants.mjs condemnation-shelling-civilians-abu-sakin-north-darfur-december-2026
// PDF: public/blog/<slug>/statement.en.pdf (the client's file, unchanged), then
//      node scripts/gen-attachments.mjs
//
// EDITORIAL NOTES (10 December 2026, decisions by the owner):
//  - VERBATIM in substance. Light copy-edit only: the title's and date's closing full stops
//    dropped; a comma after "women and children"; paragraph breaks as in the PDF.
//  - HEDGES, load-bearing — keep them in all three languages: the toll is "according to the
//    Darfur Victims Advocacy Organization" and "approximately twenty"; the injuries are "an
//    unconfirmed number"; the SAF attribution is the organisation's ("The organization
//    attributed the attack to…"), not the Coalition's finding.
//  - SOURCE NAME: the body cites the "Darfur Victims Advocacy Organization"; signatory 10 is the
//    "Darfur Victims Support Organization (DVSO)". Kept as written, at the owner's choice. AR and
//    FR carry the English name in brackets so the organisation can be identified.
//  - SIGNATORIES: the ten organisations listed in the PDF under the Coalition's name, as a
//    numbered list, names exactly as printed (also in AR and FR). The PDF itself is attached.
//  - Dateline: the source names none; Geneva at the owner's choice. Date 8 December 2026, as
//    printed. House sign-off.
//  - NOT INDEPENDENTLY CONFIRMED: on 10 December no outside report of the 7 December attack was
//    found. Abu Sakin's exact position is not established (older reports place it in North
//    Darfur, near Kutum), so the cover map marks NORTH DARFUR, not a village pin. AR spelling
//    أبو سكين is our transliteration.
//  - Cover: no photograph was supplied. Photo cards with the map of Sudan. Never an unrelated photo.
import { pathToFileURL } from 'node:url';
import { publishStatement, envOpts } from './lib/press-statement.mjs';

export const SLUG = 'condemnation-shelling-civilians-abu-sakin-north-darfur-december-2026';
// Generated once, 10 December 2026. Never regenerate.
export const TRANSLATION_KEY = 'c5b4150d-aa89-4315-b3e9-f0a4f49df9b7';

const img = (f) => `/blog/${SLUG}/${f}`;

const SIGNATORIES = `1. NGO PostVersa
2. International Movement for the Rights of Victims of Russian Aggression (IMVRRA)
3. L'association SUDANESE RURAL COMMUNITY
4. African Organization for Rights and Development (AFORD)
5. AFRICAN CENTER FOR JUSTICE RIGHTS
6. Sudanese Belgian Friendship Association
7. Jemen Ungdomar i Sverige
8. Sudan National Observatory for Human Rights
9. Canabi Congress
10. Darfur Victims Support Organization (DVSO)`;

const EN_BODY = `The International Coalition of Human Rights Organizations condemns in the strongest possible terms the shelling of three vehicles carrying civilians and food supplies in the Abu Sakin area of North Darfur on the evening of 7 December.

According to the Darfur Victims Advocacy Organization, the attack killed approximately twenty people, including women and children, and resulted in an unconfirmed number of injuries.

The organization attributed the attack to the Sudanese Armed Forces (SAF).

The Coalition warns of the devastating consequences of the Sudanese Armed Forces' use of unmanned aerial vehicles (UAVs) in operations affecting civilians and their livelihoods, as well as the continued external interference and arms transfers that fuel the conflict and heighten risks to the civilian population.

It calls upon supplying States and entities to immediately halt the provision of drones, munitions and military support that facilitate violations of international law, and to strictly adhere to the arms embargo imposed on Darfur.

The Coalition underscores that the deliberate targeting of civilians constitutes a war crime, and that the obligation to protect civilian lives, civilian transport and food supplies is absolute and cannot be derogated from under any military pretext.

The Coalition demands an immediate, independent and impartial investigation into the attack, the preservation of evidence, the protection of witnesses and full accountability for both the perpetrators and those in the chain of command.

It further calls for urgent medical assistance for the wounded, support for the families of the victims and guaranteed safe passage for civilians and humanitarian food convoys.

Justice must reach all those found responsible for this crime, regardless of their rank or position; civilians cannot be protected so long as impunity prevails.

**Signatories: the International Coalition of Human Rights Organizations (ICHRO) and**

${SIGNATORIES}

---

**INTERNATIONAL COALITION OF HUMAN RIGHTS ORGANIZATIONS**

Advancing Human Rights • Peace • Justice

Geneva, 8 December 2026`;

const EN_EXCERPT =
  'The Coalition condemns the shelling of three vehicles carrying civilians and food supplies in the Abu Sakin area of North Darfur on 7 December, which according to the Darfur Victims Advocacy Organization killed approximately twenty people, including women and children, and calls for an independent investigation.';

const AR_BODY = `يدين التحالف الدولي لمنظمات حقوق الإنسان بأشد العبارات الممكنة قصف ثلاث مركبات كانت تقلّ مدنيين وإمدادات غذائية في منطقة أبو سكين بشمال دارفور مساء السابع من ديسمبر.

ووفقاً لمنظمة مناصرة ضحايا دارفور (Darfur Victims Advocacy Organization)، أسفر الهجوم عن مقتل نحو عشرين شخصاً، بينهم نساء وأطفال، وعن عدد غير مؤكد من الجرحى.

وقد نسبت المنظمة الهجوم إلى القوات المسلحة السودانية.

ويحذّر التحالف من العواقب المدمّرة لاستخدام القوات المسلحة السودانية الطائرات المسيّرة في عمليات تطال المدنيين وسبل عيشهم، فضلاً عن استمرار التدخل الخارجي ونقل الأسلحة اللذين يغذّيان النزاع ويزيدان المخاطر على السكان المدنيين.

ويدعو الدول والجهات المورِّدة إلى الوقف الفوري لتزويد الطائرات المسيّرة والذخائر والدعم العسكري الذي ييسّر انتهاكات القانون الدولي، وإلى الالتزام الصارم بحظر الأسلحة المفروض على دارفور.

ويؤكد التحالف أن الاستهداف المتعمّد للمدنيين يشكّل جريمة حرب، وأن واجب حماية أرواح المدنيين ووسائل نقلهم وإمداداتهم الغذائية واجب مطلق لا يجوز التحلّل منه بأي ذريعة عسكرية.

ويطالب التحالف بإجراء تحقيق فوري ومستقل ونزيه في الهجوم، والحفاظ على الأدلة، وحماية الشهود، والمحاسبة الكاملة للجناة ولمن هم في التسلسل القيادي على حدّ سواء.

كما يدعو إلى تقديم مساعدة طبية عاجلة للجرحى، ودعم أسر الضحايا، وضمان المرور الآمن للمدنيين وقوافل الغذاء الإنسانية.

يجب أن تطال العدالة جميع من تثبت مسؤوليتهم عن هذه الجريمة، أياً كانت رتبهم أو مناصبهم؛ فلا يمكن حماية المدنيين ما دام الإفلات من العقاب سائداً.

**الموقّعون: التحالف الدولي لمنظمات حقوق الإنسان (ICHRO)، و**

${SIGNATORIES}

---

**التحالف الدولي لمنظمات حقوق الإنسان**

النهوض بحقوق الإنسان • السلام • العدالة

جنيف، 8 ديسمبر 2026`;

const AR_EXCERPT =
  'يدين التحالف قصف ثلاث مركبات كانت تقلّ مدنيين وإمدادات غذائية في منطقة أبو سكين بشمال دارفور في 7 ديسمبر، الذي أسفر وفقاً لمنظمة مناصرة ضحايا دارفور عن مقتل نحو عشرين شخصاً، بينهم نساء وأطفال، ويطالب بتحقيق مستقل.';

const FR_BODY = `La Coalition internationale des organisations de défense des droits de l'homme condamne dans les termes les plus fermes le bombardement de trois véhicules transportant des civils et des vivres dans la zone d'Abu Sakin, au Darfour-Nord, dans la soirée du 7 décembre.

Selon l'Organisation de défense des victimes du Darfour (Darfur Victims Advocacy Organization), l'attaque a tué une vingtaine de personnes, dont des femmes et des enfants, et fait un nombre non confirmé de blessés.

L'organisation a attribué l'attaque aux Forces armées soudanaises (FAS).

La Coalition met en garde contre les conséquences dévastatrices de l'emploi, par les Forces armées soudanaises, de drones (véhicules aériens sans pilote) dans des opérations qui touchent les civils et leurs moyens de subsistance, ainsi que contre la poursuite des ingérences extérieures et des transferts d'armes qui alimentent le conflit et accroissent les risques pour la population civile.

Elle appelle les États et entités fournisseurs à cesser immédiatement de livrer des drones, des munitions et un soutien militaire qui facilitent des violations du droit international, et à respecter strictement l'embargo sur les armes imposé au Darfour.

La Coalition souligne que le ciblage délibéré de civils constitue un crime de guerre, et que l'obligation de protéger la vie des civils, les transports civils et les approvisionnements alimentaires est absolue et ne souffre aucune dérogation, sous quelque prétexte militaire que ce soit.

La Coalition exige une enquête immédiate, indépendante et impartiale sur l'attaque, la préservation des preuves, la protection des témoins et l'obligation de rendre des comptes pleinement, tant pour les auteurs que pour les responsables de la chaîne de commandement.

Elle demande en outre une assistance médicale urgente pour les blessés, un soutien aux familles des victimes et un passage sûr garanti pour les civils et les convois alimentaires humanitaires.

La justice doit atteindre tous ceux dont la responsabilité dans ce crime sera établie, quels que soient leur grade ou leur fonction ; les civils ne peuvent être protégés tant que l'impunité prévaut.

**Signataires : la Coalition internationale des organisations de défense des droits de l'homme (ICHRO) et**

${SIGNATORIES}

---

**COALITION INTERNATIONALE DES ORGANISATIONS DE DÉFENSE DES DROITS DE L'HOMME**

Promouvoir les droits de l'homme • La paix • La justice

Genève, 8 décembre 2026`;

const FR_EXCERPT =
  "La Coalition condamne le bombardement de trois véhicules transportant des civils et des vivres dans la zone d'Abu Sakin, au Darfour-Nord, le 7 décembre, qui selon l'Organisation de défense des victimes du Darfour a tué une vingtaine de personnes, dont des femmes et des enfants, et demande une enquête indépendante.";

export const STATEMENT = {
  slug: SLUG,
  translationKey: TRANSLATION_KEY,
  category: 'Statement',
  date: '2026-12-08',
  hashtags: ['#international_coalition_for_h_rights', '#Sudan', '#Darfur', '#ProtectCivilians'],
  locales: [
    {
      locale: 'en',
      title: 'Statement Condemning the Shelling of Civilians in Abu Sakin, North Darfur',
      excerpt: EN_EXCERPT,
      body: EN_BODY,
      location: 'Geneva',
      authorName: 'ICHRO Communications',
      coverImageUrl: img('cover.jpg'),
    },
    {
      locale: 'ar',
      title: 'بيان إدانة لقصف المدنيين في منطقة أبو سكين بشمال دارفور',
      excerpt: AR_EXCERPT,
      body: AR_BODY,
      location: 'جنيف',
      authorName: 'إعلام ICHRO',
      coverImageUrl: img('cover-ar.jpg'),
    },
    {
      locale: 'fr',
      title: "Déclaration condamnant le bombardement de civils à Abu Sakin, au Darfour-Nord",
      excerpt: FR_EXCERPT,
      body: FR_BODY,
      location: 'Genève',
      authorName: 'Communication ICHRO',
      coverImageUrl: img('cover-fr.jpg'),
    },
  ],
};

// North Darfur, not a village pin: Abu Sakin's exact position is not established.
export const PHOTO_CARD_BAND = { map: 'sudan', marker: { lon: 24.9, lat: 14.3 } };

export const PHOTO_CARDS = {
  en: {
    file: 'cover.jpg',
    label: 'STATEMENT',
    org: 'The International Coalition of Human Rights Organizations',
    headline: 'Condemns the shelling of civilians in Abu Sakin, North Darfur',
    dateline: 'GENEVA',
    date: 'Date: 8 December 2026',
    lead: 'Three vehicles carrying civilians and food supplies were shelled on 7 December. According to the Darfur Victims Advocacy Organization, about twenty people were killed, including women and children. The Coalition calls for an independent investigation.',
    mapLabels: {
      country: 'SUDAN',
      marker: 'NORTH DARFUR',
      neighbours: { EGY: 'EGYPT', LBY: 'LIBYA', TCD: 'CHAD', SDS: 'SOUTH SUDAN', CAF: 'C.A.R.', ETH: 'ETHIOPIA', ERI: 'ERITREA' },
    },
  },
  ar: {
    file: 'cover-ar.jpg',
    rtl: true,
    label: 'بيان',
    org: 'التحالف الدولي لمنظمات حقوق الإنسان',
    headline: 'يدين قصف المدنيين في منطقة أبو سكين بشمال دارفور',
    dateline: 'جنيف',
    date: 'التاريخ: 8 ديسمبر 2026',
    lead: 'تعرّضت ثلاث مركبات تقلّ مدنيين وإمدادات غذائية للقصف في 7 ديسمبر. ووفقاً لمنظمة مناصرة ضحايا دارفور، قُتل نحو عشرين شخصاً، بينهم نساء وأطفال. ويطالب التحالف بتحقيق مستقل.',
    mapLabels: {
      country: 'السودان',
      marker: 'شمال دارفور',
      neighbours: { EGY: 'مصر', LBY: 'ليبيا', TCD: 'تشاد', SDS: 'جنوب السودان', CAF: 'أفريقيا الوسطى', ETH: 'إثيوبيا', ERI: 'إريتريا' },
    },
  },
  fr: {
    file: 'cover-fr.jpg',
    label: 'DÉCLARATION',
    org: "La Coalition internationale des organisations de défense des droits de l'homme",
    headline: "condamne le bombardement de civils à Abu Sakin, au Darfour-Nord",
    dateline: 'GENÈVE',
    date: 'Date : 8 décembre 2026',
    lead: "Trois véhicules transportant des civils et des vivres ont été bombardés le 7 décembre. Selon l'Organisation de défense des victimes du Darfour, une vingtaine de personnes, dont des femmes et des enfants, ont été tuées. La Coalition demande une enquête.",
    mapLabels: {
      country: 'SOUDAN',
      marker: 'DARFOUR-NORD',
      neighbours: { EGY: 'ÉGYPTE', LBY: 'LIBYE', TCD: 'TCHAD', SDS: 'SOUDAN DU SUD', CAF: 'RCA', ETH: 'ÉTHIOPIE', ERI: 'ÉRYTHRÉE' },
    },
  },
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  publishStatement(STATEMENT, envOpts()).catch((e) => {
    console.error(e.message ?? e);
    process.exit(1);
  });
}
